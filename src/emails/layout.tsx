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

// Brand tokens from src/app/styles/tokens.css. Email clients can't read CSS variables, so the
// values are repeated here. Keep the two in step.
const colors = {
  sky: "#3654ea",
  night: "#0d1647",
  paper: "#f1f2f6",
  white: "#ffffff",
  sun: "#ffd35c",
  dim: "#4b5274",
  "on-blue": "#dde3ff",
  "night-dim": "#a9b1d6",
  line: "#dfe2ec",
};

// Body text uses each device's own sans.
const sans = [
  "-apple-system",
  "BlinkMacSystemFont",
  "Segoe UI",
  "Helvetica Neue",
  "Arial",
  "sans-serif",
];
// Headlines: Mona Sans Expanded, served from hej.studio (Apple Mail, iOS and Outlook for
// Mac load it); the device's sans where web fonts are stripped (Gmail).
const display = ["Mona Sans Expanded", ...sans];

const config = {
  presets: [pixelBasedPreset],
  theme: { extend: { colors, fontFamily: { sans, display } } },
};

// Google's subsets: basic Latin, and Latin Extended (Czech and other accented letters).
const LATIN =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
const LATIN_EXT =
  "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF";

/**
 * The site's headline font (Mona Sans at its widest), served from our own domain so
 * opening an email never contacts Google. One file per subset.
 */
function DisplayFont() {
  const face = (file: string, range: string) =>
    `@font-face{font-family:"Mona Sans Expanded";font-style:normal;font-weight:500;font-display:swap;src:url(${site.url}/email/fonts/${file}) format("woff2");unicode-range:${range};}`;
  const css = [
    face("mona-sans-expanded-500-latin-ext.woff2", LATIN_EXT),
    face("mona-sans-expanded-500-latin.woff2", LATIN),
  ].join("");
  return <style>{css}</style>;
}

/** A section title like the site's: lowercase words in brackets over a hairline. */
export function Label({ children }: { children: string }) {
  return (
    <Text className="m-0 border-0 border-b border-solid border-night pb-[10px] font-display text-[16px] leading-[20px] font-medium text-night">
      ({children.toLowerCase()})
    </Text>
  );
}

/** One row of a summary card: a small label above its value, hairlines between rows. */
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
      <Text className="m-0 text-[13px] leading-[18px] text-dim">{label}</Text>
      <Text className="m-0 mt-[4px] text-[15px] leading-[22px] whitespace-pre-wrap text-night">
        {children}
      </Text>
    </Section>
  );
}

/** A white card, like the cards on the site. */
export function Card({ children }: { children: ReactNode }) {
  return (
    <Section className="mt-[16px] rounded-[20px] bg-white px-[24px] py-[4px]">
      {children}
    </Section>
  );
}

/** The night-blue closing card, like the footer at the end of each page. */
export function NightCard({ children }: { children: ReactNode }) {
  return (
    <Section className="mt-[32px] rounded-[24px] bg-night px-[28px] py-[30px] text-white">
      {children}
    </Section>
  );
}

/** The site's button: a night-blue pill with the arrow in a sun circle. */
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
      className="box-border rounded-full bg-night py-[8px] pr-[8px] pl-[24px] text-[15px] leading-[32px] font-medium text-white no-underline"
    >
      {children}
      &nbsp;&nbsp;
      <span className="inline-block h-[32px] w-[32px] rounded-full bg-sun text-center text-[16px] leading-[32px] text-night">
        →
      </span>
    </Button>
  );
}

/**
 * The frame shared by every email, like a page of the site: it opens in the blue sky with
 * the wordmark and the headline over Ostrava's skyline, the content sits on paper, and
 * small print closes it.
 */
export function EmailLayout({
  locale,
  preview,
  label,
  title,
  soft,
  children,
  footer,
}: {
  locale: Locale;
  preview: string;
  /** A small line above the headline, e.g. "New enquiry". */
  label?: string;
  title: ReactNode;
  /** A second half of the headline in the lighter blue. */
  soft?: ReactNode;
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
        <Body className="m-0 bg-paper px-[12px] py-[32px] font-sans text-night">
          <Preview>{preview}</Preview>
          <Container className="mx-auto max-w-[600px]">
            <Section className="rounded-[28px] bg-sky">
              <Section className="px-[32px] pt-[32px]">
                <Link href={site.url} className="inline-block">
                  {/* A PNG at 3× (public/email): many clients don't show SVG. */}
                  <Img
                    src={`${site.url}/email/wordmark-white.png`}
                    width="122"
                    height="24"
                    alt="hej.studio"
                    className="block border-0 text-[18px] font-bold text-white"
                  />
                </Link>
                {label && (
                  <Text className="m-0 mt-[36px] text-[15px] leading-[20px] text-on-blue">
                    {label}
                  </Text>
                )}
                <Heading
                  as="h1"
                  className={`m-0 font-display text-[34px] leading-[40px] font-medium text-white ${label ? "mt-[8px]" : "mt-[36px]"}`}
                >
                  {title}
                  {soft && (
                    <>
                      {" "}
                      <span className="text-on-blue">{soft}</span>
                    </>
                  )}
                </Heading>
              </Section>
              {/* The illustrated skyline; its sky is the same blue as the band. */}
              <Img
                src={`${site.url}/email/city.jpg`}
                width="600"
                height="160"
                alt=""
                className="mt-[8px] block w-full rounded-b-[28px] border-0"
              />
            </Section>
            <Section className="mt-[32px] px-[4px]">{children}</Section>
            <Section className="mt-[40px] px-[4px] text-[12px] leading-[18px] text-dim">
              {footer}
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
