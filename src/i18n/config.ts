// Languages and URL rules, shared by the proxy, server and client code.
// English is the default and lives at unprefixed URLs (/work); the others get a
// prefix (/cs/work, /de/work, /ko/work, /sv/work, /nl/work). See src/proxy.ts for how requests are routed.

export const locales = ["en", "cs", "de", "ko", "sv", "nl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  cs: "Čeština",
  de: "Deutsch",
  ko: "한국어",
  sv: "Svenska",
  nl: "Nederlands",
};

/** BCP 47 tags for Intl formatting and Open Graph. */
export const localeTags: Record<Locale, string> = {
  en: "en-GB",
  cs: "cs-CZ",
  de: "de-DE",
  ko: "ko-KR",
  sv: "sv-SE",
  nl: "nl-NL",
};

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" && (locales as readonly string[]).includes(value)
  );
}

/** "/work" in Czech → "/cs/work". Keeps any #hash or ?query; leaves external URLs alone. */
export function localizePath(locale: Locale, path: string) {
  if (!path.startsWith("/")) return path;
  if (locale === defaultLocale) return path;
  const split = path.search(/[?#]/);
  const pathname = split === -1 ? path : path.slice(0, split);
  const rest = split === -1 ? "" : path.slice(split);
  return `/${locale}${pathname === "/" ? "" : pathname}${rest}`;
}

/**
 * "/cs/work" → { locale: "cs", path: "/work" }; "/work" → { locale: "en", path: "/work" }.
 * "/en/work" too: English pages are prerendered at their internal /en path (see proxy.ts).
 */
export function splitLocale(pathname: string): {
  locale: Locale;
  path: string;
} {
  const first = pathname.split("/")[1];
  if (isLocale(first)) {
    return { locale: first, path: pathname.slice(first.length + 1) || "/" };
  }
  return { locale: defaultLocale, path: pathname };
}
