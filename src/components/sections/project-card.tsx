import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Clip } from "@/components/ui/clip";
import { Go } from "@/components/ui/go";
import type { Project } from "@/content/projects";

/** The client's colours as custom properties, for anything that wears them. */
export function brandStyle(brand: Project["brand"]) {
  return {
    "--brand": brand.ink,
    "--brand-tint": brand.tint,
    "--brand-warm": brand.warm,
  } as CSSProperties;
}

/**
 * A project: its site playing in a browser on the client's own colour with the phone
 * version beside it, then the name, a line, what we did and the way in. `tag` names the
 * card's place ("Latest project").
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
    <article
      className={["proj", className].filter(Boolean).join(" ")}
      style={brandStyle(project.brand)}
    >
      <ProjectStage project={project} href={to} />
      <div className="proj-txt">
        {tag && <p className="proj-tag">{tag}</p>}
        <H className="proj-name">{project.title}</H>
        <p>{project.summary}</p>
        <ul className="chips">
          {project.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
        <Go href={to} label={cta}>
          {cta} <span className="vh">{project.title}</span>
        </Go>
      </div>
    </article>
  );
}

/** The picture half of a project card: browser and phone on the client's colour. */
export function ProjectStage({
  project,
  href,
  sizes = "(min-width: 900px) 50vw, 90vw",
}: {
  project: Project;
  href: string;
  sizes?: string;
}) {
  return (
    <Link className="proj-media" href={href} tabIndex={-1} aria-hidden>
      <span className="proj-frame">
        <Image
          src={project.cover.src}
          alt=""
          width={project.cover.width}
          height={project.cover.height}
          sizes={sizes}
        />
        {project.clip && <Clip {...project.clip} className="proj-clip" />}
      </span>
      {project.phoneCover && (
        <span className="proj-phone">
          <Image
            src={project.phoneCover.src}
            alt=""
            width={project.phoneCover.width}
            height={project.phoneCover.height}
            sizes="(min-width: 900px) 14vw, 26vw"
          />
        </span>
      )}
    </Link>
  );
}
