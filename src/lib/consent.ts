"use client";

import { useSyncExternalStore } from "react";

// The visitor's answer in the cookie banner, kept in local storage. `null` means they haven't
// answered yet. "Cookie settings" in the footer reopens the banner without changing it.

export type Consent = "granted" | "denied";

const KEY = "hej-consent";
const listeners = new Set<() => void>();
let memory: Consent | null = null;
let reopened = false;

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function read(): Consent | null {
  try {
    const value = localStorage.getItem(KEY);
    if (value === "granted" || value === "denied") return value;
  } catch {
    // Without storage the answer lives in memory until the next full page load.
  }
  return memory;
}

/** The current answer; null on the server and before the visitor has chosen. */
export function useConsent() {
  return useSyncExternalStore(subscribe, read, () => null);
}

/** Whether the banner should show: no answer yet, or reopened from the footer. */
export function useConsentPrompt() {
  return useSyncExternalStore(
    subscribe,
    () => reopened || read() === null,
    () => false,
  );
}

export function setConsent(value: Consent) {
  const before = read();
  memory = value;
  reopened = false;
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  if (before === "granted" && value === "denied") {
    // Withdrawn: clear Google's cookies, and reload so its script is gone too.
    removeAnalyticsCookies();
    window.location.reload();
    return;
  }
  emit();
}

export function reopenConsent() {
  reopened = true;
  emit();
}

/** Deletes the _ga and _ga_<id> cookies on this host and its parent domains. */
function removeAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((part) => part.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const parts = window.location.hostname.split(".");
  const domains = parts.map((_, i) => parts.slice(i).join("."));
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of domains)
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
  }
}
