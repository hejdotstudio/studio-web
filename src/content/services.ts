// The services on the home page's shelf, in the order of `services` in the dictionaries
// (which hold each one's title, line, items, price and timeline).

/** Which illustrative screen a service's panel draws (see mock-shot.tsx). */
export type ShotArt = "dashboard" | "phones" | "document" | "board";

export type ServiceIcon = "design" | "apps" | "ai" | "partnership";

export type ServiceMeta = {
  slug: string;
  icon: ServiceIcon;
  /** The app-icon tile's colours. */
  tile: { bg: string; fg: string };
  /** The panel's background wash, a token from globals.css. */
  tint: string;
  art: ShotArt;
};

export const serviceMeta: ServiceMeta[] = [
  {
    slug: "product-design",
    icon: "design",
    tile: { bg: "#ffffff", fg: "#2a47e8" },
    tint: "var(--color-tint-2)",
    art: "phones",
  },
  {
    slug: "web-and-mobile-apps",
    icon: "apps",
    tile: { bg: "#0d1430", fg: "#ffffff" },
    tint: "var(--color-tint-1)",
    art: "dashboard",
  },
  {
    slug: "ai-and-automation",
    icon: "ai",
    tile: { bg: "#7d91ff", fg: "#ffffff" },
    tint: "var(--color-tint-3)",
    art: "document",
  },
  {
    slug: "ongoing-partnership",
    icon: "partnership",
    tile: { bg: "#2a47e8", fg: "#ffffff" },
    tint: "var(--color-tint-4)",
    art: "board",
  },
];
