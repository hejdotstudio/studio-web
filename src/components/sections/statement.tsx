import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import { splitWords, wordGap } from "@/i18n/format";

// Scroll window (% of the paragraph's "cover" range) for the fill: it starts once the text
// reaches the middle of the screen and finishes as it nears the top. Nothing is filled before.
const FILL_START = 35;
const FILL_END = 63;

/**
 * A large statement that fills word by word, from faint to ink, as it scrolls up.
 * Every word shares the paragraph's scroll timeline (`--statement`) and gets its own
 * slice of it, in reading order. Without support or with reduced motion: plain ink.
 */
export function Statement({ label, text, locale }: { label: string; text: string; locale: Locale }) {
  const words = splitWords(text, locale);
  const gap = wordGap(locale);
  const step = (FILL_END - FILL_START) / words.length;

  return (
    <section className="container-page py-20 md:py-32">
      <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-12 md:gap-x-10">
        <p className="label text-ink-muted md:col-span-3">{label}</p>
        <p className="statement text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.12] font-medium tracking-[-0.03em] md:col-span-9">
          {words.map((word, i) => {
            const start = FILL_START + i * step;
            // Each word fades over ~3 words' worth of scroll, so the fill reads as a wave.
            const range = { "--from": `${start}%`, "--to": `${start + step * 3}%` } as CSSProperties;
            return (
              <span key={i}>
                <span className="fill-word" style={range}>
                  {word}
                </span>
                {gap}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
