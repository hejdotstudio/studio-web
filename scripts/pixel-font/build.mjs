// Builds Hej Pixel (src/app/fonts/hej-pixel.otf) from the pixel grids in glyphs.mjs, plus a
// public copy (public/email/hej-pixel.otf) that the emails load by URL.
// Run with `pnpm font:build` after changing a glyph.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";
import {
  accents,
  apostrophed,
  composed,
  glyphs,
  narrowAccents,
} from "./glyphs.mjs";

const PIXEL = 100; // font units per pixel; 1000 units per em, so 1px at a 10px font size
const BASELINE_ROW = 6; // row 6 sits on the baseline
const outputs = [
  "../../src/app/fonts/hej-pixel.otf",
  "../../public/email/hej-pixel.otf",
].map((path) => fileURLToPath(new URL(path, import.meta.url)));

/** A glyph as a set of "x,y" pixels (y as a grid row) plus its width in pixels. */
function toPixels({ rows, y = 0 }) {
  const pixels = new Set();
  rows.forEach((row, r) =>
    [...row].forEach((cell, x) => cell === "#" && pixels.add(`${x},${y + r}`)),
  );
  return { pixels, width: Math.max(...rows.map((row) => row.length)) };
}

function compose(base, accent, upper) {
  const glyph = toPixels(glyphs[base]);
  const narrow = glyph.width === 3;
  const rows = narrow
    ? narrowAccents[accent]
    : accents[accent][upper ? "upper" : "lower"];
  if (!rows) throw new Error(`No ${accent} for ${base}`);
  // Capitals: the accent ends a row above the cap height (row 0). Lowercase: a row above
  // the x-height (row 2), so it ends on row 0.
  const top = (upper ? -1 : 1) - rows.length;
  const left = Math.floor((glyph.width - rows[0].length) / 2);
  rows.forEach((row, r) =>
    [...row].forEach(
      (cell, x) => cell === "#" && glyph.pixels.add(`${left + x},${top + r}`),
    ),
  );
  return glyph;
}

/** Outlines: one rectangle per horizontal run of pixels. */
function toPath({ pixels }) {
  const path = new opentype.Path();
  const byRow = new Map();
  for (const key of pixels) {
    const [x, y] = key.split(",").map(Number);
    byRow.set(y, [...(byRow.get(y) ?? []), x]);
  }
  for (const [row, xs] of byRow) {
    xs.sort((a, b) => a - b);
    let start = xs[0];
    for (let i = 1; i <= xs.length; i++) {
      if (i < xs.length && xs[i] === xs[i - 1] + 1) continue;
      const end = xs[i - 1] + 1;
      const top = (BASELINE_ROW + 1 - row) * PIXEL;
      const bottom = top - PIXEL;
      // Counter-clockwise, as CFF outlines expect.
      path.moveTo(start * PIXEL, bottom);
      path.lineTo(end * PIXEL, bottom);
      path.lineTo(end * PIXEL, top);
      path.lineTo(start * PIXEL, top);
      path.close();
      start = xs[i];
    }
  }
  return path;
}

const shapes = new Map(
  Object.entries(glyphs).map(([char, glyph]) => [char, toPixels(glyph)]),
);
for (const [char, base, accent] of composed) {
  shapes.set(char, compose(base, accent, base === base.toUpperCase()));
}
for (const [char, base, mark] of apostrophed) {
  const glyph = toPixels(glyphs[base]);
  mark.rows.forEach((row) => glyph.pixels.add(`${mark.x},${row}`));
  glyph.width = Math.max(glyph.width, mark.x + 1);
  shapes.set(char, glyph);
}

const fontGlyphs = [
  new opentype.Glyph({
    name: ".notdef",
    advanceWidth: 6 * PIXEL,
    path: new opentype.Path(),
  }),
  ...[
    [" ", 3],
    [" ", 3],
    [" ", 2],
    [" ", 2],
  ].map(
    ([char, width]) =>
      new opentype.Glyph({
        name: `space${char.codePointAt(0).toString(16)}`,
        unicode: char.codePointAt(0),
        advanceWidth: width * PIXEL,
        path: new opentype.Path(),
      }),
  ),
  ...[...shapes].map(
    ([char, shape]) =>
      new opentype.Glyph({
        name: `uni${char.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`,
        unicode: char.codePointAt(0),
        // One empty column after every glyph.
        advanceWidth: (shape.width + 1) * PIXEL,
        path: toPath(shape),
      }),
  ),
];

const font = new opentype.Font({
  familyName: "Hej Pixel",
  styleName: "Regular",
  unitsPerEm: 1000,
  // Ascender and descender put the caps' visual centre in the middle of the line box;
  // accents above the ascender still draw (Windows clipping uses the tallest glyph).
  ascender: 900,
  descender: -200,
  designer: "Hej Studio",
  glyphs: fontGlyphs,
});

// opentype.js stamps the file with the current time. Pin the clock while it's written, so
// rebuilding unchanged glyphs gives a byte-identical file (no noise in git).
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : [RealDate.UTC(2026, 10, 14)]));
  }
};
const data = font.toArrayBuffer();
globalThis.Date = RealDate;

for (const out of outputs) writeFileSync(out, Buffer.from(data));
console.log(`Hej Pixel: ${fontGlyphs.length} glyphs → ${outputs.join(", ")}`);
