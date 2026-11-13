import type { CSSProperties } from "react";
import { localeTags, type Locale } from "@/i18n/config";
import { splitWords, wordGap } from "@/i18n/format";

// Scroll window (% of the paragraph's "cover" range) for the fill: it starts once the text
// reaches the middle of the screen and finishes as it nears the top. Nothing is filled before.
const FILL_START = 35;
const FILL_END = 63;

/**
 * A large statement that fills word by word, from faint to ink, as it scrolls up.
 * Every word shares the paragraph's scroll timeline (`--statement`) and gets its own
 * slice of it, in reading order. Without support or with reduced motion: plain ink.
 * The first sentence is the claim and stays ink; the rest explains it, in muted ink.
 */
export function Statement({ text, locale }: { text: string; locale: Locale }) {
  const [first] = new Intl.Segmenter(localeTags[locale], {
    granularity: "sentence",
  }).segment(text);
  const lead = splitWords(first.segment.trim(), locale);
  const rest = splitWords(text.slice(first.segment.length).trim(), locale);
  const gap = wordGap(locale);
  const step = (FILL_END - FILL_START) / (lead.length + rest.length);

  const fill = (words: string[], offset: number) =>
    words.map((word, i) => {
      const start = FILL_START + (offset + i) * step;
      // Each word fades over ~3 words' worth of scroll, so the fill reads as a wave.
      const range = {
        "--from": `${start}%`,
        "--to": `${start + step * 3}%`,
      } as CSSProperties;
      return (
        <span key={i}>
          <span className="fill-word" style={range}>
            {word}
          </span>
          {gap}
        </span>
      );
    });

  return (
    <section className="container-page py-24 md:py-40">
      <p className="statement max-w-[34ch] text-[clamp(1.875rem,4.2vw,3.75rem)] leading-[1.1] font-medium tracking-[-0.03em] text-balance">
        {/* The claim gets its own line from tablet up; on phones the text flows on. */}
        <span className="md:block">{fill(lead, 0)}</span>
        <span className="text-ink-muted">{fill(rest, lead.length)}</span>
      </p>
    </section>
  );
}
