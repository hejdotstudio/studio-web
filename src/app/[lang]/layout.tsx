import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, Inter } from "next/font/google";
import { CookieNotice } from "@/components/layout/cookie-notice";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Intro } from "@/components/layout/intro";
import { INTRO_KEY } from "@/components/layout/intro-key";
import { LanguageSuggestion } from "@/components/layout/language-suggestion";
import { PageTransition } from "@/components/layout/page-transition";
import { Reveal } from "@/components/layout/reveal";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { StackedPage } from "@/components/layout/stacked-page";
import { nav, site } from "@/content/site";
import { I18nProvider } from "@/i18n/client";
import { localeTags, locales, type Locale } from "@/i18n/config";
import { dictionaries, type Dictionary } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import "../globals.css";

// Three faces, all served from our own domain by next/font: Instrument Serif for headlines,
// Inter for text, and Archivo (expanded, black) for the wordmark.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});
const archivo = Archivo({
  variable: "--font-archivo",
  axes: ["wdth"],
  subsets: ["latin", "latin-ext"],
});

const HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add("js");try{var force=/[?&]intro\\b/.test(location.search),seen=localStorage.getItem("${INTRO_KEY}"),calm=matchMedia("(prefers-reduced-motion: reduce)").matches;if(force||(!seen&&!calm&&!navigator.webdriver))d.setAttribute("data-intro","play")}catch(e){}})()`;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#f5f4f0",
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.title,
      template: `%s · ${site.name}`,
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
  const { locale, dict, href } = await getI18n();
  // The suggestion is shown in the visitor's preferred language, so it needs every language's copy.
  const suggestions = Object.fromEntries(
    locales.map((l) => [l, dictionaries[l].suggestion]),
  ) as Record<Locale, Dictionary["suggestion"]>;

  const links = nav.map((item) => ({
    href: href(item.path),
    path: item.path,
    label: dict.nav[item.key],
  }));
  const mobileLinks = [
    { href: href("/"), path: "/", label: dict.ui.home },
    ...links,
    { href: href("/contact"), path: "/contact", label: dict.nav.contact },
  ];

  return (
    <html
      lang={locale}
      className={`${instrument.variable} ${inter.variable} ${archivo.variable}`}
      // The script below adds a class before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Before first paint: marks that scripts run, so scroll reveals start hidden
            (without JS everything simply shows), and decides whether the first-visit intro
            plays (see components/layout/intro.tsx). A static string, no user input. */}
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip">
          {dict.ui.skipToContent}
        </a>
        <I18nProvider locale={locale} ui={dict.ui}>
          <SmoothScroll>
            <Header links={links} mobileLinks={mobileLinks} />
            <Intro />
            <main id="main">{children}</main>
            <Footer />
            <LanguageSuggestion suggestions={suggestions} />
            <CookieNotice />
            <Reveal />
            <StackedPage />
            <PageTransition />
          </SmoothScroll>
        </I18nProvider>
      </body>
    </html>
  );
}
