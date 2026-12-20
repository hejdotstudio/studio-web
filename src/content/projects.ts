// Case studies.
//
// Adding a project:
// 1. Put its screenshots in /public/work/<slug>/ (plain JPG or PNG; Next.js serves smaller,
//    modern copies), all 16:10 so the frames show them whole: a cover (~2400×1500) and any
//    number of extra shots (~1600×1000). Optional but lovely: a short, silent scroll
//    through the live site in /public/work/<slug>/clips/ (H.264 MP4, 1280×800, plus a JPG
//    of the first frame) for the project card and the top of the case study, played
//    forwards then backwards so the loop has no jump (see the README in that folder).
//    Also full-length phone captures for /public/work/<slug>/phone/ (390 px wide at 2×),
//    and the client's colours and fonts (read them off their live site).
// 2. Add an entry below. The list is newest first; the Work page shows it in this order.
// 3. Add its copy under `projects["<slug>"]` in every dictionary (src/i18n/dictionaries).
//    The build fails if a language is missing it, or if a language's `alts.gallery` doesn't
//    have one alt text per gallery screenshot.
//
// The case study page (/work/<slug>, in every language) and the sitemap entry follow
// automatically. Only show real, approved work.

import type { ClipSource } from "@/components/ui/clip";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ProjectFont } from "./project-fonts";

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
  /** The main screenshot: home page, Work page and the top of the case study. */
  cover: Screenshot;
  /**
   * Extra screenshots for the case study, in order. `path` is what the frame's address
   * bar shows after the domain (e.g. "/obchod/"). Two or four look tidiest.
   */
  gallery: (Screenshot & { path?: string })[];
  /** The live site in motion (16:10, like the cover), for the project card and the top
   * of the case study. Falls back to the cover. */
  clip?: ClipSource;
  /**
   * The client's own look, read off their live site: the case study and its card wear it.
   * `ink` is their main dark colour, `tint` a light one for backgrounds, `warm` a second
   * light one; `swatches` are shown as they are, in order. `fonts` name families from
   * src/content/project-fonts.ts.
   */
  brand: {
    ink: string;
    tint: string;
    warm: string;
    swatches: string[];
    fonts: { headings: ProjectFont; text: ProjectFont };
  };
  /**
   * Full-length phone captures (390 px wide at 2×, any height), scrolled through inside a
   * phone as the page scrolls. The first one's top also stands in the project card.
   */
  phones: Screenshot[];
  /** The top screen of the first phone capture (780×1688), for the card. */
  phoneCover?: Screenshot;
};

/** A project with its copy in one language. */
export type Project = ProjectMeta & Dictionary["projects"][ProjectMeta["slug"]];

export const projectMeta: ProjectMeta[] = [
  {
    slug: "koutek-beth",
    client: "Koutek Beth",
    year: "2026",
    url: "https://koutekbeth.cz",
    cover: { src: "/work/koutek-beth/cover.jpg", width: 2400, height: 1500 },
    gallery: [
      {
        src: "/work/koutek-beth/shop.jpg",
        width: 1600,
        height: 1000,
        path: "/kategorie-produktu/karticky/",
      },
      { src: "/work/koutek-beth/favourites.jpg", width: 1600, height: 1000 },
    ],
    clip: clipOf("koutek-beth", "home"),
    brand: {
      ink: "#173f26",
      tint: "#dbe8de",
      warm: "#fff4d6",
      swatches: ["#173f26", "#10241a", "#dbe8de", "#fff4d6"],
      fonts: { headings: "Baloo 2", text: "Nunito" },
    },
    phones: [
      { src: "/work/koutek-beth/phone/home.webp", width: 780, height: 12364 },
      {
        src: "/work/koutek-beth/phone/category.webp",
        width: 780,
        height: 4606,
      },
      { src: "/work/koutek-beth/phone/post.webp", width: 780, height: 6042 },
    ],
    phoneCover: {
      src: "/work/koutek-beth/phone/first.webp",
      width: 780,
      height: 1688,
    },
  },
];

function clipOf(slug: string, name: string): ClipSource {
  return {
    src: `/work/${slug}/clips/${name}.mp4`,
    poster: `/work/${slug}/clips/${name}.jpg`,
  };
}

export function getProjects(dict: Dictionary): Project[] {
  return projectMeta.map((meta) => {
    const copy = dict.projects[meta.slug];
    // One alt text per screenshot, in every language: fail the build rather than ship a
    // screenshot without a description.
    if (
      copy.alts.gallery.length !== meta.gallery.length ||
      copy.alts.phones.length !== meta.phones.length
    ) {
      throw new Error(
        `Project "${meta.slug}": ${meta.gallery.length} gallery screenshots and ` +
          `${meta.phones.length} phone screens, but ${copy.alts.gallery.length} and ` +
          `${copy.alts.phones.length} alt texts in "${dict.meta.title}".`,
      );
    }
    return { ...meta, ...copy };
  });
}

export function getProject(dict: Dictionary, slug: string) {
  return getProjects(dict).find((project) => project.slug === slug);
}

/** The project after this one, wrapping around; none when there's only one. */
export function getNextProject(dict: Dictionary, slug: string) {
  const projects = getProjects(dict);
  if (projects.length < 2) return undefined;
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

/** What a project card shows: plain data, safe to hand to a client component. */
export type FeatureProject = Pick<
  Project,
  | "slug"
  | "title"
  | "summary"
  | "services"
  | "cover"
  | "clip"
  | "facts"
  | "brand"
  | "phoneCover"
>;

export function featureOf(project: Project): FeatureProject {
  const { slug, title, summary, services, cover, clip, facts, brand } = project;
  const { phoneCover } = project;
  return {
    slug,
    title,
    summary,
    services,
    cover,
    clip,
    facts,
    brand,
    phoneCover,
  };
}
