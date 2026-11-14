import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button";
import { MotionToggle } from "@/components/ui/motion-toggle";
import { PixelBackdrop } from "@/components/ui/pixel-backdrop";
import { PopIn } from "@/components/ui/pop-in";
import { site } from "@/content/site";
import { getI18n } from "@/i18n/server";

const pop = (i: number) => ({ "--pop-i": i }) as CSSProperties;

/** The closing call to action: a cobalt card that pops up as you reach the end of the page. */
export async function CtaBand() {
  const { dict, href } = await getI18n();

  return (
    <section className="container-page pt-12 md:pt-20">
      <PopIn className="on-cobalt relative overflow-hidden pixel-corners-lg bg-cobalt text-paper">
        {/* The hero's drifting pixels again, a little fainter behind the smaller text. */}
        <PixelBackdrop intensity={0.8} />
        <div className="relative grid gap-12 px-6 py-16 md:grid-cols-12 md:gap-x-10 md:px-14 md:py-24">
          <h2
            data-pop
            style={pop(0)}
            className="max-w-[13ch] text-h1 md:col-span-7"
          >
            {dict.cta.title}
          </h2>
          <div className="flex flex-col justify-end gap-8 md:col-span-5">
            <p
              data-pop
              style={pop(1)}
              className="max-w-[40ch] text-lead text-cobalt-muted"
            >
              {dict.cta.body}
            </p>
            <div data-pop style={pop(2)} className="flex flex-wrap gap-3">
              <ButtonLink
                href={href("/contact")}
                tone="cobalt"
                variant="secondary"
                arrow
              >
                {dict.ui.startProject}
              </ButtonLink>
              <ButtonLink
                href={`mailto:${site.email.sales}`}
                tone="cobalt"
                variant="quiet"
              >
                {site.email.sales}
              </ButtonLink>
            </div>
          </div>
        </div>
        {/* Bottom-right, like the hero's; last, so it follows the buttons in tab order. */}
        <MotionToggle className="absolute right-4 bottom-4 md:right-6 md:bottom-6" />
      </PopIn>
    </section>
  );
}
