# Hej Studio — Design system

Minimal and editorial, with a wink. The site uses a cool grey paper page, deep ink text, and cobalt used carefully: for actions, plus one full-bleed blue moment per page. Personality comes from pixels: our own pixel typeface, and pixel-built shapes, icons and logo moments. Two typefaces only: Geist and Hej Pixel. Structure comes from typography and whitespace. Content is grouped by space, and where it needs a container, by soft `surface` panels (no borders); there are no divider rules between sections or rows, and no shadows or gradients.

References (from Mobbin): Büro (numbered rows, forms laid out as rows), Locomotive (a full-bleed brand-blue contact page), Fiasco and Instrument (calm work grids with captions and tags), Analogue (compact nav), Koto (service rows with a short description). For the personality layer: Wild (pixel chips with stepped corners), Unfair (a cobalt block dissolving into pixels), Mistral (pixel accents kept small and rare); for the header: mymind and Analogue (a compact floating bar), FREITAG and Cloudstudio (pixel and mono-style nav labels).

All tokens live in `src/app/globals.css` (`@theme`). Pages use token names and never raw hex values.

## Color

| Token             | Value     | Role                                                                                                                                               |
| ----------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `paper`           | `#f4f5f7` | Page background, a cool grey from the same family as cobalt. Text color on cobalt                                                                  |
| `surface`         | `#e9ebf0` | Soft panels (product rows, reviews, results, principles), image placeholders, subtle fills. Close to paper on purpose: it groups without boxing in |
| `surface-strong`  | `#dfe2e9` | Hover on `surface` panels that are links                                                                                                           |
| `line`            | `#d6dae3` | Borders of popups, chips and inputs on paper. Not for dividing sections or rows                                                                    |
| `ink`             | `#0d1430` | Headings and body text (16.6:1 on paper)                                                                                                           |
| `ink-muted`       | `#565b70` | Secondary text and captions (6.2:1 on paper)                                                                                                       |
| `cobalt`          | `#2a47e8` | Primary buttons, links, focus ring, the full-bleed brand section (6.1:1 with paper)                                                                |
| `cobalt-hover`    | `#1f38c4` | Hover and pressed state for cobalt                                                                                                                 |
| `cobalt-line`     | `#4b63ee` | Dividers and input borders on a cobalt background                                                                                                  |
| `cobalt-muted`    | `#d6dcfc` | Secondary text on cobalt (4.9:1)                                                                                                                   |
| `error`           | `#b42318` | Field errors on paper                                                                                                                              |
| `error-on-cobalt` | `#ffd4c7` | Field errors on cobalt                                                                                                                             |
| `success`         | `#1d7044` | The "Live" status badge                                                                                                                            |

Rules: there's no pure white or pure black anywhere. Cobalt is the only accent color. Cobalt surfaces are the home hero and closing CTA card, and the whole Contact page; everything else sits on paper.

## Typography

- **Geist Sans**: display, headings and body
- **Hej Pixel** (`font-pixel`), our own pixel typeface, drawn on the same grids as the icons (5×7 capitals and digits, a 5-row x-height, accents for Czech, German, Swedish and Dutch). The glyphs live in `scripts/pixel-font/glyphs.mjs`; `pnpm font:build` writes `src/app/fonts/hej-pixel.otf`. Used for small uppercase labels (`.label`), big index and result numbers ("01", "+40%"), status badges, the cursor bubble and the 404 numeral.
- Sizing pixel type: one font pixel is 0.1em: keep pixel text at sizes where that lands on whole screen pixels (labels are 15px, so 1.5px pixels, with 0.1em tracking for one pixel between letters)

| Token          | Size / line height                                  | Use                        |
| -------------- | --------------------------------------------------- | -------------------------- |
| `text-display` | clamp(3rem, 7.5vw, 7rem) / 0.95, tracking -0.045em  | Hero statement only        |
| `text-h1`      | clamp(2.5rem, 5vw, 4.5rem) / 1.0, tracking -0.035em | Page titles                |
| `text-h2`      | clamp(2rem, 3.5vw, 3rem) / 1.05, tracking -0.03em   | Section titles             |
| `text-h3`      | 1.5rem / 1.2, tracking -0.015em                     | Row titles, card titles    |
| `text-lead`    | 1.25rem / 1.5                                       | Intro paragraphs           |
| `text-base`    | 1rem / 1.6                                          | Body                       |
| `text-sm`      | 0.875rem / 1.5                                      | Captions, buttons          |
| `text-label`   | 0.9375rem / 1.4, pixel, uppercase, tracking 0.1em   | Section labels, tags, meta |

Weights are 400 for body and 500 for headings, buttons and labels. Nothing bolder. Body text is capped at 65ch.

## Personality

Two accents, both small. The page should still read as calm and editorial with them removed.

