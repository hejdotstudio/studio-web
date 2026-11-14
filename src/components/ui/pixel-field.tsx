import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const COLUMNS = 36;
const ROWS = 30;

// A small seeded random generator, so the pattern is the same on every render and build.
function random(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/**
 * Scattered cobalt pixels, densest in the top-right corner and thinning out towards the
 * bottom left, so they never crowd the text beside them. A few twinkle slowly (off for
 * reduced motion; styles in globals.css). Pure decoration.
 */
export function PixelField({
  seed = 11,
  className,
}: {
  seed?: number;
  className?: string;
}) {
  const next = random(seed);
  const pixels: { x: number; y: number; opacity: number; twinkle?: number }[] =
    [];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLUMNS; x++) {
      // 1 in the top-right corner, 0 at the far edges.
      const towardCorner = (x / (COLUMNS - 1)) * (1 - y / (ROWS - 1));
      if (next() > Math.pow(towardCorner, 1.6) * 0.55) continue;
      pixels.push({
        x,
        y,
        opacity: [0.25, 0.5, 1][Math.floor(next() * 3)],
        twinkle: next() < 0.18 ? Math.round(next() * 4000) : undefined,
      });
    }
  }

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${COLUMNS} ${ROWS}`}
      preserveAspectRatio="xMaxYMin meet"
      shapeRendering="crispEdges"
      className={cn("pointer-events-none text-cobalt", className)}
    >
      {pixels.map(({ x, y, opacity, twinkle }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={1}
          height={1}
          fill="currentColor"
          opacity={opacity}
          className={twinkle === undefined ? undefined : "pixel-twinkle"}
          style={
            twinkle === undefined
              ? undefined
              : ({ animationDelay: `${twinkle}ms` } as CSSProperties)
          }
        />
      ))}
    </svg>
  );
}
