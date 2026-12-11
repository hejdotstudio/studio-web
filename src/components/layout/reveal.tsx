"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view: anything with `.rv` gets `data-in` once. Runs
 * again on every page, since pages change without a reload. Decorative motion (the hero
 * light, `[data-pause]`) gets `data-paused` while it's off screen.
 *
 * This lives in the layout, so it can run before a streamed page has hydrated. React
 * reports any attribute added to an element it hasn't hydrated yet as a mismatch, so marks
 * wait until React owns the element. They're attributes, not classes, so a later re-render
 * that changes `className` can't wipe them.
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Marks waiting for their element to hydrate, applied on the next frames. After 5s
    // they go on regardless, so an element React never hydrates can't keep this looping.
    const pending = new Map<Element, () => void>();
    const giveUp = performance.now() + 5000;
    let frame = 0;
    const flush = () => {
      frame = 0;
      const late = performance.now() > giveUp;
      for (const [el, mark] of pending)
        if (late || hydrated(el)) {
          mark();
          pending.delete(el);
        }
      if (pending.size) frame = requestAnimationFrame(flush);
    };
    const when = (el: Element, mark: () => void) => {
      if (hydrated(el)) return mark();
      pending.set(el, mark);
      if (!frame) frame = requestAnimationFrame(flush);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          when(entry.target, () => entry.target.setAttribute("data-in", ""));
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document
      .querySelectorAll(".rv:not([data-in])")
      .forEach((el) => io.observe(el));

    const pause = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries)
        when(target, () =>
          target.toggleAttribute("data-paused", !isIntersecting),
        );
    });
    document
      .querySelectorAll("[data-pause]")
      .forEach((el) => pause.observe(el));

    return () => {
      io.disconnect();
      pause.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}

/** Whether React has hydrated this server-rendered element (it then holds its fiber). */
function hydrated(el: Element) {
  return Object.keys(el).some((key) => key.startsWith("__reactFiber$"));
}
