import type { ReactNode } from "react";
import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
  pixelBasedPreset,
} from "react-email";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";

// Brand tokens from src/app/globals.css (see DESIGN.md). Email clients can't read CSS variables,
// so the values are repeated here. Keep the two in step.
const colors = {
  paper: "#f4f5f7",
  surface: "#e9ebf0",
  ink: "#0d1430",
  "ink-muted": "#565b70",
  cobalt: "#2a47e8",
  "cobalt-muted": "#d6dcfc",
};

// Geist shows where it's installed; everyone else gets their system sans.
const latin = [
  "Geist",
  "-apple-system",
  "BlinkMacSystemFont",
  "Segoe UI",
  "Helvetica Neue",
  "Arial",
];

const config = {
  presets: [pixelBasedPreset],
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans: [...latin, "sans-serif"],
        // Hej Pixel loads by URL (see EmailLayout) where the client allows web fonts (Apple
        // Mail, iOS); elsewhere labels fall back to a system monospace.
        pixel: [
          "Hej Pixel",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
    },
  },
};

/** Labels are Hej Pixel and uppercase, like `.label` on the site. */
export function Label({ children }: { children: ReactNode }) {
  return (
    <Text className="m-0 font-pixel text-[15px] leading-[20px] tracking-[0.1em] text-ink-muted uppercase">
      {children}
    </Text>
  );
}

/** One row of a summary card: a label above its value. Rows are set apart by space, not rules. */
export function Row({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <Section className="py-[12px]">
      <Label>{label}</Label>
      <Text className="m-0 mt-[4px] text-[15px] leading-[22px] whitespace-pre-wrap text-ink">
        {children}
      </Text>
    </Section>
  );
}

/**
 * A box with the site's pixel-art corners, built for email: clip-path doesn't work there, so
 * the corners are two stacked strips above and below the body, each inset like the pixel
 * steps (the first row misses three pixels, the next two miss one). `px` is one pixel, as in
 * the `pixel-corners` utilities. Clients that ignore the margins (Outlook on Windows) show a
 * plain square box.
 */
export function PixelBox({
  px,
  color,
  inline,
  className,
  children,
}: {
  px: number;
  color: string;
  /** Hug the content (buttons) instead of taking the full width. */
  inline?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const strip = (inset: number, height: number) => (
    <div
      style={{
        margin: `0 ${inset}px`,
        height,
        lineHeight: `${height}px`,
        fontSize: 0,
        backgroundColor: color,
      }}
    >
      &nbsp;
    </div>
  );
  return (
    <table
      role="presentation"
      cellPadding={0}
      cellSpacing={0}
      border={0}
      width={inline ? undefined : "100%"}
    >
      <tbody>
        <tr>
          <td>
            {strip(px * 3, px)}
            {strip(px, px * 2)}
            <div className={className} style={{ backgroundColor: color }}>
              {children}
            </div>
            {strip(px, px * 2)}
            {strip(px * 3, px)}
          </td>
        </tr>
      </tbody>
    </table>
  );
}

/** A tinted card holding summary rows, like the product and review cards on the site. */
export function Card({ children }: { children: ReactNode }) {
  return (
    <PixelBox px={4} color={colors.surface} className="px-[24px] py-[4px]">
      {children}
    </PixelBox>
  );
}

/**
 * The closing card in cobalt with paper text, like the call to action at the end of each
 * page, with the pixel symbol on top.
 */
export function CobaltCard({ children }: { children: ReactNode }) {
  return (
    <Section className="mt-[40px]">
      <PixelBox
        px={6}
        color={colors.cobalt}
        className="px-[28px] py-[26px] text-paper"
      >
        {/* A PNG of the paper pixel symbol at 3×; 48px wide keeps its pixels whole. */}
        <Img
          src={`${site.url}/email/symbol.png`}
          width="48"
          height="30"
          alt=""
          className="mb-[24px] block border-0"
        />
        {children}
      </PixelBox>
    </Section>
  );
}

/** A pixel-built cobalt button, like the site's primary button. */
export function PixelButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <PixelBox px={2} color={colors.cobalt} inline>
      <Link
        href={href}
        className="block px-[20px] py-[9px] text-[15px] leading-[18px] font-medium text-paper no-underline"
      >
        {children}
      </Link>
    </PixelBox>
  );
}

/**
 * The frame shared by every email: paper page, the hej.studio wordmark, content, then small
 * print. Like the site, sections are separated by space rather than dividers.
 */
export function EmailLayout({
  locale,
  preview,
  children,
  footer,
}: {
  locale: Locale;
  preview: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <Html lang={locale}>
      <Tailwind config={config}>
        <Head>
          <meta name="color-scheme" content="light" />
          <meta name="supported-color-schemes" content="light" />
          {/* Hej Pixel for labels, where the client loads web fonts (public/email, written
              by `pnpm font:build`). */}
          <style>{`@font-face{font-family:"Hej Pixel";src:url(${site.url}/email/hej-pixel.otf) format("opentype");font-weight:400;font-style:normal;font-display:swap}`}</style>
        </Head>
        <Body className="m-0 bg-paper px-[12px] py-[40px] font-sans text-ink">
          <Preview>{preview}</Preview>
          <Container className="mx-auto max-w-[560px]">
            <Link href={site.url} className="inline-block">
              {/* A PNG of the pixel wordmark (public/brand), at 3×: many email clients don't
                  show SVG. 100px wide keeps its pixels whole. */}
              <Img
                src={`${site.url}/email/wordmark.png`}
                width="100"
                height="18"
                alt="hej.studio"
                className="block border-0 text-[20px] font-semibold text-cobalt"
              />
            </Link>
            <Section className="mt-[48px]">{children}</Section>
            <Section className="mt-[48px] text-[12px] leading-[18px] text-ink-muted">
              {footer}
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
