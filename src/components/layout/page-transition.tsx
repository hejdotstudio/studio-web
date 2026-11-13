"use client";

import { useLenis } from "lenis/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const EASE = "cubic-bezier(0.7, 0, 0.25, 1)";
const COVER_MS = 550;
const HOLD_MS = 280;
const REVEAL_MS = 650;
// The symbol fills like water, drains, and fills again until the next page is ready.
const FILL_DELAY_MS = 250;
const FILL_MS = 1400;
const FULL_AT = 0.65; // share of each fill cycle spent rising
const SOFT = "cubic-bezier(0.2, 0.7, 0.2, 1)";
// If the next page takes longer than this, lift the curtain anyway.
const MAX_WAIT_MS = 5000;

/**
 * Page transitions with the Hej symbol. Internal link clicks are caught first (capture
 * phase, before Next's <Link> runs): a cobalt curtain slides up, the symbol's outline draws
 * itself and fills with glowing water (again and again while the next page loads), the route
 * changes underneath, then the curtain slides away.
 *
 * Plain DOM + Web Animations API, so it behaves the same in every browser. Skipped for
 * reduced motion, modified clicks, new tabs, downloads, external links and same-page links.
 * Back/forward navigation stays instant.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const curtainRef = useRef<HTMLDivElement>(null);
  const arrivedRef = useRef<(() => void) | null>(null);
  const busyRef = useRef(false);
  const lenisRef = useRef(lenis);

  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // The new route has rendered: let the waiting transition continue.
  useEffect(() => {
    arrivedRef.current?.();
    arrivedRef.current = null;
  }, [pathname]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onClick = (event: MouseEvent) => {
      if (reducedMotion.matches) return;
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;

      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || !anchor.href || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page or #hash: native

      event.preventDefault();
      // One transition at a time: clicks during a transition are ignored, not queued.
      if (busyRef.current) return;
      void run(url.pathname + url.search + url.hash);
    };

    const run = async (href: string) => {
      const curtain = curtainRef.current;
      if (!curtain) return router.push(href);
      busyRef.current = true;

      const symbol = curtain.querySelector("svg")!;
      const water = curtain.querySelector<SVGGElement>("[data-water]")!;
      const [back, front] =
        curtain.querySelectorAll<SVGPathElement>("[data-wave]");
      curtain.style.visibility = "visible";

      // 1. Cover: the curtain slides up while the symbol's outline draws itself.
      const cover = curtain.animate(
        [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }],
        {
          duration: COVER_MS,
          easing: EASE,
          fill: "forwards",
        },
      );
      curtain.querySelectorAll("[data-outline]").forEach((outline) =>
        outline.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
          duration: 700,
          delay: 150,
          easing: SOFT,
          fill: "both",
        }),
      );

      // Then water rises inside it, its two waves drifting at different speeds, and the symbol
      // glows brighter as it fills. Full, it drains and fills again: a loop until the page is ready.
      front.animate(
        [{ transform: "translateX(0)" }, { transform: "translateX(-50px)" }],
        {
          duration: 1300,
          iterations: Infinity,
        },
      );
      back.animate(
        [{ transform: "translateX(-50px)" }, { transform: "translateX(0)" }],
        {
          duration: 2100,
          iterations: Infinity,
        },
      );
      const cycle = {
        duration: FILL_MS,
        delay: FILL_DELAY_MS,
        iterations: Infinity,
        fill: "backwards",
      } as const;
      water.animate(
        [
          {
            transform: "translateY(66px)",
            opacity: 1,
            easing: "cubic-bezier(0.35, 0, 0.25, 1)",
          },
          { transform: "translateY(-3px)", opacity: 1, offset: FULL_AT },
          { transform: "translateY(-3px)", opacity: 1, offset: 0.85 },
          { transform: "translateY(-3px)", opacity: 0 },
        ],
        cycle,
      );
      symbol.animate(
        [
          { filter: "drop-shadow(0 0 2px rgb(255 244 230 / 0.25))" },
          {
            filter: "drop-shadow(0 0 14px rgb(255 244 230 / 0.6))",
            offset: FULL_AT,
          },
          {
            filter: "drop-shadow(0 0 14px rgb(255 244 230 / 0.6))",
            offset: 0.85,
          },
          { filter: "drop-shadow(0 0 2px rgb(255 244 230 / 0.25))" },
        ],
        cycle,
      );
      // The curtain lifts no sooner than the symbol's first fill, plus a beat to see it glow.
      const firstFill = wait(FILL_DELAY_MS + FILL_MS * FULL_AT + HOLD_MS);
      await cover.finished;

      // 2. Navigate behind the curtain. Page intros wait (see globals.css) until it lifts.
      document.documentElement.dataset.transitioning = "";
      const arrived = new Promise<void>(
        (resolve) => (arrivedRef.current = resolve),
      );
      router.push(href, { scroll: false });
      await Promise.race([arrived, wait(MAX_WAIT_MS)]);
      const top = anchorTop(new URL(href, window.location.href).hash);
      lenisRef.current?.scrollTo(top, { immediate: true, force: true });
      window.scrollTo(0, top);
      await firstFill;

      // 3. Reveal: the curtain slides away and the new page's intro plays.
      delete document.documentElement.dataset.transitioning;
      const reveal = curtain.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }],
        {
          duration: REVEAL_MS,
          easing: EASE,
          fill: "forwards",
        },
      );
      await reveal.finished;

      curtain
        .getAnimations({ subtree: true })
        .forEach((animation) => animation.cancel());
      curtain.style.visibility = "hidden";
      busyRef.current = false;
    };

    // Window capture runs before React's listeners, so <Link> sees the prevented click.
    window.addEventListener("click", onClick, { capture: true });
    return () =>
      window.removeEventListener("click", onClick, { capture: true });
  }, [router]);

  return (
    <div
      ref={curtainRef}
      aria-hidden
      style={{ visibility: "hidden", transform: "translateY(100%)" }}
      className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-cobalt"
    >
      <svg
        viewBox="0 0 100 62.5"
        className="w-24 overflow-visible text-cream md:w-32"
      >
        <defs>
          <clipPath id="transition-symbol">
            {SYMBOL.map((d) => (
              <path key={d} d={d} />
            ))}
          </clipPath>
        </defs>
        <g clipPath="url(#transition-symbol)">
          {/* The water level; starts below the symbol, so it begins empty. */}
          <g data-water style={{ transform: "translateY(66px)" }}>
            <path data-wave fill="currentColor" opacity={0.45} d={WAVE} />
            <path data-wave fill="currentColor" d={WAVE} />
          </g>
        </g>
        {SYMBOL.map((d) => (
          <path
            key={d}
            data-outline
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.25}
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        ))}
      </svg>
    </div>
  );
}

