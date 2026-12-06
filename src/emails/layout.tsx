import type { ReactNode } from "react";
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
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

// Brand tokens from src/app/globals.css. Email clients can't read CSS variables, so the
// values are repeated here. Keep the two in step.
const colors = {
  paper: "#f5f4f0",
  card: "#ffffff",
  ink: "#12131a",
  dim: "#6b6d78",
  soft: "#9a9ca8",
  line: "#e6e5e0",
  cobalt: "#2747e8",
  "cobalt-soft": "#8ea0ff",
  night: "#05060c",
  "on-night": "#f2f3f8",
  "night-dim": "#a3a6b8",
};

// Body text uses each device's own sans (Inter isn't installed anywhere by default).
const sans = [
  "-apple-system",
  "BlinkMacSystemFont",
  "Segoe UI",
  "Helvetica Neue",
  "Arial",
  "sans-serif",
];
// Headlines: Instrument Serif, served from hej.studio (Apple Mail, iOS and Outlook for
// Mac load it); Georgia where web fonts are stripped (Gmail).
const display = ["Instrument Serif", "Georgia", "Times New Roman", "serif"];

const config = {
  presets: [pixelBasedPreset],
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans,
        display,
        mono: ["SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
    },
  },
};

// Google's subsets: basic Latin, and Latin Extended (Czech and other accented letters).
const LATIN =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
const LATIN_EXT =
  "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF";

/**
 * The site's display font, served from our own domain so opening an email never contacts
 * Google. One file per subset, each limited to its characters.
 */
function DisplayFont() {
  const face = (style: "normal" | "italic", file: string, range: string) =>
    `@font-face{font-family:"Instrument Serif";font-style:${style};font-weight:400;font-display:swap;src:url(${site.url}/email/fonts/${file}) format("woff2");unicode-range:${range};}`;
  const css = [
    face("normal", "instrument-serif-regular-latin-ext.woff2", LATIN_EXT),
    face("normal", "instrument-serif-regular-latin.woff2", LATIN),
    face("italic", "instrument-serif-italic-latin-ext.woff2", LATIN_EXT),
    face("italic", "instrument-serif-italic-latin.woff2", LATIN),
  ].join("");
  return <style>{css}</style>;
}

/** Labels are mono and uppercase, like the eyebrows on the site. */
export function Label({ children }: { children: ReactNode }) {
  return (
    <Text className="m-0 font-mono text-[11px] leading-[16px] tracking-[0.08em] text-dim uppercase">
      {children}
    </Text>
  );
}

/**
 * A serif headline, like the site's. `soft` is the grey italic second half
 * ("Real shops. *Real customers.*").
 */
export function Headline({
  children,
  soft,
}: {
  children: ReactNode;
  soft?: ReactNode;
}) {
  return (
    <Heading
      as="h1"
      className="m-0 mt-[14px] font-display text-[44px] leading-[46px] font-normal text-ink"
    >
      {children}
      {soft && (
        <>
          {" "}
          <span className="text-soft italic">{soft}</span>
        </>
      )}
    </Heading>
  );
}

/** One row of a summary card: a label above its value, a hairline above every row but the first. */
export function Row({
  label,
  first,
  children,
}: {
  label: string;
  first?: boolean;
  children: ReactNode;
}) {
  return (
    <Section
      className={
        first
          ? "py-[14px]"
          : "border-0 border-t border-solid border-line py-[14px]"
      }
    >
      <Label>{label}</Label>
      <Text className="m-0 mt-[6px] text-[15px] leading-[22px] whitespace-pre-wrap text-ink">
        {children}
      </Text>
    </Section>
  );
}

/** A white card with a hairline, like the cards on the site. */
export function Card({ children }: { children: ReactNode }) {
  return (
    <Section className="rounded-[20px] border border-solid border-line bg-card px-[24px] pt-[4px] pb-[4px]">
      {children}
    </Section>
  );
}

/** The dark closing card, like the closing block at the end of each page. */
export function NightCard({ children }: { children: ReactNode }) {
  return (
    <Section className="mt-[40px] rounded-[28px] bg-night px-[28px] py-[32px] text-on-night">
      {/* A PNG at 3× (public/email): many clients don't show SVG. */}
      <Img
        src={`${site.url}/email/wordmark-white.png`}
        width="120"
        height="24"
        alt="hej.studio"
        className="mb-[24px] block border-0"
      />
      {children}
    </Section>
  );
}

/** The site's primary button: an ink pill with a cobalt arrow. */
export function PillButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Button
      href={href}
      className="box-border rounded-full bg-ink px-[22px] py-[13px] text-[15px] leading-[18px] font-medium text-white no-underline"
    >
      {children}
      <span className="text-cobalt-soft">&nbsp;&nbsp;→</span>
    </Button>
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
          <DisplayFont />
        </Head>
        <Body className="m-0 bg-paper px-[12px] py-[40px] font-sans text-ink">
          <Preview>{preview}</Preview>
          <Container className="mx-auto max-w-[560px]">
            <Link href={site.url} className="inline-block">
              {/* A PNG of the wordmark at 3× (public/email): many clients don't show SVG. */}
              <Img
                src={`${site.url}/email/wordmark.png`}
                width="140"
                height="28"
                alt="hej.studio"
                className="block border-0 text-[20px] font-bold text-ink"
              />
            </Link>
            <Section className="mt-[48px]">{children}</Section>
            <Section className="mt-[48px] text-[12px] leading-[18px] text-dim">
              {footer}
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
