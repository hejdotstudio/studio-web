import type { Metadata } from "next";
import { Geist, Noto_Sans_KR } from "next/font/google";
import localFont from "next/font/local";
import { CookieNotice } from "@/components/layout/cookie-notice";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LanguageSuggestion } from "@/components/layout/language-suggestion";
import { PageTransition } from "@/components/layout/page-transition";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { CursorLabel } from "@/components/ui/cursor-label";
import { ToastProvider } from "@/components/ui/toast";
import { site } from "@/content/site";
import { I18nProvider } from "@/i18n/client";
import { localeTags, locales, type Locale } from "@/i18n/config";
import { dictionaries, type Dictionary } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

// Two typefaces: Geist for text, and Hej Pixel, our own pixel face, for labels, numbers,
// chips and the margin notes.
const hejPixel = localFont({
  // Our own pixel typeface, built from pixel grids: scripts/pixel-font (pnpm font:build).
  src: "../fonts/hej-pixel.otf",
  variable: "--font-hej-pixel",
  // Next can't size a fallback for a custom face; it falls back to the system monospace.
  adjustFontFallback: false,
});

// Geist has no Hangul. It falls back to Noto Sans KR, which is self-hosted and split by
// unicode range, so browsers only download the slices a page uses.
const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-kr",
  weight: ["400", "500"],
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.title,
      template: `%s — ${site.name}`,
    },
    description: dict.meta.description,
    alternates: alternates(locale, "/"),
    icons: {
      icon: [
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    },
    manifest: "/site.webmanifest",
    openGraph: {
      siteName: site.name,
      type: "website",
      locale: localeTags[locale].replace("-", "_"),
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, dict } = await getI18n();
  // The suggestion is shown in the visitor's preferred language, so it needs every language's copy.
  const suggestions = Object.fromEntries(
    locales.map((l) => [l, dictionaries[l].suggestion]),
  ) as Record<Locale, Dictionary["suggestion"]>;

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${hejPixel.variable} ${notoSansKr.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-cobalt px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {dict.ui.skipToContent}
        </a>
        <I18nProvider locale={locale} ui={dict.ui}>
          <SmoothScroll>
            <ToastProvider>
              <Header />
              <main id="main" className="flex-1">
                {children}
              </main>
              <Footer />
              <LanguageSuggestion suggestions={suggestions} />
              <CookieNotice />
            </ToastProvider>
            <CursorLabel />
            <PageTransition />
          </SmoothScroll>
        </I18nProvider>
      </body>
    </html>
  );
}
