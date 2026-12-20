// Clients' own typefaces, for the colour-and-type section of their case study. Only the
// case study page imports this, so no other page downloads them. Adding a project with a
// new family: load it here (next/font/google, served from our own domain) and add it to
// `projectFonts`.

import { Baloo_2, Nunito } from "next/font/google";

const baloo = Baloo_2({
  subsets: ["latin", "latin-ext"],
  weight: "600",
  preload: false,
});
const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  preload: false,
});

const projectFonts = {
  "Baloo 2": baloo.className,
  Nunito: nunito.className,
};

export type ProjectFont = keyof typeof projectFonts;

export function fontClass(family: ProjectFont) {
  return projectFonts[family];
}
