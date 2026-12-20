// Wide scenes from the illustrated Ostrava for the heads of inner pages (public/art/head/).
// Each scene's sky is repainted in the site's exact blue and trimmed to just above the
// tallest building, so it is shown whole, full width, with no seam. A page shows its
// scene once its key is listed here; the service pages use their slug.

export type HeadArt = { src: string; width: number; height: number };

const scene = (name: string, height: number): HeadArt => ({
  src: `/art/head/${name}.jpg`,
  width: 2800,
  height,
});

export const headArt: Partial<Record<string, HeadArt>> = {
  about: scene("about", 720),
  services: scene("services", 777),
  work: scene("work", 817),
  blog: scene("blog", 800),
  websites: scene("websites", 799),
  "online-shops": scene("online-shops", 707),
  marketing: scene("marketing", 799),
  seo: scene("seo", 877),
};
