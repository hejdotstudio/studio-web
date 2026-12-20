import { localeTags, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

/**
 * A contact-form enquiry. The services are stored as indexes into `contact.options.services`,
 * so each email can name them in its own language: the studio always reads English, the
 * sender their own.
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
  submittedAt: Date;
};

/** The services they picked, as a list in the given language: "Website and Online shop". */
export function serviceLabels(enquiry: Enquiry, locale: Locale) {
  const { options } = dictionaries[locale].contact;
  return new Intl.ListFormat(localeTags[locale], {
    type: "conjunction",
  }).format(enquiry.services.map((i) => options.services[i]));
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
  submittedAt: new Date("2026-11-13T09:30:00Z"),
};
