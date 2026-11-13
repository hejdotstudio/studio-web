"use client";

import { createContext, useContext, type ReactNode } from "react";
import { localizePath, type Locale } from "./config";
import type { Dictionary } from "./dictionaries";

type ClientI18n = { locale: Locale; ui: Dictionary["ui"] };

const I18nContext = createContext<ClientI18n | null>(null);

/**
 * Hands the language and the small set of shared UI strings to Client Components.
 * Page copy stays on the server and reaches client code as props.
 */
export function I18nProvider({
  locale,
  ui,
  children,
}: ClientI18n & { children: ReactNode }) {
  return <I18nContext value={{ locale, ui }}>{children}</I18nContext>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside <I18nProvider>");
  return {
    ...context,
    href: (path: string) => localizePath(context.locale, path),
  };
}
