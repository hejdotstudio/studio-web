# Hej Studio — design system

One quiet page in the manner of saintyeti.com: a white page, one sentence that says who
we are, what we do as a shelf of app tabs with one large tinted panel, then how we work
and how to reach us. Minimal and Apple-like: few words, soft shapes, no decoration that
doesn't carry content.

## Color

| Token       | Value       | Role                                                        |
| ----------- | ----------- | ----------------------------------------------------------- |
| `paper`     | `#ffffff`   | The page, pills, icon tiles                                 |
| `surface`   | `#f4f5f7`   | The contact card                                            |
| `line`      | `#e6e8ee`   | Hairlines between shelf columns, the footer rule            |
| `ink`       | `#0d1430`   | Text, the dark button                                       |
| `ink-muted` | `#6a6f82`   | The second half of a headline, descriptions, nav, footer    |
| `cobalt`    | `#2a47e8`   | The accent: result figures, focus rings, selection, mockups |
| `tint-1..4` | blue washes | One per shelf panel                                         |

Headlines are split in two tones: the statement in ink, the rest in `ink-muted`.

## Typography

Geist for text, Geist Mono for navigation and labels.

| Token     | Size                              | Use                                            |
| --------- | --------------------------------- | ---------------------------------------------- |
| `title`   | clamp(1.875rem, 4vw, 3rem)        | The page sentence, the about sentence, 404     |
| `heading` | clamp(1.375rem, 2.2vw, 1.75rem)   | A panel's line, the contact title              |
| `text-xl` | 1.25rem                           | Shelf and service names                        |
| body      | 1rem                              | Descriptions                                   |
| `label`   | 0.8125rem mono, uppercase, 0.06em | Nav, panel names, section labels, footer links |

Weights: 400 and 500. Tight tracking on titles (-0.035em).

## Layout and shape

- `container-page`: max 1440px, 16px gutter on phones, 32px from tablets. Everything is left-aligned.
- Large vertical rhythm: 80–112px above the title, 112–160px between sections.
- Panels and cards: 28px radius. Mock screens: 24px. App icons: 18–20px. Pills: full.
- Shadows: `shadow-soft` (pills, icons) and `shadow-shot` (screens, floating notices). No borders on cards.

## Components

- **Header** (`layout/header.tsx`): the cobalt symbol on the left; on the right mono links: Services (with their count as a superscript), About, Say hej ↗ (email). Not sticky.
- **Founder**: the headline ends with "by Viktor Čierňava" in grey (plain text); the footer ends with "founded by Viktor Čierňava", the name underlined and linked to withviktor.com (`ui/founder-link.tsx`; `#` in the copy marks the name; details in `site.founder`).
- **Shelf** (`home/shelf.tsx`, data in `src/content/services.ts`): the four services as app-icon tabs (WAI-ARIA tabs: hovering with a mouse, clicking or the arrow keys switch the panel), name and starting price under each, hairlines between, inactive ones faded. Below, one tinted panel: the service label, what it is, what's included, a white pill with the price and timeline, and an illustrative screen at 64% width. No client names or invented results until there is real work to show; then the shelf can switch back to projects. On phones the tab row scrolls sideways.
- **Illustrative screens** (`home/mock-shot.tsx`): drawn in boxes, sized in container units so they scale as one picture: two phones (design), a dashboard with a phone (apps), a document with extracted fields (AI), a release board (partnership). Decorative, hidden from screen readers.
- **About** (`#about` on the home page): a two-tone sentence, the four process steps in columns (step and duration in mono, title, one line), and a `surface` card with the way in: email (a white pill).
- **Footer**: one row (what we are · socials in mono · ©), then a hairline and the legal imprint, policies and the language menu in small type.
- **Floating notices** (cookie note, language suggestion): white, 24px radius, `shadow-shot`, a small ink button and a quiet link.
- **Analytics consent** (`layout/cookie-notice.tsx`, `lib/consent.ts`, `layout/analytics.tsx`): with `NEXT_PUBLIC_GA_ID` set, the cookie card asks for consent with Accept and Reject as equal buttons; Google Analytics 4 loads only after Accept (ads storage denied, Google signals off), "Cookie settings" in the footer reopens the card, and withdrawing deletes the `_ga` cookies. Without the ID the card only says the site sets no cookies, and the CSP stays first-party. Any new tracking or embed must go through the same consent and get its own section in the privacy policy.

## Logo

- Files in `public/brand/`, referenced only through `src/content/brand.ts`.
- **Symbol**: cobalt as the header logo (48px wide); paper on the Hej Forms app icon and the share image.
- **Wordmark**: paper on the share image only.

## Motion

- The title and the shelf fade up once on load (`.intro`).
- Shelf panels fade in; their screen rises 24px (`.panel-in`, `.shot-in`).
- Pills lift 1px on hover; inactive tabs and icons brighten on hover.
- Everything respects `prefers-reduced-motion`.

## Languages

English (unprefixed), Czech, German, Swedish and Dutch. Copy lives in
`src/i18n/dictionaries/` (`en.ts` is the source and defines the shape). Data that doesn't
change between languages lives in `src/content/`. Every internal link goes through
`href()`. Legal text: `src/content/legal/`; bump `company.legalUpdated` with every change.

## Conversion

- Say who it's for in the first sentence.
- Never invent clients or results; show real outcomes once there are some.
- Prices up front: every service shows "From €X" and a timeline.
- One way in, one click: email. Add a booking link once there's a real booking page.

## Don'ts

- No gradients on text, no glassmorphism, no emoji icons, no dark sections.
- No more than one accent colour; cobalt is never a background for large areas.
- Don't add pages for things that fit in a sentence.
