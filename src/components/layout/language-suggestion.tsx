"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { GoArrow } from "@/components/ui/go";
import { useI18n } from "@/i18n/client";
import {
  isLocale,
  localizePath,
  splitLocale,
  type Locale,
} from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LOCALE_CHOICE_KEY, rememberChoice } from "./language-switcher";
import { Note } from "./note";

type Suggestions = Record<Locale, Dictionary["suggestion"]>;

// Dismissed in this page view, for when storage is unavailable.
let hidden = false;
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function readChoice() {
  try {
    return localStorage.getItem(LOCALE_CHOICE_KEY);
  } catch {
    return null;
  }
}

/** Remembers the choice and closes the card (for this page view, without storage). */
function saveChoice(locale: Locale) {
  rememberChoice(locale);
  hidden = true;
  listeners.forEach((listener) => listener());
}

/** The browser's first preferred language that the site supports, if any. */
function preferredLocale(): Locale | null {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLocale(base)) return base;
  }
  return null;
}

/** The language to suggest to this visitor, or null. The cookie notice waits until this is null. */
export function useSuggestedLocale() {
  const { locale } = useI18n();
  return useSyncExternalStore(
    subscribe,
    () => {
      if (hidden || readChoice()) return null;
      const preferred = preferredLocale();
      return preferred && preferred !== locale ? preferred : null;
    },
    () => null,
  );
}

/**
 * A small, polite card for visitors whose browser prefers another language we offer:
 * "This page is also available in Czech." It is written in *their* language, never
 * redirects, and stays away once they switch, dismiss it or pick a language themselves.
 */
export function LanguageSuggestion({
  suggestions,
}: {
  suggestions: Suggestions;
}) {
  const { locale } = useI18n();
  const pathname = usePathname();
  const suggested = useSuggestedLocale();

  if (!suggested) return null;
  const copy = suggestions[suggested];
  const href = localizePath(suggested, splitLocale(pathname).path);

  return (
    <Note lang={suggested} label={copy.message}>
      <p>
        <b>{copy.message}</b>
      </p>
      <div className="acts">
        <a
          href={href}
          hrefLang={suggested}
          onClick={() => saveChoice(suggested)}
          className="go"
          data-label={copy.action}
        >
          {copy.action}
          <GoArrow />
        </a>
        <button type="button" onClick={() => saveChoice(locale)} className="tl">
          {copy.dismiss}
        </button>
      </div>
    </Note>
  );
}
