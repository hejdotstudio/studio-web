import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/ui/section";
import { getProjects } from "@/content/projects";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { WorkIndex } from "./work-index";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    title: dict.work.label,
    description: dict.work.metaDescription,
    alternates: alternates(locale, "/work"),
  };
}

export default async function WorkPage() {
  const { dict, href } = await getI18n();
  const projects = getProjects(dict).map((project) => ({
    ...project,
    href: href(`/work/${project.slug}`),
  }));

  return (
    <>
      <PageHeader
        label={dict.work.label}
        title={dict.work.title}
        intro={dict.work.intro}
      />
      <WorkIndex
        projects={projects}
        copy={{
          ...dict.work,
          categories: dict.categories,
          viewCase: dict.ui.viewCase,
        }}
      />
      <div className="mt-24 md:mt-36">
        <CtaBand />
      </div>
    </>
  );
}
