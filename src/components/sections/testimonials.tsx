import { SampleTag } from "@/components/ui/sample-tag";
import { Section } from "@/components/ui/section";
import type { Testimonial } from "@/content/testimonials";
import type { Locale } from "@/i18n/config";

// Quotation marks follow the language of the quote, not of the page.
const marks: Record<Locale, [string, string]> = {
  en: ["“", "”"],
  cs: ["„", "“"],
  de: ["„", "“"],
  ko: ["“", "”"],
  sv: ["”", "”"],
  nl: ["“", "”"],
};

/**
 * Client quotes on soft surface cards, no rules. Quotes keep the language they were written in; the attribution sits at the bottom
 * so the rows line up across columns.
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
      <ul className="grid gap-3 lg:grid-cols-3">
        {testimonials.map((item) => {
          const [open, close] = marks[item.lang];
          return (
            <li key={`${item.company}-${item.role}`}>
              <figure className="flex h-full flex-col pixel-corners-md bg-surface p-6 md:p-8">
                <blockquote lang={item.lang} className="text-lead text-ink">
                  <p>
                    {open}
                    {item.quote}
                    {close}
                  </p>
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-3 text-[0.9375rem] lg:mt-auto lg:pt-10">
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
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
