# Hej Studio — Design system

Dark, sleek and alive, made to win long-term clients. A near-black navy page (`night`), light text, and an electric cobalt (#4f6bff) that glows. The site is built around one idea, **the signal**: taking a brand from zero views to known. Hej Studio sells itself as a long-term growth partner (brand, website and marketing as one team, six-month minimum, price after a call), with a free growth audit as the low-friction first step.

References (from Mobbin): Büro (numbered rows, forms laid out as rows), Locomotive (a full-bleed brand-blue contact page), Fiasco and Instrument (calm work grids with captions and tags), Analogue (compact nav), Koto (service rows with a short description). For the personality layer: Wild (pixel chips with stepped corners), Unfair (a cobalt block dissolving into pixels), Mistral (pixel accents kept small and rare); for the header: mymind and Analogue (a compact floating bar), FREITAG and Cloudstudio (pixel and mono-style nav labels).

All tokens live in `src/app/globals.css` (`@theme`). Pages use token names and never raw hex values.

## Color

| Token             | Value     | Role                                                                                                                        |
| ----------------- | --------- | --------------------------------------------------------------------------------------------------------------------------- |
| `paper`           | `#f4f5f7` | Page background, a cool grey from the same family as cobalt. Text color on cobalt                                           |
| `surface`         | `#e9ebf0` | Soft panels (results, principles), image placeholders, subtle fills. Close to paper on purpose: it groups without boxing in |
| `surface-strong`  | `#dfe2e9` | Hover on `surface` panels that are links                                                                                    |
| `line`            | `#d6dae3` | Borders of popups, chips and inputs on paper. Not for dividing sections or rows                                             |
| `ink`             | `#0d1430` | Headings and body text (16.6:1 on paper)                                                                                    |
| `ink-muted`       | `#565b70` | Secondary text and captions (6.2:1 on paper)                                                                                |
| `cobalt`          | `#2a47e8` | Primary buttons, links, focus ring, the full-bleed brand section (6.1:1 with paper)                                         |
| `cobalt-hover`    | `#1f38c4` | Hover and pressed state for cobalt                                                                                          |
| `cobalt-line`     | `#4b63ee` | Dividers and input borders on a cobalt background                                                                           |
| `cobalt-muted`    | `#d6dcfc` | Secondary text on cobalt (4.9:1)                                                                                            |
| `error`           | `#b42318` | Field errors on paper                                                                                                       |
| `error-on-cobalt` | `#ffd4c7` | Field errors on cobalt                                                                                                      |
| `success`         | `#1d7044` | The "Live" status badge                                                                                                     |

Rules: there's no pure white or pure black anywhere. Cobalt is the only accent color. Cobalt surfaces are the home hero and closing CTA card, and the whole Contact page; everything else sits on paper.

## Typography

- **Geist Sans**: display, headings and body
- **Geist Mono** (`font-mono`, `--font-geist-mono`, loaded with `next/font`): labels, numbers, chips and meta, always small and uppercase (`.label`).
- Big numbers (service and process steps) use Geist Mono at heading size in cobalt.

| Token          | Size / line height                                  | Use                        |
| -------------- | --------------------------------------------------- | -------------------------- |
| `text-display` | clamp(3rem, 7.5vw, 7rem) / 0.95, tracking -0.045em  | Hero statement only        |
| `text-h1`      | clamp(2.5rem, 5vw, 4.5rem) / 1.0, tracking -0.035em | Page titles                |
| `text-h2`      | clamp(2rem, 3.5vw, 3rem) / 1.05, tracking -0.03em   | Section titles             |
| `text-h3`      | 1.5rem / 1.2, tracking -0.015em                     | Row titles, card titles    |
| `text-lead`    | 1.25rem / 1.5                                       | Intro paragraphs           |
| `text-base`    | 1rem / 1.6                                          | Body                       |
| `text-sm`      | 0.875rem / 1.5                                      | Captions, buttons          |
| `text-label`   | 0.8125rem / 1.4, mono, uppercase, tracking 0.06em   | Section labels, tags, meta |

Weights are 400 for body and 500 for headings, buttons and labels. Nothing bolder. Body text is capped at 65ch.

## Personality

Two accents, both small. The page should still read as calm and editorial with them removed.

- **Glow** (`ui/glow.tsx`): the backdrop of the hero and the closing CTA card: a faint paper grid fading out towards the edges and soft light from the top that slowly breathes (held when motion is paused, still with reduced motion).

## Spacing and layout

- 4px base scale (Tailwind default). Common steps: 2, 3, 4, 6, 8, 12, 16, 24, 32.
- Content container: `max-w-[1360px]`, with 20px gutters on mobile and 40px on desktop (`px-5 md:px-10`).
- Vertical rhythm between sections: `py-24 md:py-36`.
- 12-column grid on desktop.
- **One section header everywhere** (`Section` in `ui/section.tsx`): label and title on the left, an optional "see all" link on the right. No supporting paragraph: the title carries the section. No rule above it: sections are set apart by their padding. Content starts on the same left edge below it. Don't indent or offset content on its own.
- **Arrows and icons** come from the icon library (`ui/icons.tsx`), never typed as text glyphs (→, ↗).
- Home page order: hero → featured project → statement → (client logos, only once a real client is in the list) → services → selected work → how we work → reviews → CTA band. Services come before work: what we do and what it takes matters more to a small business than a grid of projects, especially while most of it is samples.
- Positioning: a web design and marketing studio for small and local businesses and startups. Four services: web design & websites, e-commerce, marketing & ads, SEO & care. No own-products section.
- **Footer**: motto with the two email addresses, then Studio / Services / Elsewhere link columns, the big wordmark, and one bottom row: © on the left; Privacy, Terms and the language menu on the right. The status (`src/lib/status.ts`) reads the incident.io widget API of status.hej.studio on the server, cached for a minute (stale-while-revalidate), and shows the worst current state as a pixel square plus label linking to the status page: green (`success`) all systems operational, cobalt maintenance in progress, amber (`warning`) degraded performance or partial outage, red (`error`) major outage. Only the summary is used, never incident text. It sits in a `<Suspense>` boundary whose fallback (and the result when the page can't be read) is a plain "Status" link, so it never holds up a page or guesses. The legally required business details sit in small print below it.
- **Client logos** (`src/content/clients.ts`): one row with its "Trusted by" label beside it (above it on phones), no rule. Logos are single-colour SVGs in `/public/clients` with a tight viewBox, made of outlined `<path>`s only. They are inlined as React elements in `currentColor` at one height (wordmarks 28px, symbols 24px with the name beside them), muted ink until hovered, so CSS controls every path and no brand shouts. Only with the client's permission. The sample logos are real brands that aren't clients, so they render in development and on staging only, never in a production build.
- **Reviews** (`src/content/testimonials.ts`, `QuoteRotator`): one big quote at a time (`text-h2`, up to 28ch, no card) with the attribution under it, moving on by itself every 7 seconds. Under it a counter ("01 / 03") and one thin bar per quote: the current bar fills in cobalt (a CSS animation, paused with `animation-play-state`), and when it's full the next quote fades and rises in (500ms). A bar jumps to its quote. It holds while hovered or focused, while off screen and while motion is paused (`MotionToggle`); with reduced motion it doesn't play and the current bar shows full. All quotes are stacked in one grid cell, so the section keeps the longest one's height. Screen readers hear the change only when it isn't playing by itself. Quotes stay in the language they were written in (`lang`), with that language's quotation marks, and are never translated or edited.

## Shape and depth

- Shape: soft rounded corners. `corners` (10px), `corners-md` (16px) and `corners-lg` (24px) round and clip filled shapes and images; `frame` draws a 1px outline (`--frame-line`) with an optional fill (`--frame-fill`) and 12px corners for anything focusable (buttons, chips, toggles). The hero panel and the featured image keep rounded corners while they animate (`.hero-panel`, `.clip-reveal`).
- Shadows only on things that float: popups (toasts, the cookie and language notes, menus) use `shadow-pop`. Everything else gets depth from the shift between `surface` and `paper`.

## Components (built on Base UI, in `src/components/ui`)

- **Button** (`frame`): `primary` is a cobalt block with paper text, `secondary` an ink outline that fills with ink on hover, `quiet` is text with an underline on hover. On cobalt surfaces they invert (outline and quiet only; never paper-filled on cobalt).
- **Link**: ink, with an underline that grows from the left on hover (motion-safe only).
- **Input/Textarea**: a borderless field with a bottom `line` rule. The label sits above it in `text-label`. On focus the rule turns cobalt; on error it turns `error` and the message appears below.
- **Chip** (Checkbox / Toggle): a rounded outline (`frame`, `cobalt-line` on cobalt, `line` on paper). When selected it fills (paper on cobalt, ink on paper).
- **Lists**: services are rows you can act on (padded, rounded `surface` panels that deepen to `surface-strong` on hover): the cobalt mono number, title, description and items, then timeline and pricing model, and an arrow. Each row links to `/contact?service=N`, which pre-selects that service in the form (`SERVICE_OPTIONS` in `contact-form.tsx`); process steps are columns carried by large cobalt numbers. The FAQ accordion keeps its rules, because they mark what expands. No other divider rules.
- **Work card**: a `surface` image block (4:3 or 16:10), then the title (h3), a one-line description in muted text and mono tags.
- **Hero**: a full-screen cobalt panel (paper text, the `Glow` behind it) that runs up behind the floating header (`.hero-panel`). As the page scrolls (the first 60% of a screen) it shrinks to the page's content edge, where the header bar and everything below line up; it's square while it fills the screen, and its 6px pixel corners appear as soon as it starts to shrink. It's a scroll-driven CSS animation; without support or with reduced motion it's simply the card. Inside, with the CTA card's inner padding (24px, 56px from tablet): no label above it; the motto "We build [products] people keep open." in the middle of the screen (`meta.motto` with `#` for the word, `meta.mottoWords`), the typing word in paper pixel type, no shadow; and at the foot, under a cobalt rule, the lead with the buttons under it (paper outline `secondary` and `quiet`, as on any cobalt surface) and, from 1024px, the four services numbered 01–04, so the width of a desktop screen is used. Elsewhere (footer, share image, the screen-reader text) the motto uses its first word; the footer sets it in cobalt pixel type. The Statement section opens with a different line ("One team, start to finish.") so the page doesn't repeat the motto.
- **Nav**: a clean, full-width bar: paper with one `line` hairline underneath, sticky at the top, 64px tall (80px from md) plus the hairline. No shadow; the symbol on the left and the pixel-built "Start a project" button (small `primary`) on the right are the only pixel elements. Between them: the pages as plain Geist links at 15px, muted until hovered, when the text turns cobalt and a 2px cobalt underline grows in from the left (300ms, `ease-out-soft`) and shrinks back on leave; the current page keeps it, with its text in cobalt. Then the language menu (the code in Hej Pixel, label style like the footer's, and a caret; muted, cobalt on hover and while open). Below 1024px (where the full nav no longer fits in German, the longest language) the bar holds the symbol and a plain "Menu" button; the full-screen cobalt menu keeps its logo and close button in the same spot, over a `cobalt-line` hairline. The header takes `--header-h` (65px, 81px from md); a page whose first section is full-bleed colour pulls it up behind the header with `-mt-(--header-h)` and adds the same back as padding (the Contact page, the home hero), so no paper strip shows.
- **Language menu**: a plain list: a paper box with slightly rounded corners (6px, rows 4px) a `line` hairline and `shadow-pop`, fading and sliding in 4px over 150ms; one row per language name in Geist at 15px, muted, a highlighted row (hover or keyboard) turns its text cobalt, no background,, and the current language in cobalt with a check. The trigger shows the language code in the label style (Hej Pixel) in the header and the footer alike.

## Logo

- Files live in `public/brand/` and are referenced only through `src/content/brand.ts`, which picks each file by its fill colour.
- **Wordmark** (`hej.studio`): the smooth wordmark (`wordmark - asset.svg` cobalt, `wordmark - negative - asset.svg` paper) at full container width in the footer and on the share image; a 3× PNG in emails (`public/email/wordmark.png`). The pixelated files stay in `public/brand` but aren't used.
- **Symbol**: the smooth symbol (`symbol - asset.svg` cobalt, `symbol - negative - asset.svg` paper): cobalt as the header logo, paper on cobalt in the mobile menu, the page transition, the share image and the emails (a 3× PNG).
- Favicons and `site.webmanifest` live in `public/`.

## Imagery and icons

- Icons: **Lucide** line icons at stroke 1.75, wrapped in `src/components/ui/icons.tsx` (import only from there): arrows (→ internal, ↗ external, ← back), plus/minus, caret, check, close, menu, info, warning, play/pause.
- Project and team images: set `image` or `photo` in `src/content` to use a real file. Until then, `Placeholder` draws a composition chosen by `art` (browser, phone, document, split, portrait).
- Placeholder content carries `sample: true`, which shows a "Sample" tag and a build warning. Remove the flag once the content is real.

## Motion

Small and soft, so the site feels alive without getting in the way. Every effect is off under `prefers-reduced-motion`, and the classes live in `globals.css`.

- **Smooth scroll**: Lenis (`smooth-scroll.tsx`, `lerp: 0.1`) on top of native scroll. It pauses while the mobile menu is open.
- **Load-in**: `.intro` rises and fades (stagger set with `--i`, 70ms apart). The hero headline uses `.word > .word-inner` for a masked word-by-word rise.
- **Scroll-driven (CSS only)**: `.reveal` fades content up, `.grow-y` grows chart bars, `.rise-in-view` handles the footer wordmark, and `.hero-panel` shrinks the home hero to the page's width.
- **Idle**: `.float` for phones and `.nudge` for arrows.
- **Typing word** (`TypedWord`): the motto's word, in the headline's own type tinted `cobalt-muted`, types itself letter by letter, holds for 2.2s, erases and moves to the next, with a thin caret that fades in and out. Hover pauses it, a click skips to the next word; reduced motion shows whole words.
- **Hover**: images inside any `.group` zoom to 1.03 over 700ms. Arrows slide 4px. Everything clicked like a button (pills, chips, the language and menu buttons) presses to 0.97 over 200ms; icon-only controls (copy, the FAQ +) press just the icon to 0.85. Text links and big cards don't press. Text links draw their underline from the left.
- **Cursor label**: anything with `data-cursor="Label"` (project cards) shows a small cobalt chat bubble (mono type, rounded, square tail corner at the pointer). It springs out of that corner, floats behind the pointer, leans into the movement and bobs gently, then shrinks back on leave. Mouse and trackpad only; reduced motion gets a plain fade.
- **Scroll storytelling**: `.clip-reveal` opens the featured image from an inset, keeping its rounded corners the whole way (it shares the hero panel's shape). `.fill-word` fills the statement word by word: every word shares the paragraph's `--statement` timeline and gets its own slice of it. The statement has no label or rule: it starts at the page's left edge like the hero, its first sentence (the claim) in ink and on its own line from tablet up, the rest in muted ink. The process steps are plain columns numbered in large cobalt figures; a cobalt line draws above each one in turn on desktop (`--timeline`), and each one as it scrolls into view when stacked. There's no grey track under it. No dots, nodes or icons. The closing card pops up like a popup (`PopIn`): the first time it's a third on screen, it springs up once (rising 72px, scaling from 0.92 with a slight overshoot, fading in over 900ms), then its headline, text, buttons and info row follow 90ms apart. It's time-based, not scroll-linked, and plays only once. It stays visible without JavaScript or with reduced motion.
- **Page transitions** (`page-transition.tsx`): internal link clicks are caught before Next's `<Link>`; a cobalt panel glides up over the page with the paper symbol breathing on it, the new page loads underneath, and the panel glides away as its intro plays.
- **Easing**: `--ease-out-soft` = `cubic-bezier(0.2, 0.7, 0.2, 1)`. Durations: 150ms for hover, 280–450ms for transitions, 600–1000ms for reveals.

## Languages

English (default, unprefixed: `/work`), Czech (`/cs/work`), German (`/de/work`), Swedish (`/sv/work`) and Dutch (`/nl/work`).

- **Copy lives in `src/i18n/dictionaries/`** (`en.ts` is the source; `cs.ts` and `de.ts` must match its shape or the build fails). `src/content/` only holds data that doesn't change between languages: slugs, clients, years, images, links, `sample` flags.
- **Server Components** call `getI18n()` for `{ locale, dict, href }`; **Client Components** use `useI18n()` for the locale and the shared `ui` strings, and get page copy as props.
- **Every internal link goes through `href()`** so it keeps the visitor's language.
- **Tone**: Czech uses the formal "vy"; German uses the informal "du"; Legal pages use "Sie" in German; Swedish uses "du" and Dutch the informal "je" throughout, legal pages included, as is normal in both. Swedish writes `38 %` and `4,8`; Dutch writes `€ 10.000` and `4,8`. The motto keeps `#` where the typing word goes. Czech non-breaking spaces after one-letter words (v, k, s, z, o, u, a, i) are added automatically.
- **Plurals** use `plural(locale, forms, count)` with `one / few / many / other` forms (Czech needs `few`).
- **Switching**: a globe menu in the header, inline links in the footer and mobile menu. Visitors are never redirected by browser language; a small card in their language suggests the other version once, and stays away after they choose or dismiss it.
- **Legal pages** (`/privacy`, `/terms`): text in `src/content/legal/{en,cs,de,sv,nl}.ts`, company details in `company` in `site.ts`. Bump `company.legalUpdated` with every change. If the site starts using cookies, analytics or new services, update the privacy policy first.
- **Emails** (`src/emails/`, React Email, sent with Resend from `src/lib/email.tsx`): the same paper page, the smooth wordmark (a PNG in `public/email/`, since many clients don't show SVG), ink text, mono uppercase labels, which `pnpm font:build` writes; clients without web fonts, like Gmail, show a system monospace), the summary in a `surface` card and, in the confirmation, a closing cobalt card like the site's call to action with the paper pixel symbol on top (a PNG). Cards and the notification's reply button have the site's pixel corners, built from stacked inset strips (`PixelBox`), since email can't clip; Outlook on Windows shows square corners. No dividers, as on the site. Brand colors are repeated in `src/emails/layout.tsx`, because email clients can't read CSS variables, so change them in both places. The studio's copy is always in English; the sender's confirmation uses their language (`email` in the dictionaries). Mail goes out from `mail.hej.studio`, so Google Workspace keeps the root domain; open and click tracking are off.
- **Cookie notice** (`cookie-notice.tsx`): the site sets no cookies, so the notice only informs ("Got it" + a link to `/privacy#cookies`) and asks for no consent. It waits until the language suggestion is gone, so the two cards never stack. Anything that needs consent (non-cookieless analytics, video or map embeds, pixels) turns it into a real consent banner with Accept and Reject of equal weight, and nothing may load before Accept.
- **SEO**: every page has a canonical URL and `hreflang` alternates, and the sitemap lists all three languages.

## Keyboard and pointer

- Every control shows the cobalt `:focus-visible` ring; sections that only take focus so the next Tab starts there (`tabindex="-1"`) don't.
- The skip link, `#section` links and page changes move focus with the scroll (`page-transition.tsx`), so the next Tab continues where the eye is.
- Keyboard focus is scrolled into view clear of the floating header, and correctly while `<main>` is stuck under the closing block (`stacked-page.tsx`).
- Language menu: ↓/↑ open it and move through the rows, Home/End jump, Escape closes it and returns to the button, tabbing out closes it. The mobile menu makes the page behind it `inert` and returns focus to its button on Escape.
- Small text links (header logo, footer) get taller hit areas through padding with a matching negative margin, so the layout doesn't move.

## Don'ts

- Don't write user-facing text in components; add it to the dictionaries.
  No gradients, glassmorphism, gradient text, three identical icon cards, centered-everything layouts or stock photography.
