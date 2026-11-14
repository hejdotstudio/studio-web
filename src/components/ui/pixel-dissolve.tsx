import { cn } from "@/lib/cn";

const CELL = 12;
const COLUMNS = 160; // 1920px wide; narrower screens crop it from both sides.
const ROWS = 9;

// A small seeded random generator, so the pattern is the same on every render and build.
function random(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/**
 * A row of cobalt pixels that thins out as it goes down, so a cobalt block above dissolves
 * into the page below it. Pure decoration: an SVG with fixed square cells.
 */
export function PixelDissolve({
  seed = 7,
  className,
}: {
  seed?: number;
  className?: string;
}) {
  const next = random(seed);
  const cells: [number, number][] = [];
  for (let row = 0; row < ROWS; row++) {
    // Nearly solid at the top, a few stray pixels at the bottom.
    const density = Math.pow(1 - row / ROWS, 2.2);
    for (let column = 0; column < COLUMNS; column++) {
      if (next() < density) cells.push([column * CELL, row * CELL]);
    }
  }

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${COLUMNS * CELL} ${ROWS * CELL}`}
      preserveAspectRatio="xMidYMin slice"
      className={cn("block h-[108px] w-full text-cobalt", className)}
    >
      <path
        fill="currentColor"
        d={cells
          .map(([x, y]) => `M${x} ${y}h${CELL}v${CELL}h-${CELL}z`)
          .join("")}
      />
    </svg>
  );
}
