import { localeTags, type Locale } from "./config";
import type { Plural } from "./dictionaries/en";

/** Replaces "#" in a template with a value: fill("Visit #", "Standup") → "Visit Standup". */
export function fill(template: string, value: string | number) {
  return template.replace("#", String(value));
}

/** Picks the right plural form for a count in the given language and fills it in. */
export function plural(locale: Locale, forms: Plural, count: number) {
  const category = new Intl.PluralRules(localeTags[locale]).select(count) as keyof Plural;
  return fill(forms[category] ?? forms.other, count);
}

/** Languages written without spaces between words. */
const unspaced: Locale[] = ["ja"];

/** What goes between the words returned by `splitWords`: a space, or nothing for Japanese. */
export function wordGap(locale: Locale) {
  return unspaced.includes(locale) ? "" : " ";
}

/**
 * Splits text into words for word-by-word animation. Spaced languages split on spaces.
 * Japanese uses the word segmenter, then hangs particles (hiragana-only segments) and
 * punctuation on the word before, giving phrase-sized chunks: 素晴らしい / ウェブデザインの / 始まりは.
 */
export function splitWords(text: string, locale: Locale) {
  if (!unspaced.includes(locale)) return text.split(" ");
  const chunks: string[] = [];
  for (const { segment } of new Intl.Segmenter(localeTags[locale], { granularity: "word" }).segment(text)) {
    const attaches = /^[\p{Script=Hiragana}\p{P}\s]+$/u.test(segment) && chunks.length > 0;
    if (attaches) chunks[chunks.length - 1] += segment;
    else chunks.push(segment);
  }
  return chunks.map((chunk) => chunk.trim()).filter(Boolean);
}
