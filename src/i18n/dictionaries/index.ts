import type { Locale } from "../config";
import { cs } from "./cs";
import { de } from "./de";
import { en, type Dictionary, type Plural } from "./en";
import { ko } from "./ko";
import { nl } from "./nl";
import { sv } from "./sv";

export type { Dictionary, Plural };

// Czech typography keeps one-letter prepositions and conjunctions on the same line as the
// next word ("v Ostravě", not "v⏎Ostravě"), so the spaces after them become non-breaking.
export function withCzechSpacing<T>(value: T): T {
  if (typeof value === "string") {
    return value.replace(/(?<=^|[\s(„])([vkszouaiVKSZOUAI]) /g, "$1 ") as T;
  }
  if (Array.isArray(value)) return value.map(withCzechSpacing) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, v]) => [key, withCzechSpacing(v)]),
    ) as T;
  }
  return value;
}

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  cs: withCzechSpacing(cs),
  de,
  ko,
  sv,
  nl,
};
