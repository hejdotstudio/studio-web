// What clients say about working with us, shown on the home page.
// Quotes stay in the language the client wrote them in (`lang`); they're never translated,
// so nobody is quoted saying words they didn't choose. Only publish a quote with the
// client's permission, and keep it word for word.
// Entries marked `sample: true` are placeholders: they show a "Sample" tag and every build
// lists them. Remove them before launch.

import type { Locale } from "@/i18n/config";

export type Testimonial = {
  quote: string;
  /** The language of the quote as written. */
  lang: Locale;
  /** Leave out for sample quotes. */
  name?: string;
  role: string;
  company: string;
  sample?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "They spent the first week with our dispatchers instead of in Figma. The dashboard we got is the one the team actually opens every morning.",
    lang: "en",
    role: "Head of Operations",
    company: "Northwind Freight",
    sample: true,
  },
  {
    quote:
      "Small team, no hand-offs. The people we briefed were the people who designed and shipped it, and it showed in every decision.",
    lang: "en",
    role: "Co-founder",
    company: "Fika Clinics",
    sample: true,
  },
  {
    quote:
      "Hej Studio told us what not to automate. That honesty is why the assistant is trusted by the accountants who use it.",
    lang: "en",
    role: "CTO",
    company: "Ledgerly",
    sample: true,
  },
];
