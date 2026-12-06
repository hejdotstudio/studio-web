"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Glide } from "@/components/ui/glide";
import { CaretDown, Globe } from "@/components/ui/icons";
import { useI18n } from "@/i18n/client";
import {
  localeNames,
  locales,
  localizePath,
  splitLocale,
  type Locale,
} from "@/i18n/config";

export const LOCALE_CHOICE_KEY = "hej-locale";

/** The current page in every language, e.g. on /cs/work: en → /work, cs → /cs/work, … */
function useAlternates() {
  const { path } = splitLocale(usePathname());
  return locales.map((locale) => ({
    locale,
    href: localizePath(locale, path),
  }));
}

/** Remembers an explicit choice, so the language suggestion doesn't come back. */
function rememberChoice(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_CHOICE_KEY, locale);
  } catch {
    // Storage can be unavailable (private mode); the switch still works.
  }
}

// Language links are plain <a>, not next/link: each language has its own root layout, so
// switching is always a full page load.

/** The header's language dropdown: a globe, the code, and a small card of languages. */
export function LanguageMenu() {
  const { locale, ui } = useI18n();
  const alternates = useAlternates();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={box} className={open ? "lang open" : "lang"}>
      <button
        type="button"
        className="lang-btn"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${ui.language}: ${localeNames[locale]}`}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe />
        <span>{locale.toUpperCase()}</span>
        <CaretDown className="chev" />
      </button>
      <Glide as="ul" watch={open}>
        {alternates.map((item) => (
          <li key={item.locale}>
            <a
              href={item.href}
              hrefLang={item.locale}
              lang={item.locale}
              tabIndex={open ? 0 : -1}
              aria-current={item.locale === locale ? "true" : undefined}
              onClick={() => rememberChoice(item.locale)}
            >
              {localeNames[item.locale]}
              <small>{item.locale.toUpperCase()}</small>
            </a>
          </li>
        ))}
      </Glide>
    </div>
  );
}

/** Language codes as pills, for the mobile menu. */
export function LanguageLinks() {
  const { locale, ui } = useI18n();
  const alternates = useAlternates();
  return (
    <nav aria-label={ui.language} className="m-langs">
      {alternates.map((item) => (
        <a
          key={item.locale}
          href={item.href}
          hrefLang={item.locale}
          lang={item.locale}
          aria-current={item.locale === locale ? "true" : undefined}
          aria-label={localeNames[item.locale]}
          onClick={() => rememberChoice(item.locale)}
        >
          {item.locale}
        </a>
      ))}
    </nav>
  );
}
