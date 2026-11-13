import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { defaultLocale, isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { splitWords } from "@/i18n/format";

export const alt = "Hej Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function svgDataUri(file: string) {
  const svg = await readFile(join(process.cwd(), "public/brand", file));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

/** Fonts for scripts the image renderer can't draw on its own. */
const cjkFonts: Record<string, string> = {
  ko: "Noto Sans KR",
  ja: "Noto Sans JP",
};

/**
 * The image renderer only bundles Latin fonts. For Korean and Japanese, fetch just the glyphs
 * the motto needs from Google Fonts — server-side, when the image is rendered, never from the visitor.
 */
async function cjkFont(family: string, text: string) {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:wght@500&text=${encodeURIComponent(text)}`,
      )
    ).text();
    const url = css.match(
      /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/,
    )?.[1];
    if (!url) return [];
    const data = await (await fetch(url)).arrayBuffer();
    return [
      { name: family, data, weight: 500 as const, style: "normal" as const },
    ];
  } catch {
    return []; // Without the font the image still renders, with boxes for the missing glyphs.
  }
}

// Image routes are Route Handlers, where `next/root-params` isn't available yet: read `params`.
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = dictionaries[isLocale(lang) ? lang : defaultLocale];
  const [wordmark, symbol, fonts] = await Promise.all([
    svgDataUri("wordmark - negative - asset.svg"),
    svgDataUri("symbol - asset.svg"),
    lang in cjkFonts ? cjkFont(cjkFonts[lang], dict.meta.motto) : [],
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#2a47e8",
        color: "#fff4e6",
      }}
    >
      <img src={wordmark} width={310} height={62} alt="" />
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontSize: 88,
            lineHeight: lang in cjkFonts ? 1.2 : 1,
            letterSpacing: lang in cjkFonts ? -1 : -4,
            maxWidth: 820,
            // Only set keys that apply: the renderer crashes on style values that are `undefined`.
            ...(fonts.length > 0 && { fontFamily: cjkFonts[lang] }),
            ...(lang === "ko" && { wordBreak: "keep-all" as const }),
            // Japanese wraps between whole phrases, like the hero, instead of mid-word.
            ...(lang === "ja" && {
              display: "flex",
              flexWrap: "wrap" as const,
            }),
          }}
        >
          {lang === "ja"
            ? [
                ...splitWords(
                  dict.meta.motto.slice(0, dict.meta.motto.lastIndexOf(" ")),
                  "ja",
                ),
                "\u00a0hej!",
              ].map((chunk, i) => <span key={i}>{chunk}</span>)
            : dict.meta.motto}
        </div>
        <img src={symbol} width={192} height={120} alt="" />
      </div>
    </div>,
    // An empty `fonts` list would replace the built-in font rather than add to it.
    { ...size, ...(fonts.length > 0 && { fonts }) },
  );
}