- **Pixel**: Hej Pixel type (above); every box, button and chip is pixel-built (Shape, below); `PixelBackdrop` (`ui/pixel-backdrop.tsx`), a canvas of 14px paper pixels drifting over the whole of the hero and the CTA card: slow clouds in three faint opacity steps (6, 12 and 20%), dithered at their edges, redrawn about 8 times a second in hard steps, with a short, faint trail lighting up under the pointer (no bright pixels) (a still frame with reduced motion; paused off screen). A small pixel play/pause button (`MotionToggle`, 36px, a cobalt-line outline that fills paper on hover) sits 16px in from the bottom-right corner of the hero and of the CTA card (24px from tablet in the card), like a video player's controls; the hero's follows the panel's edge in as it shrinks (`right: calc(var(--cx) + 1rem)`), and it comes last in each, after the buttons, in tab order; both share one setting (`lib/motion-pause.ts`), so pausing either stops the pixels in both and holds the hero's typing word in full with a steady cursor. It's kept in memory only (it lasts while browsing and resets on a full reload), because the cookie note promises that only the language choice is stored. Hidden with reduced motion, where nothing moves; `PixelDissolve`, the cobalt edge that breaks into pixels where the Contact page meets the footer (one per page at most); pixel icons (below); and the page transition, a cobalt curtain built from pixel blocks around a pixel version of the symbol (Motion).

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

- Shape: no rounded corners. Everything is drawn as pixel art with a pixel-art rounded corner (the first row misses three pixels, the next two miss one), `--px` being one pixel: `pixel-frame` for anything focusable or outlined (buttons, chips, filters, product rows, popups): it draws a fill (`--pixel-fill`) and a one-pixel outline (`--pixel-line`) behind the content, 2px pixels by default (`--pixel-size`), and leaves the focus ring visible; `pixel-corners` / `-md` / `-lg` (2, 4, 6px pixels) clip static content to the shape (badges and tags, cards and images, the CTA card); `pixel-corners-tail` for the cursor bubble. Never use a clip-path on something focusable: it cuts off the focus ring. Text inputs stay a single bottom rule. Pixel frames inherit their colours, so a frame inside another frame sets `--pixel-fill`, `--pixel-line` and `--pixel-size` itself. Small chips (status, sample, project tags) share `tagClasses` (`ui/tag.ts`): a fixed 28px height with centred text, so they line up with each other and with a title beside them; rows that pair a title with chips use `items-center`, not `items-baseline`.
- No shadows. Depth comes from the shift between `surface` and `paper` (cards for reviews, results and principles; product rows as panels that deepen to `surface-strong` on hover). Popups (toasts, the cookie and language notes) are the one exception: a pixel frame with a `line` outline plus `pixel-shadow`, a soft-coloured hard 4px offset shadow that follows the pixel shape., and the header bar and its language menu use the same. Toasts lead with a round icon picked by `type`: a cobalt check for `success`, a red warning for `error`, a cobalt info mark on `surface-strong` otherwise.

## Components (built on Base UI, in `src/components/ui`)

