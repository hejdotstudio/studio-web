import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

/**
 * Every page lives under app/[lang]. English is served at clean URLs:
 * - /work        → rewritten to /en/work (the address bar keeps /work)
 * - /en/work     → redirected to /work, so each page has one URL
 * - /cs/work     → served as is
 * Visitors are never redirected by browser language; see LanguageSuggestion instead.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  // The English link preview is referenced at /en/opengraph-image; serve it there directly,
  // since crawlers don't all follow redirects for images.
  if (first === defaultLocale && pathname.endsWith("/opengraph-image")) {
    return NextResponse.next();
  }

  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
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
