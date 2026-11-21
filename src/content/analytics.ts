// Google Tag Manager, which loads Google Analytics 4 (configured inside the container, not
// here). It only ever loads after a visitor accepts in the cookie banner
// (src/lib/consent.ts). NEXT_PUBLIC_GTM_ID can override the container, e.g. for staging.

const id = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-K6QRP3G3";

/** The container ID, or null when malformed (it ends up inside a script). */
export const gtmId = /^GTM-[A-Z0-9]+$/.test(id) ? id : null;
