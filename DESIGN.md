# Hej Studio — Design system

Minimal and editorial. The site uses a warm cream page, deep ink text, and cobalt used carefully: for actions, plus one full-bleed blue moment per page. Structure comes from typography and whitespace. Content is grouped by space, and where it needs a container, by soft `surface` panels (no borders); there are no divider rules between sections or rows, and no shadows or gradients.

References (from Mobbin): Büro (numbered rows, forms laid out as rows), Locomotive (a full-bleed brand-blue contact page), Fiasco and Instrument (calm work grids with captions and tags), Analogue (compact nav), Koto (service rows with a short description).

All tokens live in `src/app/globals.css` (`@theme`). Pages use token names and never raw hex values.

## Color

| Token             | Value     | Role                                                                                                                                               |
| ----------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cream`           | `#fff4e6` | Page background. Text color on cobalt                                                                                                              |
| `surface`         | `#fbeedd` | Soft panels (product rows, reviews, results, principles), image placeholders, subtle fills. Close to cream on purpose: it groups without boxing in |
| `surface-strong`  | `#f6e8d5` | Hover on `surface` panels that are links                                                                                                           |
| `line`            | `#e6d7c4` | Borders of popups, chips and inputs on cream. Not for dividing sections or rows                                                                    |
| `ink`             | `#0d1430` | Headings and body text (16.7:1 on cream)                                                                                                           |
| `ink-muted`       | `#565b70` | Secondary text and captions (6.2:1 on cream)                                                                                                       |
| `cobalt`          | `#2a47e8` | Primary buttons, links, focus ring, the full-bleed brand section (6.1:1 with cream)                                                                |
| `cobalt-hover`    | `#1f38c4` | Hover and pressed state for cobalt                                                                                                                 |
| `cobalt-line`     | `#4b63ee` | Dividers and input borders on a cobalt background                                                                                                  |
| `cobalt-muted`    | `#d6dcfc` | Secondary text on cobalt (4.9:1)                                                                                                                   |
| `error`           | `#b42318` | Field errors on cream                                                                                                                              |
| `error-on-cobalt` | `#ffd4c7` | Field errors on cobalt                                                                                                                             |
| `success`         | `#1d7044` | The "Live" status badge                                                                                                                            |

Rules: there's no pure white or pure black anywhere. Cobalt is the only accent color. Use at most one full-bleed cobalt section per page: the home page CTA or the whole Contact page.

## Typography

- **Geist Sans**: display, headings and body
- **Geist Mono**: small uppercase labels, index numbers ("01"), meta rows and tags

| Token          | Size / line height                                  | Use                        |
| -------------- | --------------------------------------------------- | -------------------------- |
| `text-display` | clamp(3rem, 7.5vw, 7rem) / 0.95, tracking -0.045em  | Hero statement only        |
| `text-h1`      | clamp(2.5rem, 5vw, 4.5rem) / 1.0, tracking -0.035em | Page titles                |
| `text-h2`      | clamp(2rem, 3.5vw, 3rem) / 1.05, tracking -0.03em   | Section titles             |
| `text-h3`      | 1.5rem / 1.2, tracking -0.015em                     | Row titles, card titles    |
| `text-lead`    | 1.25rem / 1.5                                       | Intro paragraphs           |
| `text-base`    | 1rem / 1.6                                          | Body                       |
| `text-sm`      | 0.875rem / 1.5                                      | Captions, buttons          |
| `text-label`   | 0.75rem / 1.4, mono, uppercase, tracking 0.06em     | Section labels, tags, meta |

Weights are 400 for body and 500 for headings, buttons and labels. Nothing bolder. Body text is capped at 65ch.

## Spacing and layout

- 4px base scale (Tailwind default). Common steps: 2, 3, 4, 6, 8, 12, 16, 24, 32.
- Content container: `max-w-[1360px]`, with 20px gutters on mobile and 40px on desktop (`px-5 md:px-10`).
- Vertical rhythm between sections: `py-24 md:py-36`.
- 12-column grid on desktop.
- **One section header everywhere** (`Section` in `ui/section.tsx`): label and title on the left, an optional "see all" link on the right. No supporting paragraph: the title carries the section. No rule above it: sections are set apart by their padding. Content starts on the same left edge below it. Don't indent or offset content on its own.
- **Arrows and icons** come from the icon library (`ui/icons.tsx`), never typed as text glyphs (→, ↗).
- Home page order: hero → featured project → statement → client logos → selected work → services → how we work → products → reviews → CTA band.
- **Footer**: motto with the two email addresses, then Studio / Services / Elsewhere link columns, the big wordmark, and one bottom row: © on the left; Privacy, Terms and the language menu on the right. The legally required business details sit in small print below it.
- **Client logos** (`src/content/clients.ts`): one row with its "Trusted by" label beside it (above it on phones), no rule. Logos are single-colour SVGs in `/public/clients` with a tight viewBox, made of outlined `<path>`s only. They are inlined as React elements in `currentColor` at one height (wordmarks 28px, symbols 24px with the name beside them), muted ink until hovered, so CSS controls every path and no brand shouts. Only with the client's permission. The sample logos are real brands that aren't clients, so they render in development and on staging only, never in a production build.
- **Reviews** (`src/content/testimonials.ts`): three quotes on soft `surface` cards, attribution at the bottom. Quotes stay in the language they were written in (`lang`), with that language's quotation marks, and are never translated or edited.

