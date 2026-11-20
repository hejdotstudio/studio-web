"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { useMotionPaused } from "@/lib/motion-pause";

const DURATION_MS = 7000;

/**
 * One big quote at a time that moves on by itself. Under it, a counter and one thin bar per
 * quote: the current bar fills in cobalt, and when it's full the next quote fades in. A bar
 * jumps to its quote. It holds while hovered or focused, while off screen, while motion is
 * paused (MotionToggle), and doesn't play at all with reduced motion. Every quote is stacked
 * in the same spot, so the section keeps the height of the longest and never jumps.
 */
export function QuoteRotator({
  label,
  children,
}: {
  /** Names the carousel for screen readers. */
  label: string;
  children: ReactNode[];
}) {
  const { ui } = useI18n();
  const count = children.length;
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const motionPaused = useMotionPaused();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    if (rootRef.current) observer.observe(rootRef.current);
    return () => {
      query.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  const autoplay = !reduced && count > 1;
  const playing = autoplay && visible && !held && !motionPaused;
  const position = (i: number) =>
    ui.slideOf
      .replace("{current}", String(i + 1))
      .replace("{total}", String(count));
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
      }}
    >
      {/* Announced only when it isn't moving by itself, so it doesn't talk over the page. */}
      <div className="grid" aria-live={playing ? "off" : "polite"}>
        {children.map((child, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={position(i)}
            aria-hidden={i !== index}
            inert={i !== index}
            className={cn(
              "col-start-1 row-start-1 transition-[opacity,translate] duration-500 ease-out-soft motion-reduce:transition-none",
              i === index
                ? "opacity-100"
                : "pointer-events-none translate-y-2 opacity-0",
            )}
          >
            {child}
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="mt-12 flex items-center gap-6 md:mt-16">
          <p className="label shrink-0 text-ink-muted tabular-nums" aria-hidden>
            <span className="text-ink">{pad(index + 1)}</span> / {pad(count)}
          </p>
          <ol className="flex flex-1 gap-2">
            {children.map((_, i) => (
              <li key={i} className="flex-1">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={position(i)}
                  aria-current={i === index ? "true" : undefined}
                  className="group block w-full cursor-pointer py-3"
                >
                  <span className="relative block h-0.5 overflow-hidden bg-line transition-colors group-hover:bg-ink-muted/40">
                    {/* Full behind the current quote, filling up while it plays. */}
                    <span
                      key={i === index ? `${index}-fill` : i}
                      onAnimationEnd={() => setIndex((index + 1) % count)}
                      className={cn(
                        "absolute inset-0 origin-left bg-cobalt",
                        i < index && "scale-x-100",
                        i > index && "scale-x-0",
                        i === index &&
                          (autoplay ? "quote-progress" : "scale-x-100"),
                      )}
                      style={
                        i === index && autoplay
                          ? {
                              animationDuration: `${DURATION_MS}ms`,
                              animationPlayState: playing
                                ? "running"
                                : "paused",
                            }
                          : undefined
                      }
                    />
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
