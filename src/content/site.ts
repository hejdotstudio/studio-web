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
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/hejdotstudio/",
    },
    { label: "GitHub", href: "https://github.com/hejdotstudio" },
    { label: "Instagram", href: "https://instagram.com/hejdotstudio" },
    { label: "Facebook", href: "https://www.facebook.com/hejdotstudio" },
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
  legalUpdated: "2026-12-04",
};

/** Main navigation. Labels come from `dict.nav`; paths are localized with `href()`. */
export const nav = [
  { key: "services", path: "/#services" },
  { key: "work", path: "/work" },
  { key: "about", path: "/about" },
] as const;

/** Every page, for the sitemap and language alternates. Case studies are added from projects.ts. */
export const pages = ["/", "/work", "/about", "/contact", "/privacy", "/terms"];
