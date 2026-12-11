"use server";

import { headers } from "next/headers";
import { site } from "@/content/site";
import type { Enquiry } from "@/emails/enquiry";
import { defaultLocale, isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { fill } from "@/i18n/format";
import { sendEnquiry } from "@/lib/email";

export type ContactState = {
  status: "idle" | "success" | "error";
  errors?: Record<string, string>;
  /** Shown above the submit button when the enquiry couldn't be sent. */
  message?: string;
  submittedAt?: number;
};

// No spaces, brackets, quotes, commas or semicolons: the address goes into mail headers.
const EMAIL =
  /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]+$/;

// Each enquiry also emails the address typed in, so the form must not become a way to send mail
// to strangers. Best effort: counts live in this server instance's memory and reset on deploy.
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;
const recent = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= LIMIT) return true;
  recent.set(ip, [...times, now]);
  if (recent.size > 10_000) recent.clear(); // never let the map grow without bound
  return false;
}

/** Single line, no control characters: these values end up in email subjects and headers. */
const line = (value: FormDataEntryValue | null, max: number) =>
  String(value ?? "")
    .replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, " ")
    .trim()
    .slice(0, max);

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const lang = formData.get("lang");
  const locale = isLocale(lang) ? lang : defaultLocale;
  const { errors: messages, options } = dictionaries[locale].contact;

  // Spam trap: people never see or fill the "website" field, bots often do. Pretend it worked.
  if (formData.get("website"))
    return { status: "success", submittedAt: Date.now() };

  // Choices arrive as labels in the visitor's language; keep their indexes so each email can
  // show them in its own language. Anything that isn't one of our options is dropped.
  const choice = (list: string[], value: FormDataEntryValue | null) => {
    const index = list.indexOf(String(value ?? ""));
    return index === -1 ? null : index;
  };

  const data: Enquiry = {
    locale,
    services: formData
      .getAll("services")
      .map((value) => choice(options.services, value))
      .filter((index) => index !== null),
    budget: choice(options.budgets, formData.get("budget")),
    timeline: choice(options.timelines, formData.get("timeline")),
    name: line(formData.get("name"), 200),
    email: line(formData.get("email"), 254),
    company: line(formData.get("company"), 200),
    website: line(formData.get("site"), 300),
    details: String(formData.get("details") ?? "").trim(),
    submittedAt: new Date(),
  };

  const errors: Record<string, string> = {};
  if (data.services.length === 0) errors.services = messages.services;
  if (!data.name) errors.name = messages.name;
  if (!EMAIL.test(data.email)) errors.email = messages.email;
  if (data.details.length < 10) errors.details = messages.detailsShort;
  if (data.details.length > 5000) errors.details = messages.detailsLong;

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors };
  }

  // Without a client IP from the host, skip the limit rather than lump every visitor together.
  // x-real-ip first: hosts set it themselves, while x-forwarded-for can start with whatever
  // the client sent.
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-real-ip") ||
    requestHeaders.get("x-forwarded-for")?.split(",")[0].trim();
  if (ip && rateLimited(ip)) {
    return { status: "error", message: fill(messages.send, site.email.sales) };
  }

  const sent = await sendEnquiry(data, crypto.randomUUID());
  if (!sent) {
    return { status: "error", message: fill(messages.send, site.email.sales) };
  }

  return { status: "success", submittedAt: Date.now() };
}
