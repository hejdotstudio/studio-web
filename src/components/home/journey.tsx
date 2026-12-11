"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Bag, Chat, Trending, Window } from "@/components/ui/icons";
import { dotField } from "@/components/ui/dot-field";
import { Rich } from "@/components/ui/rich";
import type { Dictionary } from "@/i18n/dictionaries";
import { localeTags, type Locale } from "@/i18n/config";

type Copy = Dictionary["home"]["journey"];

/** Where each headline takes over, as scroll progress through the section (0–1). */
const LINE_AT = [0, 0.2, 0.4, 0.62];
/** Where each event card appears. */
const EVENT_AT = [0.22, 0.4, 0.56, 0.7];
const EVENT_ICONS = [Window, Chat, Bag, Trending];
/** Visitors a month at the end of the story. */
const MAX_VISITORS = 12480;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * "From zero views to known": a dark section that pins while you scroll through it. Each dot
 * is a visitor; scrolling lights more of them, the counter climbs, the headline moves through
 * the six months, and small cards report what happened.
 */
export function Journey({ copy, locale }: { copy: Copy; locale: Locale }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const count = useRef<HTMLDivElement>(null);
  const events = useRef<(HTMLDivElement | null)[]>([]);
  const level = useRef(0);
  const [line, setLine] = useState(0);

  // Next keeps a visited page mounted but hidden (Activity, with cacheComponents), so state
  // would survive leaving the page: coming back, the story would open on the line it was
  // left at. Hiding runs this cleanup, so the story starts over. The scroll effect below
  // then re-syncs the cards, counter and dots from wherever the page really is.
  useLayoutEffect(() => () => setLine(0), []);

  // Scroll: progress through the section drives everything.
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const format = new Intl.NumberFormat(localeTags[locale]);
    // Starts from the line shown; that's 0 on mount and after the reset above.
    let lineIdx = 0;
    let frame = 0;
    const tick = () => {
      frame = 0;
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      // Entrance: 0 while the section's top is at the bottom of the screen, 1 once it
      // reaches the top. The card widens to full bleed and its corners straighten.
      const e = reduce ? 1 : clamp((vh - r.top) / vh);
      el.style.setProperty("--e", e.toFixed(3));
      // The story runs over the section minus its last screen, where the next section
      // slides up over it (`.after-night` in globals.css).
      const p = reduce ? 1 : clamp(-r.top / (r.height - 2 * vh));
      level.current = p < 0.1 ? 0 : Math.pow((p - 0.1) / 0.75, 1.6);
      if (count.current)
        count.current.textContent = format.format(
          Math.round(clamp(level.current) * MAX_VISITORS),
        );
      events.current.forEach((ev, i) => {
        if (!ev) return;
        const at = EVENT_AT[i];
        const on = ev.classList.contains("on");
        // A small buffer either side, so a card never flickers at its threshold.
        if (!on && p >= at + 0.01) ev.classList.add("on");
        else if (on && p < at - 0.01) ev.classList.remove("on");
        ev.style.setProperty(
          "--k",
          String(EVENT_AT.filter((o) => p >= o && o > at).length),
        );
      });
      let idx = lineIdx;
      while (idx + 1 < LINE_AT.length && p >= LINE_AT[idx + 1] + 0.01) idx++;
      while (idx > 0 && p < LINE_AT[idx] - 0.01) idx--;
      if (idx !== lineIdx) {
        lineIdx = idx;
        setLine(idx);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    tick();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [locale]);

  // The dot field: drawn only while on screen, batched, the twinkle at ~30 fps.
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    return dotField(el, { level: () => level.current });
  }, []);

  return (
    <section ref={section} className="night" data-dark aria-label={copy.label}>
      <div className="pin">
        <canvas ref={canvas} aria-hidden />
        <div className="shade" aria-hidden />
        <div className="inner">
          <span key={`k${line}`} className="kick line-in">
            {copy.lines[line].kicker}
          </span>
          <h2 key={line} className="line1 disp line-in">
            <Rich text={copy.lines[line].text} />
          </h2>
          <div ref={count} className="count">
            0
          </div>
          <div className="count-lab">{copy.count}</div>
          <div className="events" aria-hidden>
            {copy.events.map((event, i) => {
              const Icon = EVENT_ICONS[i];
              return (
                <div
                  key={event.title}
                  ref={(node) => {
                    events.current[i] = node;
                  }}
                  className="ev"
                >
                  <span className="ic">
                    <Icon />
                  </span>
                  <p>
                    <b>{event.title}</b>
                    {event.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
