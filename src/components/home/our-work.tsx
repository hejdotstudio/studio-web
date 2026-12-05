import Link from "next/link";
import { Go } from "@/components/ui/go";
import { Rich, plain } from "@/components/ui/rich";
import { Shot } from "@/components/ui/shot";
import type { Project } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries";

/** One real project, shown like a product shot, with three short facts under it. */
export function OurWork({
  copy,
  project,
  readCase,
  href,
}: {
  copy: Dictionary["home"]["work"];
  project: Project;
  readCase: string;
  href: string;
}) {
  return (
    <section id="work" className="n-sec wrap">
      <div className="inner-w">
        <header className="n-head">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2 className="n-h2 disp rv">
            <Rich text={copy.title} />
          </h2>
          <p className="n-sub rv">{copy.sub}</p>
        </header>
        <Link
          className="n-shot rv"
          href={href}
          aria-label={`${readCase}: ${plain(project.title)}`}
        >
          <span className="halo" aria-hidden />
          <Shot
            {...project.cover}
            alt={project.alts.cover}
            url={project.url.replace("https://", "")}
            sizes="(min-width: 1200px) 1100px, 100vw"
            ratio="16 / 9"
          />
        </Link>
        <dl className="n-facts rv">
          {project.facts.map((fact) => (
            <div key={fact.title}>
              <dt>{fact.title}</dt>
              <dd>{fact.body}</dd>
            </div>
          ))}
        </dl>
        <p className="n-more rv">
          <Go href={href}>{readCase}</Go>
        </p>
      </div>
    </section>
  );
}
