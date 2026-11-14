"use client";

import { useLenis } from "lenis/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const COVER_MS = 550;
const HOLD_MS = 280;
const REVEAL_MS = 650;
// The symbol fills like water, drains, and fills again until the next page is ready.
const FILL_DELAY_MS = 250;
const FILL_MS = 1400;
const FULL_AT = 0.65; // share of each fill cycle spent rising
// If the next page takes longer than this, lift the curtain anyway.
const MAX_WAIT_MS = 5000;
// The curtain is a grid of cobalt pixels about this many to the long side of the screen.
const PIXELS_LONG_SIDE = 22;

/**
 * Page transitions with the pixel Hej symbol. Internal link clicks are caught first (capture
 * phase, before Next's <Link> runs): a cobalt curtain builds up out of pixel blocks, bottom
 * to top with a little noise, the symbol appears as dim pixels and fills with glowing pixel
 * water, row by row (again and again while the next page loads), the route changes
 * underneath, then the pixels clear away the same way.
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
      const pixels = buildPixels(curtain.querySelector("[data-pixels]")!);
      curtain.style.visibility = "visible";

      // 1. Cover: pixels pop in from the bottom up, then the symbol appears as dim pixels.
      const cover = flip(pixels, [0, 1]);
      symbol.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 200,
        delay: COVER_MS * 0.4,
        fill: "both",
      });

      // Then pixel water rises inside it, row by row with an uneven, wave-like surface, and the
      // symbol glows as it fills. Full, it drains from the top and fills again: a loop until
      // the page is ready.
      const cycle = {
        duration: FILL_MS,
        delay: FILL_DELAY_MS,
        iterations: Infinity,
        fill: "backwards",
      } as const;
      symbol.querySelectorAll<SVGRectElement>("[data-cell]").forEach((cell) => {
        const rows = SYMBOL_PIXELS.length;
        const fromBottom = rows - 1 - Number(cell.dataset.row);
        const wave = Number(cell.dataset.wave);
        const on = (FULL_AT * (fromBottom + wave + 1)) / (rows + 2);
        const off = 0.86 + 0.1 * (fromBottom / (rows - 1));
        cell.animate(
          [
            { opacity: EMPTY, offset: 0 },
            { opacity: EMPTY, offset: on },
            { opacity: 1, offset: on + 0.01 },
            { opacity: 1, offset: off },
            { opacity: EMPTY, offset: off + 0.01 },
            { opacity: EMPTY, offset: 1 },
          ],
          cycle,
        );
      });
      symbol.animate(
        [
          { filter: "drop-shadow(0 0 2px rgb(244 245 247 / 0.2))" },
          {
            filter: "drop-shadow(0 0 14px rgb(244 245 247 / 0.6))",
            offset: FULL_AT,
          },
          {
            filter: "drop-shadow(0 0 14px rgb(244 245 247 / 0.6))",
            offset: 0.85,
          },
          { filter: "drop-shadow(0 0 2px rgb(244 245 247 / 0.2))" },
        ],
        cycle,
      );
      // The curtain lifts no sooner than the symbol's first fill, plus a beat to see it glow.
      const firstFill = wait(FILL_DELAY_MS + FILL_MS * FULL_AT + HOLD_MS);
      await cover;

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

      // 3. Reveal: the symbol fades, the pixels clear bottom to top and the new page's intro plays.
      delete document.documentElement.dataset.transitioning;
      symbol.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 200,
        fill: "forwards",
      });
      await flip(pixels, [1, 0], REVEAL_MS);

      curtain
        .getAnimations({ subtree: true })
        .forEach((animation) => animation.cancel());
      curtain.style.visibility = "hidden";
      curtain.querySelector("[data-pixels]")!.replaceChildren();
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
      style={{ visibility: "hidden" }}
      className="pointer-events-none fixed inset-0 z-[100] grid place-items-center"
    >
      <div data-pixels className="absolute inset-0 grid content-start" />
      <svg
        viewBox={`0 0 ${SYMBOL_PIXELS[0].length} ${SYMBOL_PIXELS.length}`}
        // Whole-pixel sizes (96 and 144px wide, 24 columns) keep seams from showing between cells.
        shapeRendering="crispEdges"
        className="relative w-24 overflow-visible text-paper md:w-36"
      >
        {SYMBOL_PIXELS.flatMap((row, y) =>
          [...row].map((pixel, x) =>
            pixel === "#" ? (
              <rect
                key={`${x}-${y}`}
                data-cell
                data-row={y}
                data-wave={WAVE[x % WAVE.length]}
                x={x}
                y={y}
                width={1}
                height={1}
                fill="currentColor"
                opacity={EMPTY}
              />
            ) : null,
          ),
        )}
      </svg>
    </div>
  );
}

// The Hej symbol (public/brand/symbol*.svg) as pixels: its two shapes rasterised onto a
// 24×15 grid, a pixel lit where the shape covers at least half of it.
const SYMBOL_PIXELS = [
  "#########...............",
  "#########...............",
  "#########...............",
  ".#########..............",
  "..#########.............",
  "..#########.............",
  "....#########...........",
  "......###########.......",
  "....####...#########....",
  "..######.....#########..",
  ".#######......#########.",
  ".#######......#########.",
  "########.......#########",
  "########.......#########",
  "########.......#########",
];

// How many rows each column's water lags behind, repeating across the symbol: the surface
// rises unevenly, like a small pixel wave.
const WAVE = [0, 1, 1, 2, 1, 1, 0, 0];

// The opacity of an empty (unlit) pixel of the symbol.
const EMPTY = 0.22;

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

/** Fills the layer with a grid of square cobalt cells, each with its row (0 is the top). */
function buildPixels(layer: HTMLElement) {
  const size = Math.ceil(
    Math.max(window.innerWidth, window.innerHeight) / PIXELS_LONG_SIDE,
  );
  const columns = Math.ceil(window.innerWidth / size);
  const rows = Math.ceil(window.innerHeight / size);
  layer.style.gridTemplateColumns = `repeat(${columns}, ${size}px)`;
  layer.style.gridAutoRows = `${size}px`;
  const cells = Array.from({ length: columns * rows }, (_, i) => {
    const cell = document.createElement("div");
    cell.className = "bg-cobalt";
    cell.style.opacity = "0";
    return { cell, row: Math.floor(i / columns), rows };
  });
  layer.replaceChildren(...cells.map(({ cell }) => cell));
  return cells;
}

/**
 * Switches every pixel's opacity from one value to the other, bottom rows first with some
 * noise, each one in a single hard step. Resolves when the last one has flipped.
 */
function flip(
  pixels: ReturnType<typeof buildPixels>,
  [from, to]: [number, number],
  duration = COVER_MS,
) {
  const animations = pixels.map(({ cell, row, rows }) => {
    const fromBottom = rows > 1 ? (rows - 1 - row) / (rows - 1) : 0;
    // Whole milliseconds: with fractional delays some animations end a hair short of 100%.
    const delay = Math.round(
      (fromBottom * 0.6 + Math.random() * 0.4) * (duration - 60),
    );
    return cell.animate([{ opacity: from }, { opacity: to }], {
      duration: 60,
      delay,
      easing: "steps(1, start)",
      fill: "both",
    });
  });
  return Promise.all(animations.map((animation) => animation.finished));
}

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
