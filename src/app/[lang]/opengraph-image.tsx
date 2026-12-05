import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { defaultLocale, isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export const alt = "Hej Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Static font files (see assets/og/README.md); the site's web fonts can't be used here.
const font = (file: string) => readFile(join(process.cwd(), "assets/og", file));
const fonts = Promise.all([
  font("instrument-serif.woff"),
  font("instrument-serif-italic.woff"),
  font("archivo-expanded-black.woff"),
  font("inter-medium.woff"),
]);

const PAPER = "#f5f4f0";
const W = 1200;
const H = 630;

/** A fixed pseudo-random value per dot, as on the site, so the pattern looks the same. */
const hash = (v: number) => {
  const t = Math.sin(v * 12.9898) * 43758.5453;
  return t - Math.floor(t);
};

/**
 * The site's light dot field as an SVG: faint ink specks, with cobalt dots lit around the
 * glow at the top right, under a soft cobalt glow.
 */
function dotField() {
  const gap = 26;
  const cx = W * 0.8;
  const cy = H * 0.12;
  let dots = "";
  for (let y = gap / 2; y < H; y += gap)
    for (let x = gap / 2; x < W; x += gap) {
      const d =
        Math.hypot((x - cx) / W, (y - cy) / H) +
        (hash(x * 0.37 + y * 1.13) - 0.5) * 0.3;
      const lit = Math.max(0, 1 - d / 0.62);
      dots +=
        lit > 0.05
          ? `<circle cx="${x}" cy="${y}" r="${(1.2 + lit * 1.4).toFixed(2)}" fill="rgba(39,71,232,${(0.12 + lit * 0.3).toFixed(3)})"/>`
          : `<rect x="${x - 0.8}" y="${y - 0.8}" width="1.6" height="1.6" fill="rgba(18,19,26,0.07)"/>`;
    }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g" cx="0.8" cy="0.1" r="0.6"><stop offset="0" stop-color="rgb(39,71,232)" stop-opacity="0.16"/><stop offset="1" stop-color="rgb(39,71,232)" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>${dots}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
const field = dotField();
const INK = "#12131a";
const COBALT = "#2747e8";

/**
 * The link preview, in the site's own look: paper with the cobalt glow and the light dot
 * field, the wordmark, the booking chip, and the hero headline with its cobalt word.
 */
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  // Image routes are Route Handlers, where `next/root-params` isn't available yet.
  const { lang } = await params;
  const dict = dictionaries[isLocale(lang) ? lang : defaultLocale];
  const { hero, announce } = dict.home;
  const [serif, serifItalic, archivo, inter] = await fonts;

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
      {/* The site's light dot field and cobalt glow. */}
      <img
        src={field}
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
        <div
          style={{
            fontFamily: "Archivo",
            fontSize: 38,
            letterSpacing: -1.2,
          }}
        >
          hej.studio
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "7px 22px 7px 7px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.85)",
            border: "1px solid rgba(18,19,26,0.08)",
            fontFamily: "Inter",
            fontSize: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 16px 7px 13px",
              borderRadius: 999,
              background: INK,
              color: "#fff",
              fontSize: 20,
            }}
          >
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                background: "#4ade80",
              }}
            />
            {announce.chip}
          </div>
          {announce.text}
        </div>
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
        { name: "Archivo", data: archivo, style: "normal", weight: 400 },
        { name: "Inter", data: inter, style: "normal", weight: 500 },
      ],
    },
  );
}
