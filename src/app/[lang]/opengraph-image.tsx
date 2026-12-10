import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { defaultLocale, isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import {
  WORDMARK_PATHS,
  WORDMARK_RATIO,
  WORDMARK_VIEWBOX,
} from "@/components/ui/wordmark";

export const alt = "Hej Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Static font files (see assets/og/README.md); the site's web fonts can't be used here.
const font = (file: string) => readFile(join(process.cwd(), "assets/og", file));
const fonts = Promise.all([
  font("instrument-serif.woff"),
  font("instrument-serif-italic.woff"),
]);

const PAPER = "#f4f6fa";
const W = 1200;
const H = 630;

/** The soft cobalt glow at the top right, as an SVG background. */
function glow() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g" cx="0.8" cy="0.1" r="0.6"><stop offset="0" stop-color="rgb(39,71,232)" stop-opacity="0.16"/><stop offset="1" stop-color="rgb(39,71,232)" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
const background = glow();
const INK = "#12131a";
const COBALT = "#2747e8";

/**
 * The link preview, in the site's own look: paper with the cobalt glow, the wordmark, and
 * the hero headline with its cobalt word.
 */
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  // Image routes are Route Handlers, where `next/root-params` isn't available yet.
  const { lang } = await params;
  const dict = dictionaries[isLocale(lang) ? lang : defaultLocale];
  const { hero } = dict.home;
  const [serif, serifItalic] = await fonts;

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px 72px",
        background: PAPER,
        color: INK,
      }}
    >
      {/* The site's soft cobalt glow. */}
      <img
        src={background}
        width={W}
        height={H}
        alt=""
        style={{ position: "absolute", left: 0, top: 0 }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <svg
          viewBox={WORDMARK_VIEWBOX}
          width={Math.round(40 * WORDMARK_RATIO)}
          height={40}
          fill={INK}
        >
          {WORDMARK_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          columnGap: 30,
          fontFamily: "Instrument Serif",
          fontSize: 124,
          lineHeight: 1.02,
          maxWidth: 1000,
        }}
      >
        <span>{hero.title}</span>
        <span style={{ fontStyle: "italic", color: COBALT }}>
          {hero.words[0]}
        </span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        {
          name: "Instrument Serif",
          data: serifItalic,
          style: "italic",
          weight: 400,
        },
      ],
    },
  );
}
