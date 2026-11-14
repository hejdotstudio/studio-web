import Link from "next/link";
import { Placeholder } from "@/components/ui/placeholder";
import { SampleTag } from "@/components/ui/sample-tag";
import { tagClasses } from "@/components/ui/tag";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

type ProjectCardProps = {
  project: Project;
  /** The localized case-study URL. */
  href: string;
  categoryLabel: string;
  cursorLabel: string;
  priority?: "large";
  /** h2 where the cards are the page's top-level content (the work index), h3 inside a section. */
  heading?: "h2" | "h3";
};

/** Rendered from both Server (home) and Client (work filter) components, so it takes copy as props. */
export function ProjectCard({
  project,
  href,
  categoryLabel,
  cursorLabel,
  priority,
  heading: Heading = "h3",
}: ProjectCardProps) {
  return (
    <Link
      href={href}
      className="group reveal block rounded-md"
      data-cursor={cursorLabel}
    >
      <Placeholder
        caption={project.client}
        art={project.art}
        src={project.image}
        ratio={priority === "large" ? "16/10" : "4/3"}
      />
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <Heading className="text-h3 decoration-1 underline-offset-4 group-hover:underline">
          {project.client}
        </Heading>
        <span className="label flex items-center gap-2 text-ink-muted">
          {project.sample && <SampleTag />}
          {project.year}
        </span>
      </div>
      <p className="mt-2 max-w-[48ch] text-ink-muted">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        <li className={cn(tagClasses, "pixel-corners bg-surface text-ink")}>
          {categoryLabel}
        </li>
        {project.services.slice(0, 2).map((service) => (
          <li
            key={service}
            className={cn(
              tagClasses,
              "pixel-frame text-ink-muted [--pixel-line:var(--color-line)]",
            )}
          >
            {service}
          </li>
        ))}
      </ul>
    </Link>
  );
}
