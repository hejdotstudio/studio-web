"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * The hero's last word, changing every few seconds (known → found → chosen → loved).
 *
 * Every word stays in the DOM, stacked in one grid cell; only the current one is visible.
 * The slot is as wide as the current word and animates to the next word's width, so a
 * centred headline glides to its new position instead of keeping a gap for the longest
 * word. Holds still with reduced motion and in a hidden tab.
 */
export function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [widths, setWidths] = useState<number[] | null>(null);
  const slot = useRef<HTMLSpanElement>(null);

  // Measure each word (fonts and screen size change it). Until then the slot is as wide
  // as the longest word, which is also what shows without JavaScript.
  // Also: if the longest word would push the end of the headline onto another line, always
  // break before it (`.break` on the headline), so the lines never jump as words change.
  useLayoutEffect(() => {
    const el = slot.current;
    const heading = el?.closest("h1");
    if (!el || !heading) return;
    const measure = () => {
      const sizes = [...el.children].map(
        (child) => child.getBoundingClientRect().width,
      );
      const previous = el.style.width;
      el.style.transition = "none";
      heading.classList.remove("break");
      el.style.width = `${Math.min(...sizes)}px`;
      const narrow = lineCount(heading);
      el.style.width = `${Math.max(...sizes)}px`;
      const wide = lineCount(heading);
      heading.classList.toggle("break", wide > narrow);
      el.style.width = previous;
      void el.offsetWidth;
      el.style.transition = "";
      setWidths(sizes);
    };
    measure();
    document.fonts?.ready.then(measure);
    let lastWidth = innerWidth;
    const onResize = () => {
      if (innerWidth === lastWidth) return;
      lastWidth = innerWidth;
      measure();
    };
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  }, [words]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let current = 0;
    let out = 0;
    const timer = setInterval(() => {
      if (document.hidden) return;
      const previous = current;
      current = (current + 1) % words.length;
      setLeaving(previous);
      setIndex(current);
      clearTimeout(out);
      out = window.setTimeout(() => setLeaving(null), 900);
    }, 2800);
    return () => {
      clearInterval(timer);
      clearTimeout(out);
    };
  }, [words.length]);

  return (
    <span
      ref={slot}
      className={widths ? "rot sized" : "rot"}
      style={widths ? { width: widths[index] } : undefined}
    >
      {words.map((word, i) => (
        <span
          key={word}
          className={i === index ? "on" : i === leaving ? "out" : undefined}
          aria-hidden={i !== index}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

/** How many lines of text an element has. */
function lineCount(el: Element) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const tops: number[] = [];
  for (const rect of range.getClientRects()) {
    if (rect.width < 2) continue;
    if (!tops.some((top) => Math.abs(top - rect.top) < rect.height / 2))
      tops.push(rect.top);
  }
  return tops.length;
}
