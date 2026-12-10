import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

/**
 * Every page lives under app/[lang]. Czech, the default, is served at clean URLs:
 * - /work        → rewritten to /cs/work (the address bar keeps /work)
 * - /cs/work     → redirected to /work, so each page has one URL
 * - /en/work     → served as is
 * Visitors are never redirected by browser language; see LanguageSuggestion instead.
 */
const RETIRED = new Set(["de", "sv", "nl"]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  // The default language's link preview is referenced at /cs/opengraph-image; serve it there directly,
  // since crawlers don't all follow redirects for images.
  if (first === defaultLocale && pathname.endsWith("/opengraph-image")) {
    return NextResponse.next();
  }

  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  // German, Swedish and Dutch were dropped; send old links to the same page in English.
  if (RETIRED.has(first)) {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname.slice(first.length + 1)}`;
    return NextResponse.redirect(url, 301);
  }

  if (isLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals and files with an extension (images, favicon, sitemap.xml, …).
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
