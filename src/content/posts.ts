// Blog articles. The blog shows in the menu, the footer and the sitemap as soon as one post
// has text in that language; until then /blog says the first article is on its way.
//
// Adding a post: add an entry at the top of `posts` (newest first) with its text in every
// language you have it in. A language without text simply doesn't list the post.
//
// The body is plain text with a few marks:
//   a blank line starts a new paragraph
//   "## " at the start of a line makes a subheading
//   "- " at the start of lines makes a list
//   **bold** and [a link](https://example.com) inside a line
//
// Only publish articles you wrote yourselves.

import type { Locale } from "@/i18n/config";

export type PostCopy = {
  title: string;
  /** One or two sentences for the list and for search results. */
  excerpt: string;
  body: string;
};

export type Post = {
  /** The URL: /blog/<slug>. Lowercase words and dashes. */
  slug: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  copy: Partial<Record<Locale, PostCopy>>;
};

export const posts: Post[] = [];

/** The posts with text in this language, newest first. */
export function postsIn(locale: Locale) {
  return posts
    .filter((post) => post.copy[locale])
    .map((post) => ({ ...post, ...post.copy[locale]! }));
}

export function getPost(locale: Locale, slug: string) {
  return postsIn(locale).find((post) => post.slug === slug);
}

/** Roughly how long a body takes to read, in whole minutes. */
export function readingMinutes(body: string) {
  return Math.max(1, Math.round(body.split(/\s+/).length / 200));
}
