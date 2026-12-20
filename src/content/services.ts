// The four services. Copy lives in the dictionaries under `services.items[slug]`; this file
// holds what isn't text: the order, the URL, which contact-form choice a page preselects,
// which FAQ answers it repeats and which projects show it.

import type { Dictionary } from "@/i18n/dictionaries";

export const serviceSlugs = [
  "websites",
  "online-shops",
  "marketing",
  "seo",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

type ServiceMeta = {
  /** Its choice on the contact form (`contact.options.services`), for /contact?service=n. */
  formChoice: number;
  /** Which `contact.faq` answers its page repeats, in order. */
  faq: number[];
  /** Projects (projects.ts slugs) that show this service. */
  work: string[];
  /** One card illustration (public/art/gets/{name}.webp) per `includes` item, in order. */
  art: string[];
};

export const serviceMeta: Record<ServiceSlug, ServiceMeta> = {
  websites: {
    formChoice: 0,
    faq: [0, 2, 3],
    work: ["koutek-beth"],
    art: ["web-custom", "web-fast", "web-words", "web-google", "web-edit"],
  },
  "online-shops": {
    formChoice: 1,
    faq: [0, 2, 3],
    work: ["koutek-beth"],
    art: ["shop-pay", "shop-ship", "shop-filter", "shop-emails", "shop-add"],
  },
  marketing: {
    formChoice: 2,
    faq: [0, 1, 4],
    work: [],
    art: ["mkt-ads", "mkt-social", "mkt-emails", "report"],
  },
  seo: {
    formChoice: 3,
    faq: [0, 1, 4],
    work: ["koutek-beth"],
    art: ["seo-hosting", "seo-changes", "seo-climb", "report"],
  },
};

export type Service = Dictionary["services"]["items"][ServiceSlug] & {
  slug: ServiceSlug;
} & ServiceMeta;

export function getServices(dict: Dictionary): Service[] {
  return serviceSlugs.map((slug) => ({
    slug,
    ...serviceMeta[slug],
    ...dict.services.items[slug],
  }));
}
