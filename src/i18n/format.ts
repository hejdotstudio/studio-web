import { localeTags, type Locale } from "./config";
import type { Plural } from "./dictionaries/en";

/** Replaces "#" in a template with a value: fill("Visit #", "Standup") → "Visit Standup". */
export function fill(template: string, value: string | number) {
  return template.replace("#", String(value));
}

/** Picks the right plural form for a count in the given language and fills it in. */
export function plural(locale: Locale, forms: Plural, count: number) {
  const category = new Intl.PluralRules(localeTags[locale]).select(
    count,
  ) as keyof Plural;
  return fill(forms[category] ?? forms.other, count);
}

/** Splits text into words for word-by-word animation. */
export function splitWords(text: string) {
  return text.split(" ");
}
