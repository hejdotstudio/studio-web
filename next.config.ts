import type { NextConfig } from "next";
import { gtmId } from "./src/content/analytics";
import { company } from "./src/content/site";

// Placeholder content is tagged "Sample" on the site; flag it on every build too.
const samples = [
  ...(company.sample
    ? ["company details for the privacy policy and terms (site.ts)"]
    : []),
];
if (samples.length > 0) {
  console.warn(
    `\n⚠ Sample content still on the site (src/content): ${samples.join(", ")}\n`,
  );
}

const isDev = process.env.NODE_ENV === "development";
/** SITE_ENV=staging keeps a staging deploy out of search engines (see also robots.ts). */
const isStaging = process.env.SITE_ENV === "staging";

// Google Tag Manager and Google Analytics 4 origins, allowed only when a container is
// configured (it still loads only after consent). Per Google's CSP guide for GTM and GA4.
const ga = gtmId
  ? {
      script: " https://www.googletagmanager.com",
      connect:
        " https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
      img: " https://*.google-analytics.com https://*.googletagmanager.com",
    }
  : { script: "", connect: "", img: "" };

// No third-party scripts, styles, fonts or images besides Tag Manager and Analytics:
// everything else loads from the site itself.
// 'unsafe-inline' is needed for Next's inline scripts on prerendered pages (nonces would make
// every page dynamic); 'unsafe-eval' only in development, where React uses it for error stacks.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${ga.script}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data:${ga.img}`,
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}${ga.connect}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  ...(isStaging ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
