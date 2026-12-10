import Link from "next/link";
import type { CSSProperties } from "react";
import { GoArrow } from "@/components/ui/go";
import { Rich, plain } from "@/components/ui/rich";
import { Shot } from "@/components/ui/shot";
import type { Project } from "@/content/projects";

/**
 * A project on the Work page: its cover in a browser frame on the soft surface, then the
 * title, summary, the services in one plain line and "Read the case study".
 */
export function ProjectCard({
  project,
  href,
  readCase,
  wide,
  priority,
  delay = 0,
}: {
  project: Project;
  href: string;
  readCase: string;
  /** Spans both columns of the Work grid. */
  wide?: boolean;
  priority?: boolean;
  delay?: number;
}) {
  return (
    <Link
      className={`n-card w-feat hover-go rv${wide ? " w-wide" : ""}`}
      href={href}
      aria-label={`${readCase}: ${plain(project.title)}`}
      style={delay ? ({ "--dl": `${delay}ms` } as CSSProperties) : undefined}
    >
      <span className="n-vis">
        <Shot
          {...project.cover}
          alt={project.alts.cover}
          url={project.url.replace("https://", "")}
          sizes={
            wide
              ? "(min-width: 1000px) 1100px, 100vw"
              : "(min-width: 1000px) 600px, 100vw"
          }
          ratio="16 / 10"
          priority={priority}
        />
      </span>
      <span className="n-body">
        <span>
          <h2 className="disp">
            <Rich text={project.title} />
          </h2>
          <p>{project.summary}</p>
          <span className="w-services">{project.services.join(", ")}</span>
        </span>
        <span className="go" aria-hidden>
          {readCase}
          <GoArrow />
        </span>
      </span>
    </Link>
  );
}
