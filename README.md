# hej.studio

The website of Hej Studio, a studio in Ostrava for websites, e-shops and marketing. Czech at clean URLs (`/work`), English under `/en`.

Built with Next.js 16 (App Router, Cache Components, Turbopack), React 19 and Tailwind CSS 4. Mail goes out through Resend. The design system is in [DESIGN.md](DESIGN.md).

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Before a commit:

```bash
npx tsc --noEmit && pnpm lint && pnpm format:check
```

`pnpm build` and `pnpm start` run the production build locally.

## Environment

| Variable         | Purpose                                                                                                                |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY` | Sends contact-form enquiries. Without it, enquiries are printed in the terminal instead (development only).            |
| `SITE_ENV`       | `staging` keeps a deploy out of search engines (robots.txt and `X-Robots-Tag`) and marks enquiry subjects `[staging]`. |

Keep keys in `.env.local`, which is not committed. With a real key set, submitting the contact form locally sends real email to sales@hej.studio.

## Where things are

| Path                      | What                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| `src/app/[lang]/`         | Pages; every page exists in each language                                                   |
| `src/app/styles/`         | Tokens and styles, one file per section, imported in order by `src/app/globals.css`         |
| `src/components/`         | `layout/` (header, footer, notices, reveals), `sections/`, `ui/`, `home/`, `blog/`          |
| `src/i18n/dictionaries/`  | All copy. `en.ts` defines the shape; a missing key in `cs.ts` fails the build               |
| `src/content/`            | Site details and socials (`site.ts`), case studies (`projects.ts`), the founder, legal text |
| `src/emails/`, `src/lib/` | Enquiry emails (React Email) and sending them                                               |
| `src/proxy.ts`            | Routing: Czech at clean URLs, `/cs/…` redirects there, retired languages go to English      |
| `public/`                 | Icons, illustrations, screenshots, the portrait, email images                               |
| `assets/`                 | Files the build reads but doesn't serve: logo sources, the link-preview font                |

## Adding a case study

1. Put the screenshots in `public/work/<slug>/`: a cover (16:10 or wider, about 2400px wide) and any extra shots.
2. Add an entry to `src/content/projects.ts` (newest first).
3. Add its copy under `projects["<slug>"]` in both dictionaries, with one alt text per screenshot.

The case study page, the Work grid and the sitemap follow automatically.

## Deploying

`main` is production and `staging` is the staging deploy (set `SITE_ENV=staging` there). The site sends strict security headers and a content security policy that allows only its own origin (`next.config.ts`), so third-party scripts, fonts or embeds need a CSP change and, if they set cookies or track, a real consent banner first.