// The symbol's two parts; they mirror public/brand/symbol*.svg.
const SYMBOL = [
  "M100,62.29v.21h-37.5v-.21c0-10.23-4.91-19.3-12.5-25-4.33-3.24-9.51-5.39-15.16-6.04-.36-.04-.73-.08-1.1-.1-.83-.08-1.65-.11-2.49-.11s-1.66.03-2.47.11C12.68,29.89,0,16.42,0,0h37.5c0,10.22,4.91,19.3,12.5,25,4.61,3.46,10.2,5.67,16.28,6.15.81.06,1.63.1,2.47.1s1.66-.04,2.49-.1C87.34,32.4,100,45.86,100,62.29Z",
  "M31.25,31.25v31.25H0v-.21c0-16.43,12.68-29.89,28.78-31.14C29.59,31.21,30.41,31.25,31.25,31.25Z",
];

/** A wave 200 units wide with a 50-unit period, so sliding it 50 units sideways loops seamlessly. */
const WAVE = (() => {
  let d = "M0,0";
  for (let x = 0; x < 200; x += 25)
    d += ` Q${x + 12.5},${(x / 25) % 2 === 0 ? -2.5 : 2.5} ${x + 25},0`;
  return `${d} V80 H0 Z`;
})();

/** Where a #hash target sits on the new page (respecting its scroll-margin), or the top. */
function anchorTop(hash: string) {
  const target = hash
    ? document.getElementById(decodeURIComponent(hash.slice(1)))
    : null;
  if (!target) return 0;
  return (
    target.getBoundingClientRect().top +
    window.scrollY -
    parseFloat(getComputedStyle(target).scrollMarginTop)
  );
}

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
