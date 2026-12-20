import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqList } from "@/components/sections/faq-list";
import { Label } from "@/components/sections/label";
import { PageHead } from "@/components/sections/page-head";
import { headArt } from "@/content/art";
import { ProjectCard } from "@/components/sections/project-card";
import { Go } from "@/components/ui/go";
import { ArrowRight, Check } from "@/components/ui/icons";
import { getProject } from "@/content/projects";
import { getServices, isServiceSlug, serviceSlugs } from "@/content/services";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

// Every service page is prerendered, so letting navigation wait on params is fine.
export const instant = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, dict } = await getI18n();
  if (!isServiceSlug(slug)) return {};
  const service = dict.services.items[slug];
  return {
    title: service.name,
    description: service.lede,
    alternates: alternates(locale, `/services/${slug}`),
  };
}

export default async function ServicePage({
  params,
}: PageProps<"/[lang]/services/[slug]">) {
  const { slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  const { dict, href } = await getI18n();
  const copy = dict.services;
  const services = getServices(dict);
  const index = services.findIndex((s) => s.slug === slug);
  const service = services[index];
  const project = service.work
    .map((work) => getProject(dict, work))
    .find(Boolean);
  const contact = href(`/contact?service=${service.formChoice}`);

  return (
    <>
      <PageHead
        label={`(${String(index + 1).padStart(2, "0")}) ${service.name}`}
        title={service.title}
        lede={service.lede}
        art={headArt[slug] && { ...headArt[slug], alt: service.alt }}
      >
        <div className="acts">
          <Go href={contact} tone="sun">
            {service.cta}
          </Go>
          <Go href={href("/services")} tone="line">
            {dict.ui.allServices}
          </Go>
        </div>
      </PageHead>

      <section className="sec" aria-labelledby="includes">
        <div className="wrap split">
          <h2 id="includes" className="h2">
            {copy.includes}
          </h2>
          <ul className="checks">
            {service.includes.map((item) => (
              <li key={item} className="rv">
                <i aria-hidden>
                  <Check />
                </i>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec tinted" aria-labelledby="price">
        <div className="wrap split">
          <h2 id="price" className="h2">
            {copy.price}
          </h2>
          <div className="price rv">
            <p>{service.price}</p>
            <Go href={contact}>{service.cta}</Go>
          </div>
        </div>
      </section>

      {project && (
        <section className="sec" aria-labelledby="related">
          <div className="wrap">
            <Label id="related">{copy.related}</Label>
            <ProjectCard
              project={project}
              href={href}
              cta={dict.ui.readCase}
              headingLevel={3}
              className="rv"
            />
          </div>
        </section>
      )}

      <FaqList
        label={copy.faq}
        items={service.faq.map((i) => dict.contact.faq[i])}
      />

      <section className="sec others" aria-labelledby="others">
        <div className="wrap">
          <Label id="others">{copy.others}</Label>
          <ul className="other-list">
            {services
              .filter((other) => other.slug !== slug)
              .map((other) => (
                <li key={other.slug}>
                  <Link href={href(`/services/${other.slug}`)}>
                    <b>{other.name}</b>
                    <span>{other.short}</span>
                    <i aria-hidden>
                      <ArrowRight />
                    </i>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}
