// Case studies.
//
// Adding a project:
// 1. Put its screenshots in /public/work/<slug>/ (plain JPG or PNG; Next.js serves smaller,
//    modern copies). A cover (16:10 or wider, ~2400px wide) and any number of extra shots.
// 2. Add an entry below. The list is newest first; the Work page shows it in this order.
// 3. Add its copy under `projects["<slug>"]` in every dictionary (src/i18n/dictionaries).
//    The build fails if a language is missing it, or if a language's `alts.gallery` doesn't
//    have one alt text per gallery screenshot.
//
// The case study page (/work/<slug>, in every language) and the sitemap entry follow
// automatically. Only show real, approved work.

import { Edit, Package, Timer, type Icon } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n/dictionaries";

type Screenshot = {
  /** A path in /public, e.g. "/work/koutek-beth/cover.jpg". */
  src: string;
  /** Its size in pixels (for next/image). */
  width: number;
  height: number;
};

type ProjectMeta = {
  /** The URL (/work/<slug>) and the key of its copy in the dictionaries. */
  slug: keyof Dictionary["projects"];
  client: string;
  year: string;
  /** The live site, linked from the case study and shown in the screenshot frames. */
  url: string;
  /** Shown on the home page. Mark one project; without any, the newest is shown. */
  featured?: boolean;
  /** The main screenshot: home page, Work page and the top of the case study. */
  cover: Screenshot;
  /**
   * Extra screenshots for the case study, in order. `path` is what the frame's address
   * bar shows after the domain (e.g. "/obchod"). Two or four look tidiest.
   */
  gallery: (Screenshot & { path?: string })[];
  /** One icon per "what changed" item, in order. */
  outcomeIcons: Icon[];
};

/** A project with its copy in one language. */
export type Project = ProjectMeta & Dictionary["projects"][ProjectMeta["slug"]];

export const projectMeta: ProjectMeta[] = [
  {
    slug: "koutek-beth",
    client: "Koutek Beth",
    year: "2026",
    url: "https://koutekbeth.cz",
    featured: true,
    outcomeIcons: [Package, Timer, Edit],
    cover: { src: "/work/koutek-beth/cover.jpg", width: 2400, height: 1500 },
    gallery: [
      {
        src: "/work/koutek-beth/shop.jpg",
        width: 1600,
        height: 1200,
        path: "/obchod",
      },
      { src: "/work/koutek-beth/favourites.jpg", width: 1600, height: 1200 },
    ],
  },
];

export function getProjects(dict: Dictionary): Project[] {
  return projectMeta.map((meta) => {
    const copy = dict.projects[meta.slug];
    // One alt text per screenshot, in every language: fail the build rather than ship a
    // screenshot without a description.
    if (copy.alts.gallery.length !== meta.gallery.length) {
      throw new Error(
        `Project "${meta.slug}": ${meta.gallery.length} gallery screenshots but ` +
          `${copy.alts.gallery.length} alt texts in "${dict.meta.title}".`,
      );
    }
    return { ...meta, ...copy };
  });
}

export function getProject(dict: Dictionary, slug: string) {
  return getProjects(dict).find((project) => project.slug === slug);
}

/** The project for the home page: the one marked `featured`, otherwise the newest. */
export function getFeaturedProject(dict: Dictionary) {
  const projects = getProjects(dict);
  return projects.find((project) => project.featured) ?? projects[0];
}

/** The project after this one, wrapping around; none when there's only one. */
export function getNextProject(dict: Dictionary, slug: string) {
  const projects = getProjects(dict);
  if (projects.length < 2) return undefined;
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
