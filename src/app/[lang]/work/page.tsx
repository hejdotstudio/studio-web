import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import { PageHead } from "@/components/sections/page-head";
import { headArt } from "@/content/art";
import { brandStyle, ProjectStage } from "@/components/sections/project-card";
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
        <ul className="wrap cases" role="list">
          {getProjects(dict).map((project) => {
            const to = href(`/work/${project.slug}`);
            return (
              <li
                key={project.slug}
                className="case rv"
                style={brandStyle(project.brand)}
              >
                <ProjectStage project={project} href={to} />
                <Link className="case-name" href={to}>
                  <i aria-hidden>
                    <ArrowRight />
                  </i>
                  <span>
                    <b>{project.title}</b>
                    <small>{project.services.join(" / ")}</small>
                  </span>
                </Link>
              </li>
            );
          })}
          <li className="case case-you rv">
            <Link
              className="case-you-art"
              href={href("/contact")}
              tabIndex={-1}
            >
              <Image
                src="/art/next-you.jpg"
                alt=""
                width={1200}
                height={1500}
                sizes="(min-width: 900px) 46vw, 90vw"
              />
            </Link>
            <div className="case-you-txt">
              <h2 className="h2">{copy.next.title}</h2>
              <p>{copy.next.body}</p>
              <Go href={href("/contact")} tone="sun">
                {dict.ui.startProject}
              </Go>
            </div>
          </li>
        </ul>
      </div>
    </>
  );
}
