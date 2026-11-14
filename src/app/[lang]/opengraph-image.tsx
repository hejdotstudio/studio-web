import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { defaultLocale, isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { fill } from "@/i18n/format";

export const alt = "Hej Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function svgDataUri(file: string) {
  const svg = await readFile(join(process.cwd(), "public/brand", file));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

// Image routes are Route Handlers, where `next/root-params` isn't available yet: read `params`.
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = dictionaries[isLocale(lang) ? lang : defaultLocale];
  const motto = fill(dict.meta.motto, dict.meta.mottoWords[0]);
  const [wordmark, symbol] = await Promise.all([
    svgDataUri("wordmark - pixelated - negative - asset.svg"),
    // Paper on cobalt; 192px wide is 8px per pixel.
    svgDataUri("symbol - pixelated - asset.svg"),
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
        color: "#f4f5f7",
      }}
    >
      <img src={wordmark} width={300} height={54} alt="" />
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
            lineHeight: 1,
            letterSpacing: -4,
            maxWidth: 820,
          }}
        >
          {motto}
        </div>
        <img src={symbol} width={192} height={120} alt="" />
      </div>
    </div>,
    size,
  );
}
