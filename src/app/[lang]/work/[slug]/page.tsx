import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Label } from "@/components/sections/label";
import { PageHead } from "@/components/sections/page-head";
import { brandStyle, ProjectCard } from "@/components/sections/project-card";
import { Clip } from "@/components/ui/clip";
import { Go } from "@/components/ui/go";
import { Phone } from "@/components/ui/phone";
import { plain } from "@/components/ui/rich";
import { fontClass } from "@/content/project-fonts";
import { getNextProject, getProject, projectMeta } from "@/content/projects";
import { founder } from "@/content/studio";
import { twoDigits } from "@/i18n/format";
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
  const { brand } = project;

  return (
    <div className="case-page" style={brandStyle(brand)}>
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

      <section className="sec case-about" aria-labelledby="about">
        <div className="wrap">
          <Label as="p">{labels.about}</Label>
          <div className="case-two">
            <h2 id="about" className="h2 rv">
              {project.challenge.title}
            </h2>
            <p className="case-body rv">{project.challenge.body}</p>
          </div>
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

      <section className="sec tinted case-brand" aria-labelledby="brand">
        <div className="wrap">
          <Label as="p">{labels.brand}</Label>
          <h2 id="brand" className="h2 case-brand-title rv">
            {project.look.title}
          </h2>
          <div className="case-brand-grid">
            <ul className="swatches" aria-label={labels.brand}>
              {brand.swatches.map((hex, i) => (
                <li
                  key={hex}
                  style={{ "--c": hex, "--i": i } as CSSProperties}
                  className={isLight(hex) ? "light" : undefined}
                >
                  <span>{hex}</span>
                </li>
              ))}
            </ul>
            <div className="specimens">
              <div className={`specimen rv ${fontClass(brand.fonts.headings)}`}>
                <p className="specimen-meta">
                  {labels.headings} <span>{brand.fonts.headings}</span>
                </p>
                <p className="specimen-aa" aria-hidden>
                  Aa
                </p>
                <p className="specimen-line">{project.look.sample}</p>
              </div>
              <div className={`specimen rv ${fontClass(brand.fonts.text)}`}>
                <p className="specimen-meta">
                  {labels.text} <span>{brand.fonts.text}</span>
                </p>
                <p className="specimen-aa" aria-hidden>
                  Aa
                </p>
                <p className="specimen-abc" aria-hidden>
                  AÁBCČDĎEÉĚFGHIÍJKLMNŇOÓPQRŘSŠTŤUÚŮVWXYÝZŽ
                  <br />
                  aábcčdďeéěfghiíjklmnňoópqrřsštťuúůvwxyýzž 0123456789
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {project.gallery.length > 0 && (
        <section className="sec case-web" aria-label={labels.web}>
          <div className="wrap">
            <Label as="p">{labels.web}</Label>
            <div className="case-shots">
              {project.gallery.map((shot, i) => (
                <figure key={shot.src} className="frame case-shot">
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
                      sizes="(min-width: 900px) 62vw, 94vw"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.phones.length > 0 && (
        <section className="case-mobile" aria-labelledby="mobile">
          <div className="wrap">
            <Label as="p">{labels.mobile}</Label>
            <div className="case-two">
              <h2 id="mobile" className="h2 rv">
                {project.approach.title}
              </h2>
              <p className="case-body rv">{project.approach.body}</p>
            </div>
            <div className="phones">
              {project.phones.map((shot, i) => (
                <Phone
                  key={shot.src}
                  {...shot}
                  alt={project.alts.phones[i]}
                  scroll
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="outcome" aria-labelledby="outcome">
        <div className="wrap">
          <Label id="outcome">{labels.outcome}</Label>
          <ol className="outcome-list">
            {project.outcome.map((line, i) => (
              <li key={line} className="rv">
                <span aria-hidden>({twoDigits(i + 1)})</span>
                {line}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec" aria-labelledby="case-contact">
        <div className="wrap">
          <Label as="p">{labels.contact.label}</Label>
          <div className="case-contact rv">
            <div>
              <h2 id="case-contact" className="h2">
                {labels.contact.title}
              </h2>
              <p>{labels.contact.body}</p>
              <Go href={href("/contact")} tone="sun">
                {dict.ui.startProject}
              </Go>
            </div>
            {founder.photo && (
              <figure>
                <Image
                  src={founder.photo}
                  alt={founder.name}
                  width={800}
                  height={1000}
                  sizes="(min-width: 800px) 22vw, 60vw"
                />
                <figcaption>
                  <b>{founder.name}</b>
                  {dict.about.founder.role}
                </figcaption>
              </figure>
            )}
          </div>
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
    </div>
  );
}

/** Whether a #rrggbb colour is light enough to want dark text on it. */
function isLight(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}
