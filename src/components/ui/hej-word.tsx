import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * "hej!" as a cobalt chat bubble — the greeting, sent.
 *
 * - `draw="load"` (hero): after the headline rises, the bubble springs in from its tail,
 *   shows typing dots for a beat, then the dots give way to "hej!".
 * - `draw="view"` (footer): the bubble pops in as it scrolls into view.
 * - Reduced motion: a static bubble with the text showing. Styles live in globals.css.
 *
 * The text inside is set at 0.82em with roomy padding, so the bubble ends up about one
 * line tall: it breathes inside without pushing the lines around it apart.
 */
export function HejWord({
  children,
  draw,
}: {
  children: ReactNode;
  draw: "load" | "view";
}) {
  return (
    <span
      className={cn(
        "hej-bubble relative isolate ml-[0.04em] inline-block origin-bottom-left align-baseline",
        draw === "load" ? "hej-bubble-load" : "hej-bubble-view",
      )}
    >
      <span className="relative inline-block rounded-[0.36em] bg-cobalt px-[0.3em] pt-[0.1em] pb-[0.14em] text-[0.82em] leading-[0.95] text-cream">
        <span className="hej-text inline-block">{children}</span>
        {draw === "load" && (
          <span
            aria-hidden
            className="hej-typing absolute inset-0 flex items-center justify-center gap-[0.09em]"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="hej-dot size-[0.12em] rounded-full bg-cream"
                style={{ animationDelay: `${i * 120}ms` }}
              />
            ))}
          </span>
        )}
      </span>
      <BubbleTail className="absolute -bottom-[0.15em] left-[0.14em] -z-10 h-[0.25em] w-[0.34em] text-cobalt" />
    </span>
  );
}

/** The soft chat-bubble tail (curved sides, rounded tip), filled with currentColor. */
function BubbleTail({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 16" className={className}>
      <path
        d="M3 0C3 5.6 2.6 9.4 1.4 12.2C0.4 14.5 2.2 16.4 4.6 15.8C11.4 14.2 17 8.8 18.5 0Z"
        fill="currentColor"
      />
    </svg>
  );
}