## Shape and depth

- Radius: `rounded-sm` 4px for tags and inputs, `rounded-md` 6px for buttons and images, `rounded-full` for status dots only.
- No shadows. Depth comes from the shift between `surface` and `cream` (cards for reviews, results and principles; product rows as panels that deepen to `surface-strong` on hover). Popups (menus, toasts) are the one exception: 1px `line` border plus `shadow-pop`. Toasts lead with a round icon picked by `type`: a cobalt check for `success`, a red warning for `error`, a cobalt info mark on `surface-strong` otherwise.

## Components (built on Base UI, in `src/components/ui`)

- **Button**: `primary` is cobalt with cream text, `secondary` is a 1px ink border with ink text, `quiet` is text with an underline on hover. On cobalt surfaces (CTA card, Contact page, mobile menu) never use a cream-filled button: the main action is `secondary` (a cream outline that fills on hover) and the rest are `quiet` cream text links. Height is 44px for md and 36px for sm. Focus is a 2px cobalt ring with a 2px offset (a cream ring on cobalt). Disabled is 40% opacity with `cursor-not-allowed`.
- **Link**: ink, with an underline that grows from the left on hover (motion-safe only).
- **Input/Textarea**: a borderless field with a bottom `line` rule. The label sits above it in `text-label`. On focus the rule turns cobalt; on error it turns `error` and the message appears below.
- **Chip** (Checkbox / Toggle): a 1px border pill-rectangle (`rounded-sm`). When selected it fills cobalt (or cream on cobalt).
- **Lists**: services are an open two-by-two grid with large cobalt numbers, like the process steps; process steps are columns carried by large cobalt numbers; products are padded `surface` panels that deepen to `surface-strong` on hover. The FAQ accordion keeps its rules, because they mark what expands. No other divider rules.
- **Work card**: a `surface` image block (4:3 or 16:10), then the title (h3), a one-line description in muted text and mono tags.
- **Nav**: a sticky header on a cream background that blurs when it overlaps content. Logo on the left, links in the center or right, and a primary "Start a project" button at the default size. On mobile, a full-screen Dialog with large links.

## Logo

- Files live in `public/brand/` and are referenced only through `src/content/brand.ts`, which picks each file by its fill colour.
- **Wordmark** (`hej.studio`): the header uses the cobalt one at 104–116px wide. The cream one goes in the mobile menu and the share image. The footer uses the cobalt wordmark at full container width.
- **Symbol**: cream on cobalt only (the CTA band and the share image). Never on top of photos.
- Favicons and `site.webmanifest` live in `public/`.

## Imagery and icons

- Icons: **Phosphor**, regular weight, `currentColor`, at 14, 16 or 20px. Import them only from `src/components/ui/icons.tsx`, which keeps the set small: arrows (→ internal, ↗ external, ← back), plus, close and menu. `ButtonLink` adds ↗ to external links by itself. No emoji, and no hand-drawn SVG icons.
- Project, product and team images: set `image` or `photo` in `src/content` to use a real file. Until then, `Placeholder` draws a composition chosen by `art` (browser, phone, document, split, portrait).
- Placeholder content carries `sample: true`, which shows a "Sample" tag and a build warning. Remove the flag once the content is real.

## Motion

Small and soft, so the site feels alive without getting in the way. Every effect is off under `prefers-reduced-motion`, and the classes live in `globals.css`.

