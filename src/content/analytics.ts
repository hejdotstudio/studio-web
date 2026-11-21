// Google Analytics 4. It only ever loads after a visitor accepts in the cookie banner
// (src/lib/consent.ts). NEXT_PUBLIC_GA_ID can override the measurement ID, e.g. for staging.

const id = process.env.NEXT_PUBLIC_GA_ID?.trim() || "G-XYNV7H355P";

/** The measurement ID, or null when malformed (it ends up inside a script). */
export const gaId = /^G-[A-Z0-9]+$/.test(id) ? id : null;
