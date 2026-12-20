import type { Metadata } from "next";
import { PageHead } from "@/components/sections/page-head";
import { headArt } from "@/content/art";
import { ProjectCard } from "@/components/sections/project-card";
import { Go } from "@/components/ui/go";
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

  return (
    <>
      <PageHead
        label={copy.label}
        title={copy.title}
        lede={copy.lede}
        art={headArt.work && { ...headArt.work, alt: copy.headAlt }}
      />
      <div className="sec">
        <div className="wrap work-list">
          {getProjects(dict).map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              href={href}
              cta={dict.ui.readCase}
              className="rv"
            />
          ))}
          <section className="next-you rv" aria-labelledby="next-you">
            <h2 id="next-you" className="h2">
              {copy.next.title}
            </h2>
            <p>{copy.next.body}</p>
            <Go href={href("/contact")}>{dict.ui.startProject}</Go>
          </section>
        </div>
      </div>
    </>
  );
}
