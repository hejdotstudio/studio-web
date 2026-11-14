import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { Placeholder } from "@/components/ui/placeholder";
import { SampleTag } from "@/components/ui/sample-tag";
import { getProject, getProjects, projectMeta } from "@/content/projects";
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
    title: project.client,
    description: project.summary,
    alternates: alternates(locale, `/work/${slug}`),
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/[lang]/work/[slug]">) {
  const { slug } = await params;
  const { dict, href } = await getI18n();
  const projects = getProjects(dict);
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  const meta = [
    { label: dict.caseStudy.client, value: project.client },
    { label: dict.caseStudy.year, value: project.year },
    { label: dict.caseStudy.services, value: project.services.join(", ") },
  ];

  const story = [
    { label: dict.caseStudy.challenge, body: project.challenge },
    { label: dict.caseStudy.approach, body: project.approach },
    { label: dict.caseStudy.outcome, body: project.outcome },
  ];

  return (
    <article>
      <header className="container-page pt-12 md:pt-20">
        <div className="flex items-center justify-between gap-4">
          <Link
            href={href("/work")}
            className="group label inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft
              aria-hidden
              className="size-3.5 transition-transform duration-300 ease-out-soft group-hover:-translate-x-1"
            />
            {dict.ui.allWork}
          </Link>
          {project.sample && <SampleTag className="text-ink-muted" />}
        </div>
        <h1 className="mt-8 max-w-[20ch] text-h1">{project.title}</h1>
        <dl className="mt-12 grid gap-6 sm:grid-cols-3 md:mt-16">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="label text-ink-muted">{item.label}</dt>
              <dd className="mt-2">{item.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="container-page mt-12 md:mt-16">
        <Placeholder
          caption={`${project.client} — ${dict.caseStudy.hero}`}
          art={project.art}
          src={project.image}
          ratio="16/10"
          sizes="100vw"
        />
      </div>

      <div className="container-page py-24 md:py-36">
        <div className="flex flex-col gap-16 md:gap-24">
          {story.map((block) => (
            <section
              key={block.label}
              className="reveal grid gap-6 md:grid-cols-12 md:gap-x-10"
            >
              <h2 className="label text-ink-muted md:col-span-3">
                {block.label}
              </h2>
              <p className="max-w-[40ch] text-[1.375rem] leading-snug tracking-[-0.01em] md:col-span-9 md:text-[1.75rem]">
                {block.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-24 grid gap-6 md:mt-36 md:grid-cols-2">
          <Placeholder
            caption={dict.caseStudy.detail}
            ratio="4/3"
            art={project.art === "phone" ? "phone" : "split"}
          />
          <Placeholder
            caption={dict.caseStudy.detail}
            ratio="4/3"
            art={project.art === "document" ? "document" : "browser"}
            variant="cobalt"
          />
        </div>

        <dl className="mt-24 grid gap-3 sm:grid-cols-3 md:mt-36">
          {project.results.map((result) => (
            <div
              key={result.label}
              className="flex flex-col-reverse pixel-corners-md bg-surface p-6 md:p-8"
            >
              <dt className="label mt-3 text-ink-muted">{result.label}</dt>
              <dd className="flex items-center gap-[0.25em] font-pixel text-h2 text-cobalt">
                {result.from && (
                  <>
                    {result.from}
                    <ArrowRight aria-hidden className="size-[0.75em]" />
                    <span className="sr-only">{dict.ui.to}</span>
                  </>
                )}
                {result.value}
              </dd>
            </div>
          ))}
        </dl>

        <Link
          href={href(`/work/${next.slug}`)}
          className="group mt-24 flex flex-col gap-3 md:mt-36"
        >
          <span className="label text-ink-muted">
            {dict.caseStudy.nextProject}
          </span>
          <span className="flex items-baseline justify-between gap-6 text-h2">
            <span className="decoration-2 underline-offset-[6px] group-hover:underline">
              {next.client}
            </span>
            <ArrowRight
              aria-hidden
              className="size-[0.9em] shrink-0 text-cobalt transition-transform duration-300 ease-out-soft motion-safe:group-hover:translate-x-2"
            />
          </span>
        </Link>
      </div>

      <CtaBand />
    </article>
  );
}
