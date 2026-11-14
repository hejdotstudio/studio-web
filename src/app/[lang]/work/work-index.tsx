"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { useState } from "react";
import { ProjectCard } from "@/components/sections/project-card";
import {
  categories,
  type Project,
  type ProjectCategory,
} from "@/content/projects";
import { useI18n } from "@/i18n/client";
import type { Dictionary } from "@/i18n/dictionaries";
import { plural } from "@/i18n/format";

type Filter = "all" | ProjectCategory;

type WorkIndexProps = {
  projects: (Project & { href: string })[];
  copy: Dictionary["work"] & {
    categories: Dictionary["categories"];
    viewCase: string;
  };
};

export function WorkIndex({ projects, copy }: WorkIndexProps) {
  const { locale } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: copy.all },
    ...categories.map((value) => ({ value, label: copy.categories[value] })),
  ];

  return (
    <div className="container-page">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <ToggleGroup
          value={[filter]}
          onValueChange={(value) =>
            setFilter((value[0] as Filter | undefined) ?? "all")
          }
          aria-label={copy.filterLabel}
          className="flex flex-wrap gap-1.5"
        >
          {filters.map((item) => (
            <Toggle
              key={item.value}
              value={item.value}
              className="label pixel-frame h-8 cursor-pointer px-3 text-ink-muted transition-colors duration-150 [--pixel-line:var(--color-line)] hover:text-ink hover:[--pixel-line:var(--color-ink-muted)] data-pressed:text-paper data-pressed:[--pixel-fill:var(--color-ink)] data-pressed:[--pixel-line:var(--color-ink)]"
            >
              {item.label}
              <span className="ml-1.5 opacity-60">
                {item.value === "all"
                  ? projects.length
                  : projects.filter((p) => p.category === item.value).length}
              </span>
            </Toggle>
          ))}
        </ToggleGroup>
        <p className="label text-ink-muted" aria-live="polite">
          {plural(locale, copy.showing, visible.length)}
        </p>
      </div>

      <div className="mt-12 grid gap-x-10 gap-y-16 md:mt-16 md:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard
            key={project.slug}
            heading="h2"
            project={project}
            href={project.href}
            categoryLabel={copy.categories[project.category]}
            cursorLabel={copy.viewCase}
          />
        ))}
      </div>
    </div>
  );
}
