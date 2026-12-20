// Global site details. Copy (motto, description, location) lives in src/i18n/dictionaries.

export const site = {
  name: "Hej Studio",
  url: "https://hej.studio",
  email: {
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
  /** The direct line to the studio. */
  phone: { display: "+420 724 214 037", href: "tel:+420724214037" },
  timeZone: "Europe/Prague",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/hejdotstudio/",
    },
    { label: "Instagram", href: "https://instagram.com/hejdotstudio" },
    { label: "Facebook", href: "https://www.facebook.com/hejdotstudio" },
  ],
};

/**
 * The business behind the site: Hej Studio is the trade name of a sole trader (OSVČ).
 * Used in the footer imprint and the privacy policy. Not a VAT payer (neplátce DPH):
 * if that changes, update `footer.imprint` in the dictionaries.
 */
export const company = {
  sample: false,
  name: "Viktor Čierňava",
  /** IČ, registered in the Czech Trade Register (živnostenský rejstřík). */
  id: "23206951",
  address: "Národní třída 592/16, 736 01 Havířov – Město",
  /** When the legal pages last changed (YYYY-MM-DD). Bump it with every edit. */
  legalUpdated: "2026-12-20",
};

/** Main navigation. Labels come from `dict.nav`; paths are localized with `href()`. The
 * blog joins it once a post exists in that language (see src/content/posts.ts). */
export const nav = [
  { key: "services", path: "/services" },
  { key: "work", path: "/work" },
  { key: "about", path: "/about" },
  { key: "blog", path: "/blog" },
] as const;

/** Every fixed page, for the sitemap. Services, case studies and posts are added by sitemap.ts. */
export const pages = [
  "/",
  "/services",
  "/work",
  "/about",
  "/contact",
  "/privacy",
];
