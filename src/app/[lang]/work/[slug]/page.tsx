import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { CSSProperties } from "react";
import { GoArrow } from "@/components/ui/go";
import { Bag, Chart, Search, Zap } from "@/components/ui/icons";
import { Rich, plain } from "@/components/ui/rich";
import { Shot } from "@/components/ui/shot";
import { SubHero } from "@/components/ui/sub-hero";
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

// Icons for the "What changed" items, in order (they repeat after four).
const OUTCOME_ICONS = [Zap, Search, Bag, Chart];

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

  const facts = [
    { label: labels.facts.client, value: project.client },
    { label: labels.facts.year, value: project.year },
    { label: labels.facts.services, value: project.services.join(", ") },
    { label: labels.facts.platform, value: project.platform },
  ];

  return (
    <>
      <SubHero
        back={{ href: href("/work"), label: dict.ui.allWork }}
        title={project.title}
        lede={project.lede}
      />

      <section className="wrap">
        <div className="inner-w">
          <dl className="cs-facts rv">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
            <div>
              <dt>{labels.facts.live}</dt>
              <dd>
                <a
                  className="tl"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {domain} ↗
                </a>
              </dd>
            </div>
          </dl>
          <div className="n-shot rv">
            <span className="halo" aria-hidden />
            <Shot
              {...project.cover}
              alt={project.alts.cover}
              url={domain}
              sizes="(min-width: 1200px) 1100px, 100vw"
              ratio="16 / 9"
              priority
            />
          </div>
        </div>
      </section>

      <section className="cs-sec wrap">
        <div className="inner-w cs-split">
          <div className="cs-text rv">
            <span className="cs-chip">
              <b>01</b>
              {labels.challenge}
            </span>
            <h2 className="disp">
              <Rich text={project.challenge.title} />
            </h2>
            <p>{project.challenge.body}</p>
          </div>
        </div>
      </section>

      <section className="cs-sec wrap">
        <div className="inner-w cs-split">
          <div className="cs-text rv">
            <span className="cs-chip">
              <b>02</b>
              {labels.approach}
            </span>
            <h2 className="disp">
              <Rich text={project.approach.title} />
            </h2>
            <p>{project.approach.body}</p>
            <ul className="chips">
              {project.approach.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {project.gallery.length > 0 && (
        <section className="cs-sec wrap" aria-label={labels.gallery}>
          <div className="inner-w cs-gal">
            {project.gallery.map((shot, i) => (
              <div
                key={shot.src}
                className="cs-shot rv"
                style={{ "--dl": `${(i % 2) * 80}ms` } as CSSProperties}
              >
                <Shot
                  src={shot.src}
                  width={shot.width}
                  height={shot.height}
                  alt={project.alts.gallery[i]}
                  url={domain + (shot.path ?? "")}
                  sizes="(min-width: 900px) 580px, 100vw"
                  ratio="4 / 3"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="cs-sec wrap">
        <div className="inner-w cs-split">
          <div className="cs-text rv">
            <span className="cs-chip">
              <b>03</b>
              {labels.outcome}
            </span>
            <h2 className="disp">
              <Rich text={project.outcome.title} />
            </h2>
            <div className="n-six">
              {project.outcome.items.map((item, i) => {
                const Icon = OUTCOME_ICONS[i % OUTCOME_ICONS.length];
                return (
                  <div key={item.title} className="n-mini">
                    <Icon />
                    <h3 className="disp">{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                );
              })}
            </div>
            {/* Client quote: add when the client approves one. */}
          </div>
        </div>
      </section>

      {next && (
        <section className="cs-sec wrap">
          <div className="inner-w">
            <Link
              className="n-card cs-next hover-go rv"
              href={href(`/work/${next.slug}`)}
            >
              <span className="n-body">
                <span className="eyebrow">{labels.next}</span>
                <span className="disp cs-next-title">
                  <Rich text={next.title} />
                </span>
                <span className="cs-next-sum">{next.summary}</span>
              </span>
              <span className="go" aria-hidden>
                {dict.ui.readCase}
                <GoArrow />
              </span>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
