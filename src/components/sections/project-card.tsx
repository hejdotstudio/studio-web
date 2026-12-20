import Image from "next/image";
import Link from "next/link";
import { Clip } from "@/components/ui/clip";
import { Go } from "@/components/ui/go";
import type { Project } from "@/content/projects";

/**
 * A project: the live site playing in a rounded frame, then the name, a line, what we did
 * and the way in. `tag` names the card's place ("Latest project").
 */
export function ProjectCard({
  project,
  href,
  cta,
  tag,
  headingLevel = 2,
  className,
}: {
  project: Project;
  href: (path: string) => string;
  cta: string;
  tag?: string;
  headingLevel?: 2 | 3;
  className?: string;
}) {
  const to = href(`/work/${project.slug}`);
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className={["proj", className].filter(Boolean).join(" ")}>
      <Link className="proj-media" href={to} tabIndex={-1} aria-hidden>
        <Image
          src={project.cover.src}
          alt=""
          width={project.cover.width}
          height={project.cover.height}
          sizes="(min-width: 900px) 58vw, 100vw"
        />
        {project.clip && <Clip {...project.clip} className="proj-clip" />}
      </Link>
      <div className="proj-txt">
        {tag && <p className="proj-tag">{tag}</p>}
        <H className="proj-name">{project.title}</H>
        <p>{project.summary}</p>
        <ul className="chips">
          {project.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
        <Go href={to}>
          {cta} <span className="vh">{project.title}</span>
        </Go>
      </div>
    </article>
  );
}
