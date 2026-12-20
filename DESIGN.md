# Hej Studio: design system

**Ostrava at blue hour.** The site is a small illustrated world, in the manner of the Czech studios it learns from. From BlueGhost: one blue sky and huge light sentences. From Cognito: an illustrated home city, project cards rising out of the hero, a centred bookend footer. From (ant) studio: an extended grotesk with tight tracking, section titles in brackets over a hairline, edge-to-edge split service panels, pill buttons with the arrow in a well.

Hej Studio is a small studio in Ostrava building websites, e-shops and marketing for startups and small firms across Czechia, and staying on after launch. Viktor reads every enquiry; the free growth audit is the easy first step.

Everything lives in `src/app/globals.css`: tokens in `@theme` and `:root`, components as plain classes grouped by section.

## The world

Every page opens in the **sky** (`.hero` on Home and 404, `.phead` everywhere else) and ends over **Ostrava** falling into **night**, where the footer lives (`.foot-sky` > `.foot-city` > `.foot-night`). The illustrations are flat vector scenes in one style, made with Higgsfield (nano_banana_3), the city panorama serving as the style reference for the rest. Their sky starts in the same blue as the page, so they sit in the sky without a frame:

| File                        | Size           | Use                                                                                                                                                                                                                   |
| --------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/art/ostrava.jpg`    | 3000×1286      | Footer, mobile menu, 404, link preview (the hero uses its layers)                                                                                                                                                     |
| `public/art/websites.jpg` … | 1440×1800      | One per service (`{slug}.jpg`): the panel art, shown whole                                                                                                                                                            |
| `public/art/studio.jpg`     | 1440×1800      | A lit window in an old Ostrava house (spare)                                                                                                                                                                          |
| `public/art/head/*.jpg`     | 2800 × 648–877 | Wide scenes for inner-page heads, listed in `src/content/art.ts` with their heights. Each sky is repainted in the exact `--sky` and trimmed to just above the tallest building, so the scene shows whole with no edge |
| `public/art/hero/*`         | 2400×1029      | The hero city cut into four layers (ridge, far blocks, landmarks, dark rooftops; transparent WebP over a JPEG ridge) for its parallax                                                                                 |
| `public/art/steps/*.webp`   | 1200×800       | The four process cards (call, design, launch, grow), navy keyed out to transparency; each runs off the card's top or side edge and leaves the top-left corner clear for the number                                    |

A new illustration should keep the same flat style, the sky blue at the top, the night blue at the bottom and the warm window light as the only warm colour.

## Colour

| Token     | Value     | Role                                                                                        |
| --------- | --------- | ------------------------------------------------------------------------------------------- |
| `sky`     | `#3654ea` | Page heads, the hero, the process band, the footer's closing call                           |
| `night`   | `#0d1647` | Text, the dark button, process cards, the outcome band, the footer                          |
| `paper`   | `#f1f2f6` | The page between the blue sections                                                          |
| `white`   | `#ffffff` | Cards, the form card, `.tinted` sections                                                    |
| `sun`     | `#ffd35c` | The one accent, from the lit windows: the main action on blue, the arrow well, checks, tags |
| `dim`     | `#4b5274` | Secondary text on paper and white                                                           |
| `on-blue` | `#dde3ff` | Secondary text on the sky                                                                   |
| `t0`–`t3` | pastels   | Service panel tints (cool steel, warm window, steel, searchlight)                           |

On blue the main button is sun-filled and the second is an outline (`.go.line`); never a white or paper-filled button on blue.

## Type

One family, **Mona Sans** (variable, `wght` 200–900, `wdth` 75–125), self-hosted by `next/font` as `--font-mona`.

- Headlines (`.h1`, `.hero-title`, `.h2`, `.panel-name`, `.foot-title`): `font-stretch: 125%`, weight 540, tracking −0.022 to −0.03em (the user found tighter too cramped), leading about 1, `text-wrap: balance`.
- Big sentences (`.process-title`): weight 300 at 108%, BlueGhost's light voice. `.statement`: weight 460 at 112%.
- Section labels (`.label`, `.phead-label`): lowercase words in brackets, weight 560 at 118%, over a 1px hairline (`.label-row`).
- Text: normal width, 17–18px, line-height 1.5–1.7.

## Components

- `.go`: the pill button, `night` by default, `.sun` on blue, `.line` as an outline. On hover the round arrow well grows, as a true circle, until it fills the pill (`clip-path`), a recoloured copy of the label (`data-label`) is revealed by the same circle, and the arrow turns −45°. `Go` sets `data-label` from plain-text children or its `label` prop.
- `.chips`: outline tags.
- `.panel`: one card per service inside the page width: text on a tint, the illustration whole at its own 4:5 (on top below 800px). Never crop the art.
- `.proj`: the project card, a white card with the cover (and its clip) on the left and the text on the right.
- `.steps`: four night cards on the sky. Each opens with its illustration flush with the card's top and side edges (`.step-art`), so whatever runs off the picture runs off the card; the sun number sits over its empty top-left corner. Never shrink these into isolated icons.
- `.cols3`, `.rows`, `.checks`, `.other-list`, `.faq-list`: lists over hairlines, numbered `(01)`.
- `.frame`: a browser frame for screenshots in case studies. Project screenshots and clips are 16:10 so frames and cards show them whole.
- Page heads with art (`.phead.has-art`): the text, then the page's wide scene edge to edge along the bottom of the sky (`.phead-scene`), shown whole at its natural height: never cropped, faded or set beside the text. Generate new scenes at 21:9 with the about scene as reference and run them through the same sky repaint.
- `.audit`: a sun block for the free audit.

## Motion

- Sections rise once into place as they arrive (`.rv`, set by `Reveal` in the layout; without JS everything shows).
- The hero lines rise in on load and the city's layers settle into place, near ones last. While the hero scrolls away, each layer drifts down by its own share (ridge 24%, far 16%, landmarks 8%, rooftops 0) through a CSS scroll-driven animation, so the far city lags behind the near one. No scroll listeners; reduced motion turns it all off.
- Hovers: the button fill, a sun underline under nav links. Screenshots and illustrations don't zoom.
- Only `opacity`, `translate` and `scale` animate; `prefers-reduced-motion` turns it all off.

## Pages

Home: hero over the city → newest project rising out of it → the studio (statement and Viktor) → services as panels → process band → blog teaser (once posts exist). Services: head → panels → pricing → process → audit → FAQ. Service: head with its scene → what you get → price → related work → FAQ → other services. Work, case study, About, Blog, Contact (form card in the sky), Privacy and 404 all start in the sky and end with the footer.

The logo is the hej.studio wordmark (square dots), inlined in `src/components/ui/wordmark.tsx` with `currentColor`. The `(hej)` symbol is the favicon and app icon, white on the brand cobalt `#2a47e8`. The source files live in `public/brand/`; `public/email/wordmark-white.png` is the wordmark at 3x for email headers.
