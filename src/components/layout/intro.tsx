"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { INTRO_KEY } from "./intro-key";

/**
 * The first-visit intro: cobalt paint splashes across the screen, the wordmark rises in
 * white over it, the paint is pulled back into the wordmark's dot, and the wordmark flies
 * into the header, landing on the logo. About 2.8 seconds, once per visitor.
 *
 * The decision is made before first paint by the script in the root layout, which sets
 * `data-intro` on <html> (first visit, motion allowed, not an automated browser; `?intro`
 * forces it). CSS shows this overlay, hides the header logo and pauses the page's own
 * entrance animations while that attribute is set. Any click, key or scroll skips ahead.
 * Only transforms and opacity are animated, so it stays smooth.
 */

const WORD = "hej.studio";
const DOT = WORD.indexOf(".");

// ---------- Paint shapes (fixed seeds, so they look the same on every visit) ----------

function prng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A splat: a softly wobbling disc with a few rounded arms that taper out, like thrown
 * paint, as a smooth closed path (unit radius).
 */
function splat(seed: number, arms: number) {
  const rnd = prng(seed);
  const n = 72;
  // Low, slow wobble for the body: a few sine waves of random phase.
  const waves = [2, 3, 5].map((k) => ({
    k,
    a: 0.025 + rnd() * 0.03,
    p: rnd() * 6.28,
  }));
  const armList = Array.from({ length: arms }, () => ({
    at: rnd() * Math.PI * 2,
    len: 0.18 + rnd() * 0.34,
    width: 0.1 + rnd() * 0.08,
  }));
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    let r = 1;
    for (const w of waves) r += w.a * Math.sin(w.k * a + w.p);
    for (const arm of armList) {
      let d = Math.abs(a - arm.at);
      d = Math.min(d, Math.PI * 2 - d);
      // A rounded bump: wide at the base, narrowing to a soft tip.
      r += arm.len * Math.exp(-((d / arm.width) ** 2));
    }
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const f = (v: number) => v.toFixed(3);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i + n - 1) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + "Z";
}

type Blob = {
  d: string;
  /** Centre, as a fraction of the stage size from its middle. */
  x: number;
  y: number;
  /** Diameter, as a fraction of the stage size. */
  size: number;
  rot: number;
  tone: "cobalt" | "soft" | "ink";
  delay: number;
};

const BLOBS: Blob[] = [
  { d: splat(7, 7), x: 0, y: 0, size: 1, rot: 0, tone: "cobalt", delay: 0 },
  {
    d: splat(21, 5),
    x: -0.42,
    y: 0.3,
    size: 0.34,
    rot: 40,
    tone: "soft",
    delay: 90,
  },
  {
    d: splat(5, 4),
    x: 0.44,
    y: -0.33,
    size: 0.22,
    rot: -20,
    tone: "ink",
    delay: 150,
  },
  {
    d: splat(13, 4),
    x: 0.36,
    y: 0.4,
    size: 0.16,
    rot: 80,
    tone: "cobalt",
    delay: 190,
  },
];

const DROPS = (() => {
  const rnd = prng(42);
  const tones = ["cobalt", "soft", "ink", "cobalt", "soft"] as const;
  return Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2 + rnd() * 0.3;
    const dist = 0.56 + rnd() * 0.32;
    return {
      x: Math.cos(a) * dist,
      y: Math.sin(a) * dist * 0.92,
      size: 0.012 + rnd() * 0.03,
      tone: tones[i % tones.length],
      delay: 110 + rnd() * 160,
    };
  });
})();

// ---------- Timeline (ms) ----------