- **Button**: pixel-built (`pixel-frame`): `primary` is a cobalt pixel block with paper text, `secondary` a pixel ink outline that fills with ink on hover, `quiet` is text with an underline on hover. On cobalt surfaces (CTA card, Contact page, mobile menu) never use a paper-filled button: the main action is `secondary` (a paper outline that fills on hover) and the rest are `quiet` paper text links. Height is 44px for md and 36px for sm. Focus is a 2px cobalt ring with a 2px offset (a paper ring on cobalt). Disabled is 40% opacity with `cursor-not-allowed`.
- **Link**: ink, with an underline that grows from the left on hover (motion-safe only).
- **Input/Textarea**: a borderless field with a bottom `line` rule. The label sits above it in `text-label`. On focus the rule turns cobalt; on error it turns `error` and the message appears below.
- **Chip** (Checkbox / Toggle): a pixel outline (`pixel-frame`, `cobalt-line` on cobalt, `line` on paper). When selected it fills (paper on cobalt, ink on paper).
- **Lists**: services are an open two-by-two grid with large cobalt numbers, like the process steps; process steps are columns carried by large cobalt numbers; products are padded `surface` panels that deepen to `surface-strong` on hover. The FAQ accordion keeps its rules, because they mark what expands. No other divider rules.
- **Work card**: a `surface` image block (4:3 or 16:10), then the title (h3), a one-line description in muted text and mono tags.
- **Hero**: a full-screen cobalt panel (paper text, `PixelBackdrop` across all of it) that runs up behind the floating header (`.hero-panel`). As the page scrolls (the first 60% of a screen) it shrinks to the page's content edge, where the header bar and everything below line up; it's square while it fills the screen, and its 6px pixel corners appear as soon as it starts to shrink. It's a scroll-driven CSS animation; without support or with reduced motion it's simply the card. Inside, with the CTA card's inner padding (24px, 56px from tablet): no label above it; the motto "We build [products] people keep open." in the middle of the screen (`meta.motto` with `#` for the word, `meta.mottoWords`), the typing word in paper pixel type casting a hard deep-cobalt shadow one font pixel down and right (`--color-cobalt-deep`), cursor included; and at the foot, under a cobalt rule, the lead with the buttons under it (paper outline `secondary` and `quiet`, as on any cobalt surface) and, from 1024px, the four services numbered 01–04, so the width of a desktop screen is used. Elsewhere (footer, share image, the screen-reader text) the motto uses its first word; the footer sets it in cobalt pixel type. The Statement section opens with a different line ("One team, start to finish.") so the page doesn't repeat the motto.
- **Nav**: one floating pixel bar (`pixel-frame` with paper fill, `line` outline and `pixel-shadow`, like the popups) inside the page container, sticky 12–16px from the top; the page scrolls past around it. The pixel symbol on the left (48px wide, 2px a pixel; the footer's big wordmark carries the name); on the right the pages as pixel-label keys (36px tall, `pixel-corners`): grey on hover, a solid cobalt key with paper text for the current page; then the language key and a small primary "Start a project" button, all the same 36px height. Below 1024px (where the full nav no longer fits in German, the longest language) the bar holds the symbol and a pixel "MENU" button; the full-screen cobalt menu keeps its logo and close button in the same spot. The header takes `--header-h` (68px, 80px from md); a page whose first section is full-bleed colour pulls it up behind the header with `-mt-(--header-h)` and adds the same back as padding (the Contact page, the home hero), so no paper strip shows.
- **Language menu**: a game menu in the popup style (paper, `line` outline, `pixel-shadow`): a pixel "LANGUAGE" title, then one row per language with its code in pixel type and its own name in Geist. A cobalt pixel pointer (`Pointer` icon) marks the highlighted row on a grey key; the current language is cobalt with a check. It appears in two hard opacity steps.

## Logo

- Files live in `public/brand/` and are referenced only through `src/content/brand.ts`, which picks each file by its fill colour.
- **Wordmark** (`hej.studio`): the pixel wordmark (`wordmark - pixelated` in `public/brand`), 50 × 9 pixels, so it's crisp at whole multiples of 50px wide: 100px in emails (a 3× PNG in `public/email/`) and 300px (paper) on the share image. The footer uses the cobalt wordmark at full container width. The smooth wordmark files stay in `public/brand` but aren't used on the site.
- **Symbol**: the pixel symbol (`symbol - pixelated`, 24 × 15 pixels; in that set the `asset` file is the paper one), cobalt at 48px (2px pixels) as the header logo, paper on cobalt in the mobile menu, the share image (192px, 8px pixels) and, redrawn in code, the page transition. Never on top of photos.
- Favicons and `site.webmanifest` live in `public/`.

## Imagery and icons

- Icons: **pixel glyphs** on a 7×7 grid (`pixelIcon` in `src/components/ui/icons.tsx`, `currentColor`, crisp edges): arrows (→ internal, ↗ external, ← back), plus, caret, check, close, menu, globe, info and warning. There is no icon library; draw new icons the same way. Render them at a whole multiple of their grid so every pixel lands on screen pixels: 14px or 21px for 7×7, 18px for the 9×9 globe. Import them only from `icons.tsx`. `ButtonLink` adds ↗ to external links by itself. No emoji.
- Project, product and team images: set `image` or `photo` in `src/content` to use a real file. Until then, `Placeholder` draws a composition chosen by `art` (browser, phone, document, split, portrait).
- Placeholder content carries `sample: true`, which shows a "Sample" tag and a build warning. Remove the flag once the content is real.

## Motion

Small and soft, so the site feels alive without getting in the way. Every effect is off under `prefers-reduced-motion`, and the classes live in `globals.css`.

- **Smooth scroll**: Lenis (`smooth-scroll.tsx`, `lerp: 0.1`) on top of native scroll. It pauses while the mobile menu is open.
- **Load-in**: `.intro` rises and fades (stagger set with `--i`, 70ms apart). The hero headline uses `.word > .word-inner` for a masked word-by-word rise.
- **Scroll-driven (CSS only)**: `.reveal` fades content up, `.grow-y` grows chart bars, `.rise-in-view` handles the footer wordmark, and `.hero-panel` shrinks the home hero to the page's width.
- **Idle**: `.float` for phones and `.nudge` for arrows.
- **Typing word** (`TypedWord`): the motto's word in paper Hej Pixel with a hard deep-cobalt pixel shadow (slightly thickened with a text stroke to sit beside bold Geist) types itself letter by letter, holds for 2.2s, erases and moves to the next, with a blinking pixel block cursor. Hover holds the current word (a word mid-typing still finishes); a click types the next one. Reduced motion: no typing, the whole word shows and a click swaps it. The server renders the first word in full, every word is stacked invisibly so the space fits the longest, and a line break follows the word, so that space always falls at a line end. Punctuation right after the word ("Produkte,") stays attached and appears once the word is fully typed. The cursor is two font pixels wide and x-height tall. Every language gets the full display size. Because the word never breaks, the headline shrinks only on narrow screens, just enough for the longest word (with punctuation, cursor and shadow) to fit the width on its own line: `min(var(--text-display), 100cqw / word width in em)`, measured against the hero's content box (`@container`). Hej Pixel letters are 0.6em wide; the cursor, its gap and the shadow add 0.45em. Longer sentences simply take an extra line (Dutch puts the word on its own line on desktop). It's `aria-hidden`; the heading carries a stable sr-only sentence.
- **Hover**: images inside any `.group` zoom to 1.03 over 700ms. Arrows slide 4px. Buttons press to 0.98. Text links draw their underline from the left.
- **Cursor label**: anything with `data-cursor="Label"` (project cards) shows a small cobalt pixel chat bubble (pixel type, stepped corners, square tail corner at the pointer). It springs out of that corner, floats behind the pointer, leans into the movement and bobs gently, then shrinks back on leave. Mouse and trackpad only; reduced motion gets a plain fade.
- **Scroll storytelling**: `.clip-reveal` opens the featured image from an inset, keeping its pixel corners the whole way (it shares the hero panel's pixel-corner shape). `.fill-word` fills the statement word by word: every word shares the paragraph's `--statement` timeline and gets its own slice of it. The statement has no label or rule: it starts at the page's left edge like the hero, its first sentence (the claim) in ink and on its own line from tablet up, the rest in muted ink. The process steps are plain columns numbered in large cobalt figures; a cobalt line draws above each one in turn on desktop (`--timeline`), and each one as it scrolls into view when stacked. There's no grey track under it. No dots, nodes or icons. The closing card pops up like a popup (`PopIn`): the first time it's a third on screen, it springs up once (rising 72px, scaling from 0.92 with a slight overshoot, fading in over 900ms), then its headline, text, buttons and info row follow 90ms apart. It's time-based, not scroll-linked, and plays only once. It stays visible without JavaScript or with reduced motion.
- **Page transitions** (`page-transition.tsx`): internal link clicks are caught before Next's `<Link>`. A cobalt curtain builds up out of square pixel blocks (about 22 to the long side of the screen), bottom rows first with some noise, each switching on in one hard step (550ms), while a pixel version of the symbol (24×15, `SYMBOL_PIXELS`) fades in as dim pixels. Its pixels then light up row by row from the bottom like water, with an uneven, wave-like surface, and it glows brighter as it fills; when full it drains from the top and fills again, looping until the next page is ready. Once the page is ready and the first fill is done, the symbol fades and the pixels clear the same way (650ms), and the new page's intro plays. It uses the Web Animations API, so it behaves the same in every browser. Back/forward, modified clicks, external links and reduced motion all skip it.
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
- **Emails** (`src/emails/`, React Email, sent with Resend from `src/lib/email.tsx`): the same paper page, the pixel wordmark (a PNG in `public/email/`, since many clients don't show SVG), ink text, Hej Pixel uppercase labels (the font loads from `public/email/hej-pixel.otf`, which `pnpm font:build` writes; clients without web fonts, like Gmail, show a system monospace), the summary in a `surface` card and, in the confirmation, a closing cobalt card like the site's call to action with the paper pixel symbol on top (a PNG). Cards and the notification's reply button have the site's pixel corners, built from stacked inset strips (`PixelBox`), since email can't clip; Outlook on Windows shows square corners. No dividers, as on the site. Brand colors are repeated in `src/emails/layout.tsx`, because email clients can't read CSS variables, so change them in both places. The studio's copy is always in English; the sender's confirmation uses their language (`email` in the dictionaries). Mail goes out from `mail.hej.studio`, so Google Workspace keeps the root domain; open and click tracking are off.
- **Cookie notice** (`cookie-notice.tsx`): the site sets no cookies, so the notice only informs ("Got it" + a link to `/privacy#cookies`) and asks for no consent. It waits until the language suggestion is gone, so the two cards never stack. Anything that needs consent (non-cookieless analytics, video or map embeds, pixels) turns it into a real consent banner with Accept and Reject of equal weight, and nothing may load before Accept.
- **SEO**: every page has a canonical URL and `hreflang` alternates, and the sitemap lists all three languages.

## Don'ts

- Don't write user-facing text in components; add it to the dictionaries.
  No gradients, glassmorphism, gradient text, three identical icon cards, centered-everything layouts or stock photography.
