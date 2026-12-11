# Hej Studio: design system

A light, precise studio site that feels made by people, not generated. Serif headlines, hairline borders, small product-style panels, one dark scroll story and one dark closing block. The references are Resend, Eden and Plasma: compare a new section with them before shipping it.

Hej Studio is a small studio in Ostrava building websites, e-shops and marketing for startups and small businesses, and staying on after launch. The site sells a long-term partnership; the free growth audit is the low-friction first step.

Everything below lives in `src/app/globals.css`: tokens in `@theme` and `:root`, components as plain classes grouped by section. Pages use tokens, never raw colours.

## Colour: 60 / 30 / 10

| Token                 | Value                    | Role                                                                    |
| --------------------- | ------------------------ | ----------------------------------------------------------------------- |
| `paper`               | `#f4f6fa`                | The page: a cool off-white with a blue undertone (the 60)               |
| `card`                | `#fbfcfe`                | Cards, the form, the legal document, panels                             |
| `ink`                 | `#12131a`                | Text and the main button (part of the 30)                               |
| `night`               | `#0b0d17`                | The journey section, the closing call and the footer (part of the 30)   |
| `on-night`            | `#f2f3f8`                | Text on night                                                           |
| `dim`                 | `#6b6d78`                | Secondary text                                                          |
| `soft`                | `#9a9ca8`                | Tertiary text, placeholders                                             |
| `cobalt`              | `#2747e8`                | The 10: the button circle, the hero's rotating word, focus, small marks |
| `cobalt-soft`         | `#8ea0ff`                | Cobalt on night                                                         |
| `line`                | `rgb(18 19 26 / 0.09)`   | Every divider and card border                                           |
| `line-strong`         | `rgb(18 19 26 / 0.16)`   | Things you click or type into: outline buttons, inputs                  |
| `line-night(-strong)` | `rgb(242 243 248 / 0.1)` | The same two lines on night (0.22 for the strong one)                   |
| `error`               | `#c2410c`                | Field errors                                                            |

Rules:

- No pure white or pure black anywhere. Translucent whites are `rgb(251 252 254 / a)`.
- Cobalt stays small. Don't add cobalt surfaces to raise its share: the closing call stays night.
- On a cobalt surface (none at the moment), buttons are outline or quiet, never light-filled.
- Hover greys are cool, never beige.

## Typography

- **Instrument Serif** (`.disp`, `--display`), 400 only: every headline, from the hero to card titles. Normal letter spacing, line height 1.02, `text-wrap: balance`. Headlines are plain: no italic second half, no label or eyebrow above them.
- **Inter** (`--font-sans`): body, buttons and UI. Body 16px / 1.55, `text-wrap: pretty`; UI text 14–15px; weights 400 and 500, 600 only for small numbers.
- **Mono** (system `ui-monospace`): only tiny uppercase labels, such as the footer's column titles, the FAQ label and language codes.
- The one italic on the site is the hero's rotating word, in cobalt.

| Use                | Class     | Size                               |
| ------------------ | --------- | ---------------------------------- |
| Home hero          | `hb-h1`   | `clamp(3rem, 8.4vw, 9.4rem)`, 16ch |
| Subpage title      | `s-h1`    | `clamp(3rem, 8vw, 7.6rem)`, 15ch   |
| Contact title      | `c-h1`    | `clamp(3.6rem, 8vw, 7.6rem)`       |
| Closing call       | `n-cta-h` | `clamp(3rem, 7vw, 6.4rem)`, 14ch   |
| Section title      | `n-h2`    | `clamp(2.6rem, 5.4vw, 4.8rem)`     |
| Lede under a title | `n-sub`   | 1.1rem, 52ch, `dim`                |

Czech is the main language. Its one-letter prepositions and conjunctions are kept with the next word by non-breaking spaces (`withCzechSpacing` in `src/i18n/dictionaries`), so "v Ostravě" never splits across lines.

## Layout and spacing

- Content width 1200px (`.wrap`), gutters 16px on phones and 32px from 768px, plus the safe areas.
- One vertical rhythm on every page: `--sec` (`clamp(96px, 10vw, 144px)`) between sections, `--sec-s` for tighter ones.
- One section header pattern (`.n-sec`): a serif title and an optional lede, centred, up to 760px wide, 56px above the content.
- Breakpoints in use: 600px (phones), 768px, 860px (the header switches to the menu button), 900–1000px (two-column layouts).
- Nothing may widen the page: `html` and `body` both clip horizontally, so glows can reach past an edge.

## Shape

- **Squircles**: corners are Apple-style continuous curves where the browser supports `corner-shape: squircle`. Fixed radii are written `calc(Npx * var(--rk))`; `--rk` is 1.6 with squircles (they look tighter at the same radius) and 1 without. Layers that sit exactly on a parent use `corner-shape: inherit`.
- Pills (999px) and circles (50%) stay round.
- Common radii: cards 24px, panels and inputs 14–20px, small chips 8–10px, the sheets that slide over a section (the paper over the journey, the closing block) 40px.

## Surfaces

