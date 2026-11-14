import type { SVGProps } from "react";

// The site's icons: pixel glyphs drawn on a small square grid (mostly 7×7), part of the brand's pixel side
// (DESIGN.md, Personality). Import icons from here; add new ones with `pixelIcon`.

// `weight` is accepted (and ignored) so call sites can stay icon-library agnostic.
type IconProps = SVGProps<SVGSVGElement> & { weight?: string };

/**
 * Builds an icon from rows of a square grid, where "#" is a filled pixel. For crisp edges,
 * render it at a whole multiple of the grid: 14px for 7×7, 18px for 9×9.
 */
function pixelIcon(name: string, rows: string[]) {
  const d = rows
    .flatMap((row, y) =>
      [...row].map((cell, x) => (cell === "#" ? `M${x} ${y}h1v1h-1z` : "")),
    )
    .join("");

  function PixelIcon(iconProps: IconProps) {
    const props = { ...iconProps };
    delete props.weight;
    return (
      <svg
        width="1em"
        height="1em"
        viewBox={`0 0 ${rows.length} ${rows.length}`}
        fill="currentColor"
        shapeRendering="crispEdges"
        {...props}
      >
        <path d={d} />
      </svg>
    );
  }
  PixelIcon.displayName = name;
  return PixelIcon;
}

export const ArrowRight = pixelIcon("ArrowRight", [
  "...#...",
  "....#..",
  ".....#.",
  "#######",
  ".....#.",
  "....#..",
  "...#...",
]);

export const ArrowLeft = pixelIcon("ArrowLeft", [
  "...#...",
  "..#....",
  ".#.....",
  "#######",
  ".#.....",
  "..#....",
  "...#...",
]);

export const ArrowUpRight = pixelIcon("ArrowUpRight", [
  "..#####",
  ".....##",
  "....#.#",
  "...#..#",
  "..#...#",
  ".#.....",
  "#......",
]);

export const Play = pixelIcon("Play", [
  ".#.....",
  ".##....",
  ".###...",
  ".####..",
  ".###...",
  ".##....",
  ".#.....",
]);

export const Pause = pixelIcon("Pause", [
  ".......",
  ".##.##.",
  ".##.##.",
  ".##.##.",
  ".##.##.",
  ".##.##.",
  ".......",
]);

/** A game-menu pointer: marks the highlighted row in menus. */
export const Pointer = pixelIcon("Pointer", [
  ".......",
  ".#.....",
  ".###...",
  ".#####.",
  ".###...",
  ".#.....",
  ".......",
]);

export const CaretDown = pixelIcon("CaretDown", [
  ".......",
  "#.....#",
  ".#...#.",
  "..#.#..",
  "...#...",
  ".......",
  ".......",
]);

export const Check = pixelIcon("Check", [
  ".......",
  "......#",
  ".....#.",
  "#...#..",
  ".#.#...",
  "..#....",
  ".......",
]);

export const Close = pixelIcon("Close", [
  "#.....#",
  ".#...#.",
  "..#.#..",
  "...#...",
  "..#.#..",
  ".#...#.",
  "#.....#",
]);

export const Menu = pixelIcon("Menu", [
  ".......",
  "#######",
  ".......",
  "#######",
  ".......",
  "#######",
  ".......",
]);

export const Minus = pixelIcon("Minus", [
  ".......",
  ".......",
  ".......",
  "#######",
  ".......",
  ".......",
  ".......",
]);

export const Plus = pixelIcon("Plus", [
  "...#...",
  "...#...",
  "...#...",
  "#######",
  "...#...",
  "...#...",
  "...#...",
]);

export const Globe = pixelIcon("Globe", [
  "..#####..",
  ".#..#..#.",
  "#..#.#..#",
  "#..#.#..#",
  "#########",
  "#..#.#..#",
  "#..#.#..#",
  ".#..#..#.",
  "..#####..",
]);

export const Info = pixelIcon("Info", [
  "...#...",
  ".......",
  "..##...",
  "...#...",
  "...#...",
  "...#...",
  "..###..",
]);

export const Warning = pixelIcon("Warning", [
  "...#...",
  "...#...",
  "...#...",
  "...#...",
  "...#...",
  ".......",
  "...#...",
]);
