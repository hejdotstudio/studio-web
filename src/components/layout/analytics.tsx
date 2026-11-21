"use client";

import Script from "next/script";
import { gaId } from "@/content/analytics";
import { useConsent } from "@/lib/consent";

/**
 * Google Analytics 4, loaded only once the visitor has accepted in the cookie banner; before
 * that nothing from Google is requested. Advertising features and Google signals are off,
 * and ad storage is denied through Consent Mode. Page changes are tracked by GA4's
 * enhanced measurement (browser history events).
 */
export function Analytics() {
  const consent = useConsent();
  if (!gaId || consent !== "granted") return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());gtag('config','${gaId}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
      </Script>
    </>
  );
}
