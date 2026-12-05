import { localeTags, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

/**
 * A contact-form enquiry. Choices are stored as indexes into `contact.options`, so each email
 * can show them in its own language: the studio always reads English, the sender their own.
 */
export type Enquiry = {
  locale: Locale;
  name: string;
  email: string;
  company: string;
  /** Their current website, if they gave one. */
  website: string;
  details: string;
  services: number[];
  budget: number | null;
  timeline: number | null;
  submittedAt: Date;
};

/** The enquiry's choices as labels in the given language. */
export function choiceLabels(enquiry: Enquiry, locale: Locale) {
  const { options } = dictionaries[locale].contact;
  return {
    services: new Intl.ListFormat(localeTags[locale], {
      type: "conjunction",
    }).format(enquiry.services.map((i) => options.services[i])),
    budget: enquiry.budget === null ? null : options.budgets[enquiry.budget],
    timeline:
      enquiry.timeline === null ? null : options.timelines[enquiry.timeline],
  };
}

export const sampleEnquiry: Enquiry = {
  locale: "cs",
  name: "Jana Nováková",
  email: "jana@example.com",
  company: "Northwind Freight",
  website: "northwind.example",
  details:
    "We need a dispatcher dashboard that replaces three spreadsheets.\nIdeally live before the spring season.",
  services: [0, 1],
  budget: 1,
  timeline: 1,
  submittedAt: new Date("2026-11-13T09:30:00Z"),
};
