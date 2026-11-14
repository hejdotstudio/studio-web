import Link from "next/link";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";
import { PixelField } from "@/components/ui/pixel-field";
import { Placeholder } from "@/components/ui/placeholder";
import { TypedWord } from "@/components/ui/typed-word";
import { getProjects } from "@/content/projects";
import { fill, splitWords } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export async function Hero() {
  const { dict, href } = await getI18n();
  // "We build # people keep open.": "#" is the word that types itself.
  const [before, after] = dict.meta.motto.split("#");
  const lead = splitWords(before.trim());
  // Punctuation right after the word ("Wir bauen #, die …") stays attached to it.
  const glued = after.match(/^\S*/)?.[0] ?? "";
  const tail = splitWords(after.slice(glued.length).trim());
  const words = dict.meta.mottoWords;
  // The display size suits the English motto (35 characters with its longest word). Longer
  // sentences, as in German or Czech, scale down in proportion so every language keeps the
  // same shape, never below 72%.
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a));
  const fit = Math.max(
    0.72,
    Math.min(1, 35 / fill(dict.meta.motto, longest).length),
  );

  return (
    <section className="container-page relative pt-12 md:pt-20">
      {/* Pixels own the empty top right of the first screen, thinning out towards the text. */}
      <PixelField className="absolute top-12 right-5 bottom-0 hidden w-[22%] md:top-20 md:right-10 lg:block" />

      {/* What we are, before the motto. Like a tag, but allowed to wrap on narrow phones. */}
      <p
        className="intro label pixel-corners relative inline-flex min-h-7 max-w-full items-center gap-1.5 bg-surface px-2.5 py-1 text-ink"
        style={stagger(0)}
      >
        <span aria-hidden className="size-1.5 bg-cobalt" />
        {dict.home.eyebrow}
      </p>

      <h1
        className="relative mt-8 max-w-[15ch] text-display md:mt-10"
        style={{ fontSize: `calc(var(--text-display) * ${fit})` }}
      >
        {/* One stable sentence for screen readers and search; the typing word is visual. */}
        <span className="sr-only">{fill(dict.meta.motto, words[0])}</span>
        <span aria-hidden>
          <RisingWords words={lead} from={0} />
          <span className="intro" style={stagger(lead.length)}>
            <TypedWord words={words} suffix={glued} />
          </span>
          {/* A line break after the word: the space kept for its longest version then always
              falls at the end of a line, never as a gap mid-sentence. */}
          <br />
          <RisingWords words={tail} from={lead.length + 1} />
        </span>
      </h1>

      {/* The promise and the action read together: buttons right under the lead. */}
      <div className="relative mt-12 md:mt-16">
        <p
          className="intro max-w-[44ch] text-lead text-ink-muted"
          style={stagger(6)}
        >
          {dict.home.lead}
        </p>
        <div
          className="intro mt-8 flex flex-wrap items-start gap-3"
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
    </section>
  );
}

/** Words that rise into place one after another, starting at stagger step `from`. */
function RisingWords({ words, from }: { words: string[]; from: number }) {
  return words.map((word, i) => (
    <span key={i}>
      <span className="word">
        <span className="word-inner" style={stagger(from + i)}>
          {word}
        </span>
      </span>{" "}
    </span>
  ));
}

/** The latest project, revealed by a widening clip-path as it scrolls into view. */
export async function FeaturedProject() {
  const { dict, href } = await getI18n();
  const featured = getProjects(dict)[0];

  return (
    <section className="container-page pt-10 md:pt-16">
      <Link
        href={href(`/work/${featured.slug}`)}
        className="group block rounded-md"
        data-cursor={dict.ui.viewCase}
      >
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
            <ArrowRight
              aria-hidden
              className="size-3.5 transition-transform duration-300 ease-out-soft group-hover:translate-x-1"
            />
          </p>
        </div>
      </Link>
    </section>
  );
}
