"use client";

import Script from "next/script";
import { gtmId } from "@/content/analytics";
import { useConsent } from "@/lib/consent";

/**
 * Google Tag Manager, loaded only once the visitor has accepted in the cookie banner; before
 * that nothing from Google is requested. Consent Mode defaults deny advertising storage and
 * personalisation, so only analytics tags (GA4) can use their cookies. Keep the container
 * to analytics: any other tag needs its own consent and a line in the privacy policy.
 */
export function Analytics() {
  const consent = useConsent();
  if (!gtmId || consent !== "granted") return null;

  return (
    <Script id="gtm" strategy="afterInteractive">
      {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${gtmId}';document.head.appendChild(s);`}
    </Script>
  );
}
