import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button";
import { LocalTime } from "@/components/ui/local-time";
import { PopIn } from "@/components/ui/pop-in";
import { site } from "@/content/site";
import { getI18n } from "@/i18n/server";

const pop = (i: number) => ({ "--pop-i": i }) as CSSProperties;

/** The closing call to action: a cobalt card that pops up as you reach the end of the page. */
export async function CtaBand() {
  const { dict, href, locale } = await getI18n();

  return (
    <section className="container-page pt-12 md:pt-20">
      <PopIn className="on-cobalt overflow-hidden rounded-2xl bg-cobalt text-cream">
        <div className="grid gap-12 px-6 py-16 md:grid-cols-12 md:gap-x-10 md:px-14 md:py-24">
          <h2 data-pop style={pop(0)} className="max-w-[13ch] text-h1 md:col-span-7">
            {dict.cta.title}
          </h2>
          <div className="flex flex-col justify-end gap-8 md:col-span-5">
            <p data-pop style={pop(1)} className="max-w-[40ch] text-lead text-cobalt-muted">
              {dict.cta.body}
            </p>
            <div data-pop style={pop(2)} className="flex flex-wrap gap-3">
              <ButtonLink href={href("/contact")} tone="cobalt" arrow>
                {dict.ui.startProject}
              </ButtonLink>
              <ButtonLink href={`mailto:${site.email.sales}`} tone="cobalt" variant="secondary">
                {site.email.sales}
              </ButtonLink>
            </div>
          </div>
        </div>
        <div
          data-pop
          style={pop(3)}
          className="label flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-cobalt-line px-6 py-5 text-cobalt-muted md:px-14"
        >
          <span>{dict.location}</span>
          <span>
            {dict.ui.localTime} <LocalTime timeZone={site.timeZone} locale={locale} />
          </span>
        </div>
      </PopIn>
    </section>
  );
}
