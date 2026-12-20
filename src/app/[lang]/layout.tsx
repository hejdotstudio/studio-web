import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { CookieNotice } from "@/components/layout/cookie-notice";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LanguageSuggestion } from "@/components/layout/language-suggestion";
import { InlineScript } from "@/components/layout/inline-script";
import { Reveal } from "@/components/layout/reveal";
import { postsIn } from "@/content/posts";
import { nav, site } from "@/content/site";
import { I18nProvider } from "@/i18n/client";
import { localeTags, locales, type Locale } from "@/i18n/config";
import { dictionaries, type Dictionary } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import "../globals.css";

// One family for everything: Mona Sans, served from our own domain by next/font. Its width
// axis runs from 75% to 125%: headlines use it fully extended, text at normal width.
const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#3654ea",
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.title,
      template: `%s | ${site.name}`,
    },
    description: dict.meta.description,
    alternates: alternates(locale, "/"),
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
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
  const { locale, dict, href } = await getI18n();
  // The suggestion is shown in the visitor's preferred language, so it needs every language's copy.
  const suggestions = Object.fromEntries(
    locales.map((l) => [l, dictionaries[l].suggestion]),
  ) as Record<Locale, Dictionary["suggestion"]>;

  // The blog joins the menu once it has a post in this language.
  const hasBlog = postsIn(locale).length > 0;
  const links = nav
    .filter((item) => item.key !== "blog" || hasBlog)
    .map((item) => ({
      href: href(item.path),
      path: item.path,
      label: dict.nav[item.key],
    }));

  return (
    <html
      lang={locale}
      className={mona.variable}
      // The script below adds a class before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Marks that scripts run, before first paint, so sections can wait to rise in
            (without JS everything simply shows). A static string, no user input. */}
        <InlineScript html='document.documentElement.classList.add("js")' />
      </head>
      <body>
        <a href="#main" className="skip">
          {dict.ui.skipToContent}
        </a>
        <I18nProvider locale={locale} ui={dict.ui}>
          <Header links={links} />
          <main id="main">{children}</main>
          <Footer />
          <Reveal />
          <LanguageSuggestion suggestions={suggestions} />
          <CookieNotice />
        </I18nProvider>
      </body>
    </html>
  );
}
