import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Label } from "@/components/sections/label";
import { PageHead } from "@/components/sections/page-head";
import { ProjectCard } from "@/components/sections/project-card";
import { Clip } from "@/components/ui/clip";
import { Go } from "@/components/ui/go";
import { plain } from "@/components/ui/rich";
import { getNextProject, getProject, projectMeta } from "@/content/projects";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

// Every case study is prerendered, so letting navigation wait on params is fine.
export const instant = false;

export function generateStaticParams() {
  return projectMeta.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, dict } = await getI18n();
  const project = getProject(dict, slug);
  if (!project) return {};
  return {
    title: plain(project.title),
    description: project.summary,
    alternates: alternates(locale, `/work/${slug}`),
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/[lang]/work/[slug]">) {
  const { slug } = await params;
  const { dict, href } = await getI18n();
  const project = getProject(dict, slug);
  if (!project) notFound();
  const next = getNextProject(dict, slug);
  const labels = dict.caseStudy;
  const domain = project.url.replace("https://", "");
  const chapters = [project.challenge.title, project.approach.title];

  return (
    <>
      <PageHead
        label={dict.work.label}
        title={project.title}
        lede={project.lede}
      >
        <dl className="case-facts">
          <div>
            <dt>{labels.client}</dt>
            <dd>{project.client}</dd>
          </div>
          <div>
            <dt>{labels.year}</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>{labels.services}</dt>
            <dd>{project.services.join(", ")}</dd>
          </div>
          <div>
            <dt>{labels.platform}</dt>
            <dd>{project.platform}</dd>
          </div>
        </dl>
        <div className="acts">
          <Go href={project.url} tone="sun" external>
            {labels.visit}
          </Go>
        </div>
      </PageHead>

      <div className="wrap case-cover">
        <figure className="frame">
          <div className="frame-bar" aria-hidden>
            <i />
            <i />
            <i />
            <span>{domain}</span>
          </div>
          <div className="frame-shot">
            <Image
              src={project.cover.src}
              alt={project.alts.cover}
              width={project.cover.width}
              height={project.cover.height}
              sizes="(min-width: 1320px) 1224px, 94vw"
              loading="eager"
              fetchPriority="high"
            />
            {project.clip && <Clip {...project.clip} className="frame-clip" />}
          </div>
        </figure>
      </div>

      <section className="sec" aria-label={project.title}>
        <div className="wrap">
          <ul className="fact-cards">
            {project.facts.map((fact) => (
              <li key={fact.title} className="rv">
                <b>{fact.title}</b>
                <span>{fact.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {project.gallery.map((shot, i) => (
        <section
          key={shot.src}
          className={i % 2 ? "sec chapter flip" : "sec chapter"}
        >
          <div className="wrap chapter-in">
            <h2 className="h2 rv">{chapters[i] ?? ""}</h2>
            <figure className="frame rv">
              <div className="frame-bar" aria-hidden>
                <i />
                <i />
                <i />
                <span>
                  {domain}
                  {shot.path ?? ""}
                </span>
              </div>
              <div className="frame-shot">
                <Image
                  src={shot.src}
                  alt={project.alts.gallery[i]}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 900px) 58vw, 94vw"
                />
              </div>
            </figure>
          </div>
        </section>
      ))}

      <section className="outcome" aria-labelledby="outcome">
        <div className="wrap">
          <Label id="outcome">{labels.outcome}</Label>
          <ol className="outcome-list">
            {project.outcome.map((line, i) => (
              <li key={line} className="rv">
                <span aria-hidden>({String(i + 1).padStart(2, "0")})</span>
                {line}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {next && (
        <section className="sec" aria-labelledby="next">
          <div className="wrap">
            <Label id="next">{labels.next}</Label>
            <ProjectCard
              project={next}
              href={href}
              cta={dict.ui.readCase}
              headingLevel={3}
            />
          </div>
        </section>
      )}
    </>
  );
}
