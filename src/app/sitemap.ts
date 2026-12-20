import type { MetadataRoute } from "next";
import { postsIn } from "@/content/posts";
import { projectMeta } from "@/content/projects";
import { serviceSlugs } from "@/content/services";
import { pages, site } from "@/content/site";
import { locales, localizePath } from "@/i18n/config";

/** Every page in every language, each listing its translations as hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  // Posts in Czech, the default language (a post may not exist in every language).
  const blog = postsIn("cs");
  const paths = [
    ...pages,
    ...serviceSlugs.map((slug) => `/services/${slug}`),
    ...projectMeta.map((project) => `/work/${project.slug}`),
    ...(blog.length
      ? ["/blog", ...blog.map((post) => `/blog/${post.slug}`)]
      : []),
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
