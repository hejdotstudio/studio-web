import type { Locale } from "@/i18n/config";
import { withCzechSpacing } from "@/i18n/dictionaries";
import { company, site } from "../site";
import { cs } from "./cs";
import { de } from "./de";
import { en } from "./en";
import { ko } from "./ko";
import { nl } from "./nl";
import { sv } from "./sv";
import type { LegalDocs } from "./types";

export type { LegalBlock, LegalDoc } from "./types";

const docs: Record<Locale, LegalDocs> = {
  en,
  cs: withCzechSpacing(cs),
  de,
  ko,
  sv,
  nl,
};

const tokens: Record<string, string> = {
  company: company.name,
  companyId: company.id,
  address: company.address,
  email: site.email.general,
  site: site.url.replace("https://", ""),
};

/** Fills {company}, {email}, … in a legal text with the details from site.ts. */
export function fillLegal(text: string) {
  return text.replace(
    /\{(\w+)\}/g,
    (match, key: string) => tokens[key] ?? match,
  );
}

export function getLegal(locale: Locale, doc: keyof LegalDocs) {
  return docs[locale][doc];
}