const T = {
  letters: 380,
  letterGap: 45,
  collapse: 1500,
  fly: 2050,
  flyMs: 720,
};
const SPRING = "cubic-bezier(0.2, 1.35, 0.35, 1)";
const OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const IN = "cubic-bezier(0.55, 0, 0.85, 0.35)";
const GLIDE = "cubic-bezier(0.7, 0, 0.2, 1)";
const COBALT = "#2747e8";
const SOFT = "#8ea0ff";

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
    const stage = root.current;
    if (!html.hasAttribute("data-intro") || !stage) {
      setActive(false);
      return;
    }
    try {
      localStorage.setItem(INTRO_KEY, "1");
    } catch {
      // Without storage it simply plays again next time.
    }

    const q = <E extends Element = HTMLElement>(s: string) =>
      Array.from(stage.querySelectorAll<E & HTMLElement>(s));
    const mark = stage.querySelector<HTMLElement>(".hello-mark")!;
    const letters = q(".hello-mark > span");
    const dot = letters[DOT];
    const paint = q(".hello-paint");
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
      // Let the overlay's last frame paint before it goes.
      requestAnimationFrame(() => {
        anims.forEach((a) => a.cancel());
        setActive(false);
      });
    };

    // 1. The splash: the big splat lands with an overshoot, the others follow and drops
    //    fly out from the middle.
    const W = stage
      .querySelector(".hello-stage")!
      .getBoundingClientRect().width;
    for (const el of paint) {
      const delay = Number(el.dataset.delay);
      const rot = `rotate(${el.dataset.rot ?? 0}deg)`;
      if (el.classList.contains("drop")) {
        const fx = -Number(el.dataset.x) * W;
        const fy = -Number(el.dataset.y) * W;
        play(
          el,
          [
            {
              transform: `translate(-50%, -50%) translate(${fx}px, ${fy}px) scale(0)`,
            },
            { transform: "translate(-50%, -50%) scale(1)" },
          ],
          { duration: 620, delay, easing: OUT },
        );
      } else {
        play(
          el,
          [
            { transform: `translate(-50%, -50%) ${rot} scale(0)` },
            { transform: `translate(-50%, -50%) ${rot} scale(1)` },
          ],
          { duration: 720, delay, easing: SPRING },
        );
      }
    }

    // 2. The wordmark rises in, letter by letter; the dot pops in last.
    letters.forEach((el, i) => {
      if (i === DOT) return;
      const order = i < DOT ? i : i - 1;
      play(
        el,
        [
          { opacity: 0, transform: "translateY(0.45em)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 560, delay: T.letters + order * T.letterGap, easing: OUT },
      );
    });
    play(
      dot,
      [
        { opacity: 0, transform: "scale(0)", color: SOFT },
        { opacity: 1, transform: "scale(1.7)", color: SOFT, offset: 0.55 },
        { opacity: 1, transform: "scale(1)", color: SOFT },
      ],
      {
        duration: 520,
        delay: T.letters + (WORD.length - 1) * T.letterGap + 60,
        easing: "cubic-bezier(0.3, 0, 0.2, 1)",
      },
    );

    // 3. The paint is pulled into the dot, and the wordmark turns to ink on paper.
    at(T.collapse, () => {
      const s = stage.querySelector(".hello-stage")!.getBoundingClientRect();
      const d = dot.getBoundingClientRect();
      const dx = d.left + d.width / 2 - (s.left + s.width / 2);
      const dy = d.top + d.height / 2 - (s.top + s.height / 2);
      for (const el of paint) {
        const px = Number(el.dataset.x) * s.width;
        const py = Number(el.dataset.y) * s.width;
        const far = Math.hypot(dx - px, dy - py) / s.width;
        play(
          el,
          [
            { transform: getComputedStyle(el).transform },
            {
              transform: `translate(-50%, -50%) translate(${dx - px}px, ${dy - py}px) scale(0)`,
            },
          ],
          { duration: 460, delay: far * 160, easing: IN },
        );
      }
      const ink = getComputedStyle(logo ?? mark).color;
      play(mark, [{ color: "#fff" }, { color: ink }], {
        duration: 320,
        delay: 140,
        easing: "ease",
      });
      play(
        dot,
        [
          { transform: "scale(1)", color: SOFT },
          { transform: "scale(1.9)", color: COBALT, offset: 0.6 },
          { transform: "scale(1)", color: COBALT },
        ],
        { duration: 560, delay: 300, easing: "cubic-bezier(0.3, 0, 0.2, 1)" },
      );
    });

    // 4. The wordmark flies into the header and lands on the logo.
    at(T.fly, () => {
      html.setAttribute("data-intro", "fly"); // the page's entrances start under the fade
      const from = mark.getBoundingClientRect();
      const to = logo?.getBoundingClientRect();
      if (to && to.width) {
        const scale = to.width / from.width;
        const x = to.left - from.left;
        const y = to.top + to.height / 2 - (from.top + from.height / 2);
        const ink = getComputedStyle(logo!).color;
        play(
          mark,
          [
            { transform: "none" },
            {
              transform: `translate(${x}px, ${y}px) scale(${scale})`,
            },
          ],
          { duration: T.flyMs, easing: GLIDE },
        );
        play(dot, [{ color: COBALT }, { color: ink }], {
          duration: 300,
          delay: T.flyMs - 360,
          easing: "ease",
        });
      } else {
        play(mark, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 });
      }
      play(
        stage,
        [
          { backgroundColor: "#f5f4f0" },
          { backgroundColor: "rgb(245 244 240 / 0)" },
        ],
        {
          duration: 520,
          delay: 80,
          easing: "ease",
        },
      );
      if (bar)
        play(bar, [{ opacity: 0 }, { opacity: 1 }], {
          duration: 380,
          delay: T.flyMs - 320,
          easing: "ease",
        });
      at(T.flyMs + 30, end);
    });

    // Skip: any click, key or scroll fades the intro out at once.
    const skip = () => {
      if (finished) return;
      timers.forEach(clearTimeout);
      html.setAttribute("data-intro", "fly");
      const fade = stage.animate([{ opacity: 1 }, { opacity: 0 }], {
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
    const opts = { passive: true } as const;
    addEventListener("pointerdown", skip, opts);
    addEventListener("keydown", skip);
    addEventListener("wheel", skip, opts);
    addEventListener("touchmove", skip, opts);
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
      <div className="hello-stage">
        {BLOBS.map((b, i) => (
          <svg
            key={`b${i}`}
            className={`hello-paint ${b.tone}`}
            viewBox="-1.6 -1.6 3.2 3.2"
            data-x={b.x}
            data-y={b.y}
            data-rot={b.rot}
            data-delay={b.delay}
            style={{
              left: `${50 + b.x * 100}%`,
              top: `${50 + b.y * 100}%`,
              width: `${b.size * 160}%`,
            }}
          >
            <path d={b.d} suppressHydrationWarning />
          </svg>
        ))}
        {DROPS.map((d, i) => (
          <span
            key={`d${i}`}
            className={`hello-paint drop ${d.tone}`}
            data-x={d.x}
            data-y={d.y}
            data-delay={Math.round(d.delay)}
            style={{
              left: `${50 + d.x * 100}%`,
              top: `${50 + d.y * 100}%`,
              width: `${d.size * 100}%`,
            }}
          />
        ))}
      </div>
      <div className="hello-mark">
        {WORD.split("").map((ch, i) => (
          <span key={i}>{ch}</span>
        ))}
      </div>
    </div>
  );
}
