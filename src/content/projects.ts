// Case studies. Entries marked `sample: true` are placeholders: they show a "Sample"
// tag on the site and a warning at build time until replaced with real work.
// The written copy for each project lives in src/i18n/dictionaries under `projects[slug]`.

import type { Dictionary } from "@/i18n/dictionaries";

export type ProjectCategory = "client" | "product" | "ai";
export type PlaceholderArt = "browser" | "phone" | "document" | "split";

type ProjectMeta = {
  slug: keyof Dictionary["projects"];
  client: string;
  year: string;
  category: ProjectCategory;
  /** Path to a real cover image in /public. Without one, an illustrated placeholder is drawn. */
  image?: string;
  /** Composition for the placeholder cover. */
  art: PlaceholderArt;
  sample?: boolean;
};

/** A project with its copy in one language. `results[].from` draws a before → after pair. */
export type Project = ProjectMeta & Dictionary["projects"][ProjectMeta["slug"]];

export const projectMeta: ProjectMeta[] = [
  {
    slug: "northwind-fleet",
    client: "Northwind Freight",
    year: "2026",
    category: "client",
    art: "browser",
    sample: true,
  },
  {
    slug: "fika-booking",
    client: "Fika Clinics",
    year: "2025",
    category: "client",
    art: "phone",
    sample: true,
  },
  {
    slug: "ledger-assistant",
    client: "Ledgerly",
    year: "2026",
    category: "ai",
    art: "document",
    sample: true,
  },
  {
    slug: "hej-forms",
    client: "Hej Studio",
    year: "2026",
    category: "product",
    art: "split",
    sample: true,
  },
];

export const categories: ProjectCategory[] = ["client", "product", "ai"];

export function getProjects(dict: Dictionary): Project[] {
  return projectMeta.map((meta) => ({ ...meta, ...dict.projects[meta.slug] }));
}

export function getProject(dict: Dictionary, slug: string) {
  return getProjects(dict).find((project) => project.slug === slug);
}
