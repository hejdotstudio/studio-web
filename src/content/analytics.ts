// Google Analytics 4. Set NEXT_PUBLIC_GA_ID (e.g. G-ABC123XYZ) in the environment to turn it
// on; without it there is no consent banner, no Google script and the CSP stays first-party.
// It only ever loads after a visitor accepts in the cookie banner (src/lib/consent.ts).

const id = process.env.NEXT_PUBLIC_GA_ID?.trim();

/** The measurement ID, or null when unset or malformed (it ends up inside a script). */
export const gaId = id && /^G-[A-Z0-9]+$/.test(id) ? id : null;
