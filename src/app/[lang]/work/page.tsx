import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { GoArrow } from "@/components/ui/go";
import { Rich } from "@/components/ui/rich";
import { SubHero } from "@/components/ui/sub-hero";
import { ProjectCard } from "@/components/work/project-card";
import { getProjects } from "@/content/projects";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    title: dict.nav.work,
    description: dict.work.metaDescription,
    alternates: alternates(locale, "/work"),
  };
}

export default async function WorkPage() {
  const { dict, href } = await getI18n();
  const copy = dict.work;
  const projects = getProjects(dict);
  // One project sits beside the "could be next" card. With more, they fill a two-column
  // grid (newest first) that ends with that card; the newest spans both columns when the
  // count would otherwise leave a gap.
  const single = projects.length === 1;
  const wideFirst = !single && (projects.length + 1) % 2 === 1;

  return (
    <>
      <SubHero kicker={copy.eyebrow} title={copy.title} lede={copy.lede} />

      <section className="wrap">
        <div className={`inner-w ${single ? "w-grid" : "w-list"}`}>
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              href={href(`/work/${project.slug}`)}
              label={
                project.featured
                  ? `${copy.featured} · ${project.year}`
                  : project.year
              }
              readCase={dict.ui.readCase}
              wide={wideFirst && i === 0}
              priority={i === 0}
              delay={(i % 2) * 80}
            />
          ))}

          <Link
            className="w-next hover-go rv"
            href={href("/contact")}
            style={{ "--dl": "80ms" } as CSSProperties}
          >
            <h2 className="disp">
              <Rich text={copy.next.title} />
            </h2>
            <p>{copy.next.body}</p>
            <span
              className="go light"
              aria-hidden
              data-label={dict.ui.startProject}
            >
              {dict.ui.startProject}
              <GoArrow />
            </span>
          </Link>
        </div>
      </section>

      <section className="n-sec wrap">
        <div className="inner-w">
          <header className="n-head left">
            <span className="eyebrow">{copy.process.eyebrow}</span>
            <h2 className="n-h2 disp rv">
              <Rich text={copy.process.title} />
            </h2>
            <p className="n-sub rv">{copy.process.sub}</p>
          </header>
          <ol className="steps" style={{ "--n": 3 } as CSSProperties}>
            {copy.process.steps.map((step, i) => (
              <li
                key={step.title}
                className="rv"
                style={{ "--i": i, "--dl": `${i * 80}ms` } as CSSProperties}
              >
                <h3 className="disp">{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
