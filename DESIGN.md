# Hej Studio: design system

**Ostrava at blue hour.** The site is a small illustrated world, in the manner of the Czech studios it learns from. From BlueGhost: one blue sky and huge light sentences. From Cognito: an illustrated home city, project cards rising out of the hero, a centred bookend footer. From (ant) studio: an extended grotesk with tight tracking, section titles in brackets over a hairline, edge-to-edge split service panels, pill buttons with the arrow in a well.

Hej Studio is a small studio in Ostrava building websites, e-shops and marketing for startups and small firms across Czechia, and staying on after launch. Viktor reads every enquiry; the free growth audit is the easy first step.

Styles live in `src/app/styles/`, one file per section (tokens, base, motion, type, buttons, header, then each page's sections), imported in order by `src/app/globals.css`. Components are plain classes; Tailwind supplies only its reset.

## The world

Every page opens in the **sky** (`.hero` on Home and 404, `.phead` everywhere else) and ends over **Ostrava** falling into **night**, where the footer lives (`.foot-sky` > `.foot-city` > `.foot-night`). The illustrations are flat vector scenes in one style, made with Higgsfield (nano_banana_3), the city panorama serving as the style reference for the rest. Their sky starts in the same blue as the page, so they sit in the sky without a frame:

| File                              | Size                 | Use                                                                                                                                                                                                                   |
| --------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/art/ostrava.jpg`          | 3000×1286            | Footer, mobile menu, 404, link preview (the hero uses its layers)                                                                                                                                                     |
| `public/art/websites.jpg` …       | 1440×1800            | One per service (`{slug}.jpg`): the panel art, shown whole                                                                                                                                                            |
| `public/art/studio.jpg`           | 1440×1800            | A lit window in an old Ostrava house (spare)                                                                                                                                                                          |
| `public/art/head/*.jpg`           | 2800 × 648–877       | Wide scenes for inner-page heads, listed in `src/content/art.ts` with their heights. Each sky is repainted in the exact `--sky` and trimmed to just above the tallest building, so the scene shows whole with no edge |
| `public/art/hero/*`               | 2400×1029            | The hero city cut into four layers (ridge, far blocks, landmarks, dark rooftops; transparent WebP over a JPEG ridge) for its parallax                                                                                 |
| `public/art/steps/*.webp`         | 1200×800             | The four process cards (call, design, launch, grow), navy keyed out to transparency; each runs off the card's top or side edge and leaves the top-left corner clear for the number                                    |
| `public/art/gets/*.webp`          | 1200×800             | One card per "what you get" item on the service pages, made and keyed like the steps; listed per service in `src/content/services.ts` (`art`). Marketing and SEO share `report`                                       |
| `public/art/next-you.jpg`         | 1200×1500            | The "you could be next" tile on Případovky: a crane lowering a blank browser window between Ostrava roofs; sky repainted to `--sky`, shown square from the bottom                                                     |
| `public/work/<slug>/phone/*.webp` | 780 wide, any height | Full-length phone captures of a client's live site (390 px at 2×) that scroll inside a phone on the case study; `first.webp` is the top screen for the project card                                                   |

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
- `.panels` (ServicePanels, Home and Services): one panel per service, edge to edge and a screen tall on wide screens: text on the service's tint lined up with the page grid, its 4:5 scene filling the other half, and a row of the four names with the current one filled. Each panel is exactly a screen tall, sticks at the top and the next slides over it. Corners are rounded only while a panel slides in or is being covered; once it fills the screen it is square. The last panel runs straight into the next band, with no space after it.
- `.gets` (service pages): night cards like the steps on the service's tint, two wide over three for five items, two by two for four.
- `.price-band`: the price as one big light sentence on night, with the sun button.
- `.other-cards`: the other services with their scenes whole on top.
- Projects wear their client's own look, read off the live site and stored in `projects.ts` (`brand`: ink, tint, warm, swatches, fonts) as `--brand`, `--brand-tint` and `--brand-warm`. `ProjectStage` puts the site in a browser on the client's tint with the phone version standing beside it in a phone rimmed in their ink; the project card, the Případovky tiles and the home's newest project all use it.
- Případovky (`/work`): (ant)-style tiles in two staggered columns, each a square stage with a round arrow, the name and the services under it; the last tile is always the "you could be next" illustration.
- Case study: head → cover → (o projektu) title and story with fact cards in the client's three colours → (barva a písmo) overlapping colour circles and specimens in the client's own typefaces (loaded only there, `src/content/project-fonts.ts`) → (e-shop) two screenshots, the second overlapping the first → (na mobilu) three phones on the client's tint scrolling through the site → (co se změnilo) → (kontakt) Viktor's card → next case study.
- `.steps`: four night cards on the sky. Each opens with its illustration flush with the card's top and side edges (`.step-art`), so whatever runs off the picture runs off the card; the sun number sits over its empty top-left corner. Never shrink these into isolated icons.
- `.cols3`, `.rows`, `.checks`, `.other-list`, `.faq-list`: lists over hairlines, numbered `(01)`.
- `.frame`: a browser frame for screenshots in case studies. Project screenshots and clips are 16:10 so frames and cards show them whole.
- Page heads with art (`.phead.has-art`): the text, then the page's wide scene edge to edge along the bottom of the sky (`.phead-scene`), shown whole at its natural height: never cropped, faded or set beside the text. Generate new scenes at 21:9 with the about scene as reference and run them through the same sky repaint.
- `.audit`: a sun block for the free audit.

## Motion

- Sections rise once into place as they arrive (`.rv`, set by `Reveal` in the layout; without JS everything shows).
- The hero lines rise in on load and the city's layers settle into place, near ones last. While the hero scrolls away, each layer drifts down by its own share (ridge 24%, far 16%, landmarks 8%, rooftops 0) through a CSS scroll-driven animation, so the far city lags behind the near one. No scroll listeners; reduced motion turns it all off.
- More scroll-driven motion, all CSS (`animation-timeline`), only where supported and never with reduced motion: covered service panels shrink to 92% and dim as the next slides over (named view timelines `--p1`–`--p3`); panel scenes and card illustrations settle in from 114%; big sentences (`ScrollWords`: the home and About statements, the process sentence, the price) light up word by word; section hairlines draw across; the footer city's layers rise into place, far ones from lowest; a project's phone rises beside its browser, case study phones scroll through the client's site, colour circles pop in one by one. Elements that only need to appear once keep `.rv`.
- Hovers: the button fill, a sun underline under nav links. Screenshots and illustrations don't zoom.
- Only `opacity`, `translate` and `scale` animate; `prefers-reduced-motion` turns it all off.

## Pages

Home: hero over the city → newest project rising out of it → the studio (statement and Viktor) → services as panels → process band → blog teaser (once posts exist). Services: head → panels → pricing → process → audit → FAQ. Page titles read `Page | Hej Studio`. Service: head with its scene → what you get (illustrated cards) → price band → process → related work → FAQ → other services as cards. Work, case study, About, Blog, Contact (form card in the sky), Privacy and 404 all start in the sky and end with the footer.

The logo is the hej.studio wordmark (square dots), inlined in `src/components/ui/wordmark.tsx` with `currentColor`. The `(hej)` symbol is the favicon and app icon, white on the brand cobalt `#2a47e8`. The source files live in `assets/brand/`; `public/email/wordmark-white.png` is the wordmark at 3x for email headers.
