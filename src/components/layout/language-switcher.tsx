"use client";

import { Menu } from "@base-ui/react/menu";
import { usePathname } from "next/navigation";
import { CaretDown, Check, Globe, Pointer } from "@/components/ui/icons";
import { useI18n } from "@/i18n/client";
import {
  localeNames,
  locales,
  localizePath,
  splitLocale,
  type Locale,
} from "@/i18n/config";
import { cn } from "@/lib/cn";

export const LOCALE_CHOICE_KEY = "hej-locale";

/** The current page in every language, e.g. on /cs/work: { en: "/work", cs: "/cs/work", de: "/de/work" }. */
function useAlternates() {
  const pathname = usePathname();
  const { path } = splitLocale(pathname);
  return locales.map((locale) => ({
    locale,
    href: localizePath(locale, path),
  }));
}

// Language links are plain <a>, not next/link: each language has its own root layout, so
// switching is always a full page load, and prefetching the other language's URL made the
// router re-request it in an endless loop in production builds.

/** Remembers an explicit choice, so the language suggestion doesn't come back. */
function rememberChoice(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_CHOICE_KEY, locale);
  } catch {
    // Storage can be unavailable (private mode); the switch still works.
  }
}

/**
 * Header dropdown, drawn like a game menu in the site's popup style (light pixel outline,
 * soft pixel shadow): a pixel title, and a pointer that follows the highlighted row. Each row shows the
 * language code in pixel type and its own name; the current one is cobalt with a check.
 */
export function LanguageMenu({ className }: { className?: string }) {
  const { locale, ui } = useI18n();
  const alternates = useAlternates();

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        aria-label={`${ui.language}: ${localeNames[locale]}`}
        className={cn(
          "group label inline-flex h-9 cursor-pointer items-center gap-1.5 pixel-corners px-3 text-ink transition-colors duration-100 hover:bg-surface data-popup-open:bg-surface",
          className,
        )}
      >
        <Globe aria-hidden className="size-[18px]" />
        {locale}
        <CaretDown
          aria-hidden
          className="size-3.5 group-data-popup-open:rotate-180"
        />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner
          sideOffset={18}
          align="end"
          className="z-50 outline-none"
        >
          <Menu.Popup className="min-w-60 origin-(--transform-origin) pixel-frame pixel-shadow p-2 text-ink outline-none [--pixel-fill:var(--color-paper)] [--pixel-line:var(--color-line)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:transition-opacity motion-safe:duration-100 motion-safe:ease-[steps(2,end)]">
            <p className="label px-3 pt-1 pb-2 text-ink-muted">{ui.language}</p>
            {alternates.map((item) => {
              const current = item.locale === locale;
              return (
                <Menu.LinkItem
                  key={item.locale}
                  closeOnClick
                  render={
                    <a
                      href={item.href}
                      hrefLang={item.locale}
                      lang={item.locale}
                      aria-current={current ? "true" : undefined}
                      onClick={() => rememberChoice(item.locale)}
                    />
                  }
                  className="group flex h-10 cursor-pointer items-center gap-2 pixel-corners pr-3 pl-1 text-[0.9375rem] outline-none select-none data-highlighted:bg-surface"
                >
                  <Pointer
                    aria-hidden
                    className="size-3.5 shrink-0 text-cobalt opacity-0 group-data-highlighted:opacity-100"
                  />
                  <span
                    className={cn(
                      "label w-7",
                      current ? "text-cobalt" : "text-ink-muted",
                    )}
                  >
                    {item.locale}
                  </span>
                  <span className={cn("flex-1", current && "text-cobalt")}>
                    {localeNames[item.locale]}
                  </span>
                  {current && (
                    <Check aria-hidden className="size-3.5 text-cobalt" />
                  )}
                </Menu.LinkItem>
              );
            })}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** Inline language links, for the footer and the mobile menu. */
export function LanguageLinks({
  tone = "paper",
  className,
}: {
  tone?: "paper" | "cobalt";
  className?: string;
}) {
  const { locale, ui } = useI18n();
  const alternates = useAlternates();

  return (
    <nav aria-label={ui.language} className={className}>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {alternates.map((item) => {
          const current = item.locale === locale;
          return (
            <li key={item.locale}>
              <a
                href={item.href}
                hrefLang={item.locale}
                lang={item.locale}
                aria-current={current ? "true" : undefined}
                onClick={() => rememberChoice(item.locale)}
                className={cn(
                  "transition-colors",
                  tone === "cobalt"
                    ? "text-cobalt-muted hover:text-paper"
                    : "text-ink-muted hover:text-ink",
                  current && (tone === "cobalt" ? "text-paper" : "text-ink"),
                  current && "underline decoration-1 underline-offset-4",
                )}
              >
                {localeNames[item.locale]}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
