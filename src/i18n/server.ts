import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, localizePath } from "./config";
import { dictionaries } from "./dictionaries";

/**
 * The current language for Server Components, read from the `[lang]` root segment.
 * `href("/work")` turns an internal path into the right URL for this language.
 */
export async function getI18n() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return {
    locale,
    dict: dictionaries[locale],
    href: (path: string) => localizePath(locale, path),
  };
}

export type I18n = Awaited<ReturnType<typeof getI18n>>;
