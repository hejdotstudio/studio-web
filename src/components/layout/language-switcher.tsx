"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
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

/** The language rows of the dropdown. */
function rows(box: HTMLElement | null) {
  return Array.from(box?.querySelectorAll<HTMLElement>("li > a") ?? []);
}

/** Focuses a row: down lands on the current language, up on the last one. */
function enterList(box: HTMLElement | null, from: "first" | "last") {
  const list = rows(box);
  const current = list.find((row) => row.getAttribute("aria-current"));
  (from === "last" ? list.at(-1) : (current ?? list[0]))?.focus();
}

/** The header's language dropdown: a globe, the code, and a small card of languages. */
export function LanguageMenu() {
  const { locale, ui } = useI18n();
  const alternates = useAlternates();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  // Which row to focus once the list has opened (the arrow keys open it from the button).
  const focusNext = useRef<"first" | "last" | null>(null);

  useEffect(() => {
    if (!open) return;
    if (focusNext.current) enterList(box.current, focusNext.current);
    focusNext.current = null;
    const onClick = (event: MouseEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Focus goes back to the button instead of staying on a row that just hid.
      if (box.current?.contains(document.activeElement))
        button.current?.focus();
      setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Up and down move through the languages (and open the list from the button); Home and
  // End jump to either end. Tab works as usual.
  const onKeyDown = (event: ReactKeyboardEvent) => {
    const list = rows(box.current);
    const at = list.indexOf(document.activeElement as HTMLElement);
    const move = (index: number) => {
      event.preventDefault();
      list[(index + list.length) % list.length]?.focus();
    };
    if (at < 0) {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const from = event.key === "ArrowUp" ? "last" : "first";
      if (open) enterList(box.current, from);
      else {
        focusNext.current = from;
        setOpen(true);
      }
      return;
    }
    if (event.key === "ArrowDown") move(at + 1);
    else if (event.key === "ArrowUp") move(at - 1);
    else if (event.key === "Home") move(0);
    else if (event.key === "End") move(list.length - 1);
  };

  return (
    <div
      ref={box}
      className={open ? "lang open" : "lang"}
      onKeyDown={onKeyDown}
      // Tabbing out of the list closes it, so it doesn't hang over the page.
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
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
