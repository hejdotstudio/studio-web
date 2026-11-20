import { SampleTag } from "@/components/ui/sample-tag";
import { Section } from "@/components/ui/section";
import { QuoteRotator } from "@/components/ui/quote-rotator";
import type { Testimonial } from "@/content/testimonials";
import type { Locale } from "@/i18n/config";

// Quotation marks follow the language of the quote, not of the page.
const marks: Record<Locale, [string, string]> = {
  en: ["“", "”"],
  cs: ["„", "“"],
  de: ["„", "“"],
  sv: ["”", "”"],
  nl: ["“", "”"],
};

/**
 * Client quotes, one big quote at a time, moving on by themselves with a progress bar under
 * them (QuoteRotator). Quotes keep the language they were written in; the attribution sits
 * under the quote.
 */
export function Testimonials({
  label,
  title,
  testimonials,
}: {
  label: string;
  title: string;
  testimonials: Testimonial[];
}) {
  if (testimonials.length === 0) return null;

  return (
    <Section label={label} title={title}>
      <QuoteRotator label={title}>
        {testimonials.map((item) => {
          const [open, close] = marks[item.lang];
          return (
            <figure key={`${item.company}-${item.role}`}>
              <blockquote
                lang={item.lang}
                className="max-w-[28ch] text-h2 text-ink"
              >
                <p>
                  {open}
                  {item.quote}
                  {close}
                </p>
              </blockquote>
              <figcaption className="mt-8 flex flex-wrap items-center gap-3 text-[0.9375rem] md:mt-10">
                {/* The attribution is in the quote's language; the Sample tag is in the page's. */}
                <span lang={item.lang}>
                  {item.name && (
                    <span className="block font-medium">{item.name}</span>
                  )}
                  <span className="text-ink-muted">
                    {item.role}, {item.company}
                  </span>
                </span>
                {item.sample && <SampleTag />}
              </figcaption>
            </figure>
          );
        })}
      </QuoteRotator>
    </Section>
  );
}
