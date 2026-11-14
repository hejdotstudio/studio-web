import Link from "next/link";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";
import { MotionToggle } from "@/components/ui/motion-toggle";
import { PixelBackdrop } from "@/components/ui/pixel-backdrop";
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
  // Every language gets the full display size. The one limit is the typing word: it never
  // breaks, so on narrow screens the headline shrinks just enough for its longest version
  // (with punctuation, cursor and shadow) to fit the width on its own line. Hej Pixel
  // letters take 0.6em (stroke included); the cursor, its gap and the shadow 0.45em.
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a));
  const wordEm = (longest.length + glued.length) * 0.6 + 0.45;
  const fontSize = `min(var(--text-display), ${(100 / wordEm).toFixed(2)}cqw)`;

  // A full-screen cobalt panel that runs up behind the floating header and shrinks to the
  // page's width as you scroll (.hero-panel in globals.css), with pixels drifting across all
  // of it. Its content sits inset like the closing CTA card's, so the page opens and closes
  // with the same card.
  return (
    <section className="hero-panel on-cobalt relative -mt-(--header-h) flex min-h-svh flex-col bg-cobalt pt-(--header-h) text-paper">
      <PixelBackdrop />
      <div className="container-page relative flex flex-1 flex-col">
        {/* Extra room at the foot on phones, where the pause button sits under the content. */}
        <div className="flex flex-1 flex-col gap-12 px-6 pt-10 pb-16 md:px-14 md:pt-14 md:pb-12">
          {/* The motto takes the middle of the screen. */}
          <div className="@container flex flex-1 flex-col justify-center">
            <h1 className="text-display" style={{ fontSize }}>
              {/* One stable sentence for screen readers and search; the typing word is visual. */}
              <span className="sr-only">{fill(dict.meta.motto, words[0])}</span>
              <span aria-hidden>
                <RisingWords words={lead} from={0} />
                <span className="intro" style={stagger(lead.length)}>
                  <TypedWord words={words} suffix={glued} />
                </span>
                {/* A line break after the word: the space kept for its longest version
                    then always falls at the end of a line, never mid-sentence. */}
                <br />
                <RisingWords words={tail} from={lead.length + 1} />
              </span>
            </h1>
          </div>

          {/* The foot of the screen, under a rule: the promise and the action on the left,
              what we do on the right (desktop), so the width of the screen is put to use. */}
          <div className="grid gap-10 border-t border-cobalt-line pt-8 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-6">
              <p
                className="intro max-w-[44ch] text-lead text-cobalt-muted"
                style={stagger(6)}
              >
                {dict.home.lead}
              </p>
              <div
                className="intro mt-8 flex flex-wrap items-center gap-3"
                style={stagger(7)}
              >
                <ButtonLink
                  href={href("/contact")}
                  tone="cobalt"
                  variant="secondary"
                  arrow
                >
                  {dict.ui.startProject}
                </ButtonLink>
                <ButtonLink href={href("/work")} tone="cobalt" variant="quiet">
                  {dict.ui.seeOurWork}
                </ButtonLink>
              </div>
            </div>
            <div
              className="intro hidden lg:col-span-5 lg:col-start-8 lg:block"
              style={stagger(8)}
            >
              <p className="label text-cobalt-muted">
                {dict.home.services.label}
              </p>
              <ol className="mt-4">
                {dict.services.map((service, i) => (
                  <li
                    key={service.title}
                    className="flex items-baseline gap-4 border-b border-cobalt-line py-2.5 text-lg"
                  >
                    <span className="label text-cobalt-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {service.title}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
      {/* Pauses the pixels and the typing word, here and in the CTA card. It keeps to the
          panel's bottom-right corner, following its edge in as the panel shrinks (--cx,
          globals.css). Last in the hero, so it comes after the buttons in tab order. */}
      <MotionToggle className="absolute right-[calc(var(--cx)+1rem)] bottom-4" />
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
