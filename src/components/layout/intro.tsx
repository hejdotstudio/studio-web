"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { INTRO_KEY } from "./intro-key";

/**
 * The first-visit intro: on clean paper the wordmark rises letter by letter, fading in and
 * coming into focus, and its dot pops
 * in, in cobalt. Then the paper fades away while the wordmark glides into the header and
 * lands on the logo, and the page makes its entrance underneath. About 2.7 seconds, once
 * per visitor.
 *
 * The decision is made before first paint by the script in the root layout, which sets
 * `data-intro` on <html> (first visit, motion allowed, not an automated browser; `?intro`
 * forces it). CSS shows this overlay, hides the header logo and pauses the page's own
 * entrance animations while that attribute is set. Any click, key or scroll skips ahead.
 * Only transforms, opacity and colour are animated.
 */

const WORD = "hej.studio";
const DOT = WORD.indexOf(".");

// Timeline, in ms.
const T = {
  rise: 150,
  riseGap: 60,
  riseMs: 1000,
  pop: 820,
  popMs: 440,
  fly: 1550,
  flyMs: 1100,
};
const OUT_EXPO = "cubic-bezier(0.16, 1, 0.3, 1)";
const IN_OUT = "cubic-bezier(0.76, 0, 0.24, 1)";
const COBALT = "#2747e8";

export function Intro() {
  const [active, setActive] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
    if (lenis && document.documentElement.hasAttribute("data-intro"))
      lenis.stop();
  }, [lenis]);

  useEffect(() => {
    const html = document.documentElement;
    const overlay = root.current;
    if (!html.hasAttribute("data-intro") || !overlay) {
      setActive(false);
      return;
    }
    try {
      localStorage.setItem(INTRO_KEY, "1");
    } catch {
      // Without storage it simply plays again next time.
    }

    const mark = overlay.querySelector<HTMLElement>(".hello-mark")!;
    const glyphs = Array.from(mark.querySelectorAll<HTMLElement>(".ch > span"));
    const dot = glyphs[DOT];
    const logo = document.querySelector<HTMLElement>(".bar .logo");
    const bar = document.querySelector<HTMLElement>(".bar");
    const anims: Animation[] = [];
    const timers: number[] = [];
    const play = (el: Element, k: Keyframe[], o: KeyframeAnimationOptions) => {
      const a = el.animate(k, { fill: "both", ...o });
      anims.push(a);
      return a;
    };
    const at = (ms: number, fn: () => void) =>
      timers.push(window.setTimeout(fn, ms));

    let finished = false;
    const end = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      html.removeAttribute("data-intro");
      lenisRef.current?.start();
      // Let the last frame paint before the overlay goes.
      requestAnimationFrame(() => {
        anims.forEach((a) => a.cancel());
        setActive(false);
      });
    };

    // 1. The letters rise a little, fading in and coming into focus, one after another.
    glyphs.forEach((el, i) => {
      if (i === DOT) return;
      const order = i < DOT ? i : i - 1;
      play(
        el,
        [
          { opacity: 0, transform: "translateY(0.38em)", filter: "blur(10px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        ],
        {
          duration: T.riseMs,
          delay: T.rise + order * T.riseGap,
          easing: OUT_EXPO,
        },
      );
    });

    // 2. The dot pops in last, in cobalt, and settles.
    play(
      dot,
      [
        { transform: "scale(0)", easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" },
        { transform: "scale(1.35)", offset: 0.5, easing: IN_OUT },
        { transform: "scale(1)" },
      ],
      { duration: T.popMs, delay: T.pop },
    );

    // 3. The paper fades, the wordmark glides onto the logo, the page comes in.
    at(T.fly, () => {
      html.setAttribute("data-intro", "fly"); // the page's entrances start now
      const from = mark.getBoundingClientRect();
      const to = logo?.getBoundingClientRect();
      if (to && to.width) {
        const scale = to.width / from.width;
        const x = to.left - from.left;
        const y = to.top + to.height / 2 - (from.top + from.height / 2);
        play(
          mark,
          [
            { transform: "none" },
            { transform: `translate(${x}px, ${y}px) scale(${scale})` },
          ],
          { duration: T.flyMs, easing: IN_OUT },
        );
        play(
          dot,
          [{ color: COBALT }, { color: getComputedStyle(logo!).color }],
          { duration: 400, delay: T.flyMs - 400, easing: "ease" },
        );
      } else {
        play(mark, [{ opacity: 1 }, { opacity: 0 }], { duration: 500 });
      }
      play(
        overlay,
        [
          { backgroundColor: "rgb(245 244 240 / 1)" },
          { backgroundColor: "rgb(245 244 240 / 0)" },
        ],
        { duration: 600, delay: 100, easing: IN_OUT },
      );
      if (bar)
        play(bar, [{ opacity: 0 }, { opacity: 1 }], {
          duration: 350,
          delay: T.flyMs - 450,
          easing: "ease",
        });
      at(T.flyMs + 20, end);
    });

    // Skip: any click, key or scroll fades the intro out at once.
    const skip = () => {
      if (finished) return;
      timers.forEach(clearTimeout);
      html.setAttribute("data-intro", "fly");
      const fade = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 220,
        fill: "both",
      });
      anims.push(fade);
      if (bar)
        anims.push(
          bar.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 220,
            fill: "both",
          }),
        );
      fade.onfinish = end;
    };
    const passive = { passive: true } as const;
    addEventListener("pointerdown", skip, passive);
    addEventListener("keydown", skip);
    addEventListener("wheel", skip, passive);
    addEventListener("touchmove", skip, passive);
    return () => {
      removeEventListener("pointerdown", skip);
      removeEventListener("keydown", skip);
      removeEventListener("wheel", skip);
      removeEventListener("touchmove", skip);
      timers.forEach(clearTimeout);
      anims.forEach((a) => a.cancel());
      html.removeAttribute("data-intro");
    };
  }, []);

  if (!active) return null;
  return (
    <div ref={root} className="hello" aria-hidden>
      <div className="hello-mark">
        {WORD.split("").map((ch, i) => (
          <span key={i} className={i === DOT ? "ch dot" : "ch"}>
            <span>{ch}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