- **Smooth scroll**: Lenis (`smooth-scroll.tsx`, `lerp: 0.1`) on top of native scroll. It pauses while the mobile menu is open.
- **Load-in**: `.intro` rises and fades (stagger set with `--i`, 70ms apart). The hero headline uses `.word > .word-inner` for a masked word-by-word rise.
- **Scroll-driven (CSS only)**: `.reveal` fades content up, `.zoom-settle` settles the hero image, `.grow-y` grows chart bars, `.rise-in-view` handles the footer wordmark, and `.header-settle` fades in the header rule after 96px of scroll.
- **Idle**: `.float` for phones and `.nudge` for arrows.
- **"hej!"** (`HejWord`): a cobalt chat bubble with cream text and a tail at its bottom-left, like a sent message. In the hero it springs in from the tail after the headline rises, shows typing dots for a beat, then "hej!" appears. In the footer it pops in as it scrolls into view. Hovering tilts it slightly. It sits outside the clipping word mask, and its vertical padding is cancelled by negative margins, so it never changes the line height. With reduced motion it shows as a static bubble.
- **Hover**: images inside any `.group` zoom to 1.03 over 700ms. Arrows slide 4px. Buttons press to 0.98. Text links draw their underline from the left.
- **Cursor label**: anything with `data-cursor="Label"` (project cards) shows a small cobalt pill that trails the pointer. Mouse and trackpad only.
- **Scroll storytelling**: `.clip-reveal` opens the featured image from a rounded inset. `.fill-word` fills the statement word by word: every word shares the paragraph's `--statement` timeline and gets its own slice of it. The statement has no label or rule: it starts at the page's left edge like the hero, its first sentence (the claim) in ink and on its own line from tablet up, the rest in muted ink. The process steps are plain columns numbered in large cobalt figures; a cobalt line draws above each one in turn on desktop (`--timeline`), and each one as it scrolls into view when stacked. There's no grey track under it. No dots, nodes or icons. The closing card pops up like a popup (`PopIn`): the first time it's a third on screen, it springs up once (rising 72px, scaling from 0.92 with a slight overshoot, fading in over 900ms), then its headline, text, buttons and info row follow 90ms apart. It's time-based, not scroll-linked, and plays only once. It stays visible without JavaScript or with reduced motion.
- **Page transitions** (`page-transition.tsx`): internal link clicks are caught before Next's `<Link>`. A cobalt curtain slides up (550ms) while the symbol's cream outline draws itself. Water then rises inside the symbol (two waves drifting at different speeds) and it glows brighter as it fills; when full it drains and fills again, looping until the next page is ready. The curtain slides away (650ms) once the page is ready and the first fill is done, and the new page's intro plays. It uses the Web Animations API, so it behaves the same in every browser. Back/forward, modified clicks, external links and reduced motion all skip it.
- **Easing**: `--ease-out-soft` = `cubic-bezier(0.2, 0.7, 0.2, 1)`. Durations: 150ms for hover, 280–450ms for transitions, 600–1000ms for reveals.

## Languages

English (default, unprefixed: `/work`), Czech (`/cs/work`), German (`/de/work`), Korean (`/ko/work`) and Japanese (`/ja/work`).

- **Copy lives in `src/i18n/dictionaries/`** (`en.ts` is the source; `cs.ts` and `de.ts` must match its shape or the build fails). `src/content/` only holds data that doesn't change between languages: slugs, clients, years, images, links, `sample` flags.
- **Server Components** call `getI18n()` for `{ locale, dict, href }`; **Client Components** use `useI18n()` for the locale and the shared `ui` strings, and get page copy as props.
- **Every internal link goes through `href()`** so it keeps the visitor's language.
- **Tone**: Czech uses the formal "vy"; German uses the informal "du"; Korean uses the friendly-polite 해요체 (legal pages: formal 합니다체 in Korean, "Sie" in German); Japanese uses です・ます throughout. The motto always ends with "hej!" so it sits in the chat bubble. Czech non-breaking spaces after one-letter words (v, k, s, z, o, u, a, i) are added automatically.
- **Japanese typography**: Noto Sans JP comes before Noto Sans KR on Japanese pages so kanji use Japanese glyph shapes. Japanese has no spaces, so word-by-word effects (hero, statement, OG image) split text into phrases with `splitWords()` (Intl.Segmenter, particles attached to the word before). Headings use `word-break: auto-phrase`; the hero size is capped so the longest phrase fits a phone.
- **Korean typography**: Hangul comes from self-hosted Noto Sans KR (fallback after Geist, loaded only where Hangul appears). Korean pages use `word-break: keep-all`, looser heading tracking, and sans instead of mono for labels.
- **Plurals** use `plural(locale, forms, count)` with `one / few / many / other` forms (Czech needs `few`).
- **Switching**: a globe menu in the header, inline links in the footer and mobile menu. Visitors are never redirected by browser language; a small card in their language suggests the other version once, and stays away after they choose or dismiss it.
- **Legal pages** (`/privacy`, `/terms`): text in `src/content/legal/{en,cs,de,ko,ja}.ts`, company details in `company` in `site.ts`. Bump `company.legalUpdated` with every change. If the site starts using cookies, analytics or new services, update the privacy policy first.
- **Emails** (`src/emails/`, React Email, sent with Resend from `src/lib/email.tsx`): the same cream page, the wordmark (a PNG in `public/email/`, since many clients don't show SVG), ink text, mono uppercase labels, the summary in a `surface` card and, in the confirmation, a closing cobalt card like the site's call to action. No dividers, as on the site. Brand colors are repeated in `src/emails/layout.tsx`, because email clients can't read CSS variables, so change them in both places. The studio's copy is always in English; the sender's confirmation uses their language (`email` in the dictionaries). Mail goes out from `mail.hej.studio`, so Google Workspace keeps the root domain; open and click tracking are off.
- **Cookie notice** (`cookie-notice.tsx`): the site sets no cookies, so the notice only informs ("Got it" + a link to `/privacy#cookies`) and asks for no consent. It waits until the language suggestion is gone, so the two cards never stack. Anything that needs consent (non-cookieless analytics, video or map embeds, pixels) turns it into a real consent banner with Accept and Reject of equal weight, and nothing may load before Accept.
- **SEO**: every page has a canonical URL and `hreflang` alternates, and the sitemap lists all three languages.

## Don'ts

- Don't write user-facing text in components; add it to the dictionaries.
  No gradients, glassmorphism, gradient text, three identical icon cards, centered-everything layouts or stock photography.
