// Team. Services, process, principles and FAQ copy live in src/i18n/dictionaries.

import type { Dictionary } from "@/i18n/dictionaries";

// Add `photo` (a path in /public) and drop `sample` once real.
// Work emails follow first.last@hej.studio — use `teamEmail()` rather than typing them out.
export type TeamMember = {
  /** Leave out for sample teammates; they show the dictionary's "Teammate" label. */
  name?: string;
  role: keyof Dictionary["roles"];
  photo?: string;
  sample?: boolean;
};

export function teamEmail(name: string) {
  const slug = (part: string) =>
    part
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z]/g, "");
  const parts = name.trim().split(/\s+/);
  return `${slug(parts[0])}.${slug(parts[parts.length - 1])}@hej.studio`;
}

export const team: TeamMember[] = [
  { name: "Viktor Čierňava", role: "founder" },
  { role: "design", sample: true },
  { role: "fullstack", sample: true },
  { role: "ai", sample: true },
];
