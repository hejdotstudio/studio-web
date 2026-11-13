// Products. Entries marked `sample: true` are placeholders (see projects.ts).
// Taglines and descriptions live in src/i18n/dictionaries under `products[id]`.

import type { Dictionary } from "@/i18n/dictionaries";
import type { PlaceholderArt } from "./projects";

export type ProductStatus = "live" | "beta" | "soon";

type ProductMeta = {
  id: keyof Dictionary["products"];
  name: string;
  status: ProductStatus;
  href?: string;
  /** Path to a real screenshot in /public; otherwise `art` draws a placeholder. */
  image?: string;
  art: PlaceholderArt;
  sample?: boolean;
};

export type Product = ProductMeta & Dictionary["products"][ProductMeta["id"]];

export const productMeta: ProductMeta[] = [
  {
    id: "hej-forms",
    name: "Hej Forms",
    status: "beta",
    art: "split",
    sample: true,
    href: "https://example.com",
  },
  {
    id: "standup",
    name: "Standup",
    status: "live",
    art: "phone",
    sample: true,
    href: "https://example.com",
  },
  {
    id: "ledgerline",
    name: "Ledgerline",
    status: "soon",
    art: "document",
    sample: true,
  },
];

export function getProducts(dict: Dictionary): Product[] {
  return productMeta.map((meta) => ({ ...meta, ...dict.products[meta.id] }));
}
