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
  cream: "#fff4e6",
  surface: "#fbeedd",
  ink: "#0d1430",
  "ink-muted": "#565b70",
  cobalt: "#2a47e8",
  "cobalt-muted": "#d6dcfc",
};

// Geist shows where it's installed; everyone else gets their system sans. Japanese lists its
// fonts before Korean ones so kanji use Japanese glyph shapes, as on the site.
const latin = [
  "Geist",
  "-apple-system",
  "BlinkMacSystemFont",
  "Segoe UI",
  "Helvetica Neue",
  "Arial",
];
const japanese = [
  "Hiragino Sans",
  "Hiragino Kaku Gothic ProN",
  "Yu Gothic",
  "Meiryo",
];
const korean = ["Apple SD Gothic Neo", "Malgun Gothic"];

function config(locale: Locale) {
  const cjk =
    locale === "ja" ? [...japanese, ...korean] : [...korean, ...japanese];
  return {
    presets: [pixelBasedPreset],
    theme: {
      extend: {
        colors,
        fontFamily: {
          sans: [...latin, ...cjk, "sans-serif"],
          mono: [
            "Geist Mono",
            "SFMono-Regular",
            "Menlo",
            "Consolas",
            "monospace",
          ],
        },
      },
    },
  };
}

/** Labels are mono and uppercase, like `.label` on the site. CJK labels use the sans face. */
export function Label({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const cjk = locale === "ko" || locale === "ja";
  return (
    <Text
      className={
        cjk
          ? "m-0 font-sans text-[12px] leading-[17px] tracking-[0.02em] text-ink-muted"
          : "m-0 font-mono text-[11px] leading-[16px] tracking-[0.06em] text-ink-muted uppercase"
      }
    >
      {children}
    </Text>
  );
}

/** One row of a summary card: a label above its value. Rows are set apart by space, not rules. */
export function Row({
  locale,
  label,
  children,
}: {
  locale: Locale;
  label: string;
  children: ReactNode;
}) {
  return (
    <Section className="py-[12px]">
      <Label locale={locale}>{label}</Label>
      <Text className="m-0 mt-[4px] text-[15px] leading-[22px] whitespace-pre-wrap text-ink">
        {children}
      </Text>
    </Section>
  );
}

/** A tinted card holding summary rows, like the product and review cards on the site. */
export function Card({ children }: { children: ReactNode }) {
  return (
    <Section className="rounded-[6px] bg-surface px-[24px] py-[12px]">
      {children}
    </Section>
  );
}

/** The closing card in cobalt with cream text, like the call to action at the end of each page. */
export function CobaltCard({ children }: { children: ReactNode }) {
  return (
    <Section className="mt-[40px] rounded-[16px] bg-cobalt px-[28px] py-[32px] text-cream">
      {children}
    </Section>
  );
}

/**
 * The frame shared by every email: cream page, the hej.studio wordmark, content, then small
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
      <Tailwind config={config(locale)}>
        <Head>
          <meta name="color-scheme" content="light" />
          <meta name="supported-color-schemes" content="light" />
        </Head>
        <Body className="m-0 bg-cream px-[12px] py-[40px] font-sans text-ink">
          <Preview>{preview}</Preview>
          <Container className="mx-auto max-w-[560px]">
            <Link href={site.url} className="inline-block">
              {/* A PNG of public/brand/wordmark: many email clients don't show SVG. */}
              <Img
                src={`${site.url}/email/wordmark.png`}
                width="116"
                height="24"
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
