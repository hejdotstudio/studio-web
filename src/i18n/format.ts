import { localeTags, type Locale } from "./config";

/** Replaces "#" in a template with a value: fill("Visit #", "Standup") → "Visit Standup". */
export function fill(template: string, value: string | number) {
  return template.replace("#", String(value));
}

/** A number as two digits, for the numbered cards and steps: 3 → "03". */
export function twoDigits(n: number) {
  return String(n).padStart(2, "0");
}

/** A YYYY-MM-DD date written out in a language: "20 December 2026", "20. prosince 2026". */
export function formatDate(locale: Locale, date: string) {
  return new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
}
