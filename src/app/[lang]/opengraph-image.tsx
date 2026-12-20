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

// A static font file (see assets/og/README.md); the site's web font can't be used here.
const font = readFile(
  join(process.cwd(), "assets/og/mona-sans-expanded-500.ttf"),
);
// The hero illustration, as a data URL: the renderer can't fetch from the site itself.
const city = readFile(join(process.cwd(), "public/art/ostrava.jpg")).then(
  (data) => `data:image/jpeg;base64,${data.toString("base64")}`,
);

const SKY = "#3654ea";
const WHITE = "#ffffff";

/** The link preview, like the hero: the headline in the blue sky over Ostrava. */
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const hero = dictionaries[locale].home.hero;
  const [mona, cityUrl] = await Promise.all([font, city]);
  const markHeight = 30;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: SKY,
        color: WHITE,
        fontFamily: "Mona Sans",
      }}
    >
      <img
        src={cityUrl}
        alt=""
        width={1470}
        height={630}
        style={{ position: "absolute", left: -135, bottom: -40 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 30,
          padding: "60px 64px",
        }}
      >
        <svg
          width={markHeight * WORDMARK_RATIO}
          height={markHeight}
          viewBox={WORDMARK_VIEWBOX}
          fill={WHITE}
        >
          {WORDMARK_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        <div
          style={{
            fontSize: 56,
            lineHeight: 1.06,
            letterSpacing: "-0.02em",
            maxWidth: 1000,
          }}
        >
          {hero.title}
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Mona Sans", data: mona, weight: 500, style: "normal" }],
    },
  );
}
