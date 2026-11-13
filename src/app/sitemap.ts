import type { MetadataRoute } from "next";
import { pages, site } from "@/content/site";
import { projectMeta } from "@/content/projects";
import { locales, localizePath } from "@/i18n/config";

/** Every page in every language, each listing its translations as hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pages,
    ...projectMeta.map((project) => `/work/${project.slug}`),
  ];
  const url = (locale: (typeof locales)[number], path: string) =>
    `${site.url}${localizePath(locale, path)}`;

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: url(locale, path),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, url(l, path)])),
      },
    })),
  );
}
