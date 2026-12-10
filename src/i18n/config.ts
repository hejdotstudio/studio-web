// Languages and URL rules, shared by the proxy, server and client code.
// Czech is the default and lives at unprefixed URLs (/work); English gets a prefix
// (/en/work). See src/proxy.ts for how requests are routed.

export const locales = ["cs", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "cs";

export const localeNames: Record<Locale, string> = {
  cs: "Čeština",
  en: "English",
};

/** BCP 47 tags for Intl formatting and Open Graph. */
export const localeTags: Record<Locale, string> = {
  cs: "cs-CZ",
  en: "en-GB",
};

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" && (locales as readonly string[]).includes(value)
  );
}

/** "/work" in English → "/en/work". Keeps any #hash or ?query; leaves external URLs alone. */
export function localizePath(locale: Locale, path: string) {
  if (!path.startsWith("/")) return path;
  if (locale === defaultLocale) return path;
  const split = path.search(/[?#]/);
  const pathname = split === -1 ? path : path.slice(0, split);
  const rest = split === -1 ? "" : path.slice(split);
  return `/${locale}${pathname === "/" ? "" : pathname}${rest}`;
}

/**
 * "/en/work" → { locale: "en", path: "/work" }; "/work" → { locale: "cs", path: "/work" }.
 * "/cs/work" too: Czech pages are prerendered at their internal /cs path (see proxy.ts).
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
