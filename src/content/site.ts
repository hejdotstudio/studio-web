// Global site details. Copy (motto, description, location) lives in src/i18n/dictionaries.
// Placeholder values are marked — swap them before launch.

export const site = {
  name: "Hej Studio",
  url: "https://hej.studio",
  email: {
    general: "info@hej.studio",
    sales: "sales@hej.studio",
    /**
     * Senders for the contact form's emails (Resend). They use mail.hej.studio so the root
     * domain stays with Google Workspace; replies still go to the inboxes above.
     */
    from: {
      notification: "Hej Studio website <website@mail.hej.studio>",
      confirmation: "Hej Studio <studio@mail.hej.studio>",
    },
  },
  timeZone: "Europe/Prague",
  /** The incident.io status page; the footer reads its widget API (src/lib/status.ts). */
  statusPage: "https://status.hej.studio",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/hejdotstudio/",
    },
    { label: "GitHub", href: "https://github.com/hejdotstudio" },
    { label: "Instagram", href: "https://instagram.com/hejdotstudio" },
    { label: "X", href: "https://x.com/hejdotstudio" },
  ],
};

/**
 * The business behind the site: Hej Studio is the trade name of a sole trader (OSVČ).
 * Used in the footer imprint, the privacy policy and the terms. Not a VAT payer (neplátce DPH):
 * if that changes, update `footer.imprint` in the dictionaries and the terms.
 */
export const company = {
  sample: false,
  name: "Viktor Čierňava",
  /** IČ, registered in the Czech Trade Register (živnostenský rejstřík). */
  id: "23206951",
  address: "Národní třída 592/16, 736 01 Havířov – Město",
  /** When the legal pages last changed (YYYY-MM-DD). Bump it with every edit. */
  legalUpdated: "2026-11-13",
};

/** Main navigation. Labels come from `dict.nav`; paths are localized with `href()`. */
export const nav = [
  { key: "work", path: "/work" },
  { key: "products", path: "/products" },
  { key: "about", path: "/about" },
  { key: "contact", path: "/contact" },
] as const;

/** Every page, for the sitemap and language alternates. Case studies are added from projects.ts. */
export const pages = [
  "/",
  "/work",
  "/products",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];
