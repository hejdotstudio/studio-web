import Link from "next/link";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button";
import { HejWord } from "@/components/ui/hej-word";
import { ArrowRight } from "@/components/ui/icons";
import { Placeholder } from "@/components/ui/placeholder";
import { getProjects } from "@/content/projects";
import { splitWords, wordGap } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export async function Hero() {
  const { dict, href, locale } = await getI18n();
  // The motto always ends with " hej!", which becomes the chat bubble.
  const cut = dict.meta.motto.lastIndexOf(" ");
  const words = splitWords(dict.meta.motto.slice(0, cut), locale);
  const bubble = dict.meta.motto.slice(cut + 1);
  const gap = wordGap(locale);

  return (
    <section className="container-page pt-16 md:pt-28">
      <h1 className="max-w-[15ch] text-display">
        {words.map((word, i) => (
          <span key={i}>
            <span className="word">
              <span className="word-inner" style={stagger(i)}>
                {word}
              </span>
            </span>
            {gap}
          </span>
        ))}{" "}
        {/* "hej!" is a chat bubble with its own entrance; it sits outside the
            clipping word mask so the bubble and its tail are never cut off. */}
        <HejWord draw="load">{bubble}</HejWord>
      </h1>

      <div className="mt-14 grid gap-10 border-t border-line pt-6 md:mt-20 md:grid-cols-12 md:gap-x-10">
        <p className="intro max-w-[44ch] text-lead text-ink-muted md:col-span-6" style={stagger(6)}>
          {dict.home.lead}
        </p>
        <div
          className="intro flex flex-wrap items-start gap-3 md:col-span-6 md:justify-end"
          style={stagger(7)}
        >
          <ButtonLink href={href("/contact")} arrow>
            {dict.ui.startProject}
          </ButtonLink>
          <ButtonLink href={href("/work")} variant="secondary">
            {dict.ui.seeOurWork}
          </ButtonLink>
        </div>
      </div>

      <p className="intro label mt-16 hidden items-center gap-3 text-ink-muted md:flex" style={stagger(8)}>
        <ScrollMouse />
        {dict.home.scroll}
      </p>
    </section>
  );
}

/** The latest project, revealed by a widening clip-path as it scrolls into view. */
export async function FeaturedProject() {
  const { dict, href } = await getI18n();
  const featured = getProjects(dict)[0];

  return (
    <section className="container-page pt-10 md:pt-16">
      <Link href={href(`/work/${featured.slug}`)} className="group block rounded-md" data-cursor={dict.ui.viewCase}>
        <div className="clip-reveal">
          <Placeholder
            caption={`${dict.home.featured} — ${featured.client}`}
            art={featured.art}
            src={featured.image}
            sizes="100vw"
            ratio="21/9"
            variant="cobalt"
            className="aspect-[4/3] sm:aspect-[21/9]"
          />
        </div>
        <div className="mt-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <p className="text-lead font-medium">{featured.title}</p>
          <p className="label flex items-center gap-2 text-ink-muted">
            {featured.services.join(" · ")}
            <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 ease-out-soft group-hover:translate-x-1" />
          </p>
        </div>
      </Link>
    </section>
  );
}

/** A mouse outline whose wheel rolls down, hinting to scroll. */
function ScrollMouse() {
  return (
    <span aria-hidden className="relative flex h-7 w-[1.125rem] justify-center rounded-full border-[1.5px] border-current">
      <span className="scroll-wheel mt-1.5 h-1.5 w-[3px] rounded-full bg-current" />
    </span>
  );
}