- **Cards** (`.n-card`): `card` fill, one `line` hairline, no shadow at rest. Only cards that are links react to hover. Feature cards carry a product-style panel on top (`.n-vis`): example UI such as Lighthouse scores, a checkout, a campaign table or a search result, on a soft glow with a halo of fine dots. Panels are illustrations, not screenshots.
- **Promises** (`Promises`, `.promises`): short commitments as quiet cards in a row of three: a cobalt line icon on a faint cobalt tile (44px, `rgb(39 71 232 / 0.07)`), a serif title and one sentence. Every item gets an icon, and icons stay cobalt (no per-item colours). In a case study's narrow column they become full-width rows with the icon beside the text.
- **Screenshots** sit in a quiet browser frame (`Shot`, `.win`) with the domain in its address bar, on a soft cobalt glow (`.halo`).
- **Glass** is for the functional layer only: the header, its language menu and the floating notes. Never on content, never glass on glass. Light and dark layers cross-fade on `::before` / `::after`; the bar uses `--glass-blur`, menus and notes the denser `--glass-dense-blur`, so text behind them turns to colour, not letters. With "reduce transparency" every glass surface is solid.
- **Night**: the journey and the closing block. The header and notes turn dark over anything marked `data-dark`.

## Components

- **Header** (`header.tsx`): a floating glass pill, 1120px wide at most. The wordmark, the page links (one pill glides between them and rests on the current page, `Glide`), the language menu and the main button. Below 860px: the wordmark and a Menu button that opens a full-screen night menu.
- **Buttons** (`Go`, `.go`): the one main action in a place is an ink pill with a cobalt circle; on hover the circle grows into the whole pill and the arrow turns. The secondary action is `.ghost`: same height, a `line-strong` outline. On night the main button is light. Everything you press sinks to 0.97.
- **Wordmark** (`Wordmark`): the hej.studio SVG inlined with `currentColor`, so one mark works on paper and night. Emails use PNGs from `public/email/`.
- **Icons**: Lucide at a 1.75 stroke, always through `src/components/ui/icons.tsx`.
- **Notes** (`Note`): the cookie notice and the language suggestion, small cards in the header's glass at the bottom of the screen. The site sets no cookies, so the cookie notice only informs. If analytics or embeds ever need consent, it must become a real banner with Accept and Reject of equal weight, and nothing may load before Accept.
- **Forms** (Contact): floating-label fields with an icon, service choices as chips, a hidden spam-trap field. The FAQ is native `<details>` with an animated height.

## Pages

- **Home**: the hero (the headline with its rotating word over soft moving light, the tools we use along the foot); the journey (a pinned night section where each dot is a visitor: the count climbs from 0 as you scroll, enters as an inset card and widens to full bleed); what we do (four cards with panels); the featured project; three promises; then the closing block.
- **Work**: projects newest first in a two-column grid that ends with a "could be next" card. Case studies: cover, facts, then label, headline, text and list per section, extra screenshots and the outcome.
- **About**: the founder card, the four steps of a partnership along a line, three beliefs and the statement about the name.
- **Contact**: the form, the sales email with a copy button, and the FAQ. Contact is the call to action, so it has no closing call.
- **Legal**: the privacy policy and terms on a card with an "On this page" index.
- **Closing block** (`Footer`): every page ends in one night block, the closing call ("Jsme připraveni, až budete vy.") and the footer with the business details a Czech trader must show. The page holds still at its end while the block slides up over it (`StackedPage`).

## Motion

Calm, quick and never in the way. `--ease-reveal` (`cubic-bezier(0.22, 1, 0.36, 1)`) is the soft landing used everywhere.

- **Headlines** reveal word by word (`Words`, `.rv.words`): each word comes out of a blur (0.14em) and a small drop (0.24em). Where the browser supports scroll-driven animations (Chrome, Edge, Safari 26) this follows the scroll both ways, from when the headline's top passes 4vh above the bottom of the screen until it's 30–44vh up. Elsewhere it plays once, 80ms between words. Page titles play it on load (`.intro.words`).
- **Blocks** (`.rv`): fade and rise 28px, tied to the scroll the same way. No blur on blocks, since redrawing a blur on big cards every frame is too costly.
- A container holding reveals clips with `overflow: clip`, never `hidden`: `hidden` makes it a scroll container and the reveals inside would never finish.
- **Page changes** (`PageTransition`): the page fades out and lifts 8px, the new one fades in and rises. The header stays.
- **Smooth wheel scrolling** with Lenis.
- **Reduced motion**: everything shows at once, nothing moves.
- **Performance**: measure scroll frame times (4× CPU throttle) before and after any motion change. Never animate under a `backdrop-filter`. Opacity animations on glass use `fill: backwards`, not `both`, or the glass stops blurring. Decorative motion pauses off screen (`data-pause`).

## Voice

Plain, warm and specific: short sentences, real numbers, no buzzwords, no lists of promises thrown at the reader. Czech first; English is a full translation, not a summary.

## Emails

React Email templates in `src/emails/`, sent with Resend from `src/lib/email.tsx`: paper page, the wordmark as a PNG, Instrument Serif headlines (Georgia where web fonts are stripped), cards with a hairline and a night closing card. Email clients can't read CSS variables, so the colours are repeated in `src/emails/layout.tsx`: change them in both places. The studio's copy is always in English; the sender's confirmation is in the language they used.
