"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Close } from "@/components/ui/icons";
import { buttonClasses } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";
import {
  isLocale,
  localizePath,
  splitLocale,
  type Locale,
} from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LOCALE_CHOICE_KEY } from "./language-switcher";

type Suggestions = Record<Locale, Dictionary["suggestion"]>;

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

function saveChoice(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_CHOICE_KEY, locale);
  } catch {
    // Without storage the card simply closes for this page view.
  }
  hidden = true;
  listeners.forEach((listener) => listener());
}

let hidden = false;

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
    <aside
      lang={suggested}
      aria-label={copy.message}
      className="suggestion fixed bottom-4 left-4 z-40 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-4 pixel-frame pixel-shadow p-4 text-ink [--pixel-fill:var(--color-paper)] [--pixel-line:var(--color-line)] sm:bottom-8 sm:left-8"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="font-medium">{copy.message}</p>
        <button
          type="button"
          aria-label={copy.dismiss}
          onClick={() => saveChoice(locale)}
          className="-m-1 cursor-pointer rounded-sm p-1 text-ink-muted hover:text-ink"
        >
          <Close aria-hidden className="size-3.5" />
        </button>
      </div>
      <div className="flex items-center gap-5">
        <a
          href={href}
          hrefLang={suggested}
          onClick={() => saveChoice(suggested)}
          className={buttonClasses({ size: "sm" })}
        >
          {copy.action}
        </a>
        <button
          type="button"
          onClick={() => saveChoice(locale)}
          className={buttonClasses({ variant: "quiet", size: "sm" })}
        >
          {copy.dismiss}
        </button>
      </div>
    </aside>
  );
}
