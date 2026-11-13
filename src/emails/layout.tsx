import type { ReactNode } from "react";
import {
  Body,
  Container,
  Head,
  Hr,
  Html,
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
  line: "#e6d7c4",
  ink: "#0d1430",
  "ink-muted": "#565b70",
  cobalt: "#2a47e8",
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

/** One row of a summary: a label above its value, separated by a hairline, like the site's forms. */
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
    <Section className="border-0 border-t border-solid border-line py-[14px]">
      <Label locale={locale}>{label}</Label>
      <Text className="m-0 mt-[4px] text-[15px] leading-[22px] whitespace-pre-wrap text-ink">
        {children}
      </Text>
    </Section>
  );
}

/**
 * The frame shared by every email: cream page, the hej.studio wordmark, content, then a
 * hairline and small print. No cards or shadows, the same as the site.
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
            <Link
              href={site.url}
              className="text-[22px] leading-[28px] font-semibold tracking-[-0.02em] text-cobalt no-underline"
            >
              hej.studio
            </Link>
            <Section className="mt-[40px]">{children}</Section>
            <Hr className="mt-[40px] mb-[20px] border-0 border-t border-solid border-line" />
            <Section className="text-[12px] leading-[18px] text-ink-muted">
              {footer}
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
