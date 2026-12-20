import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqList } from "@/components/sections/faq-list";
import { Label } from "@/components/sections/label";
import { PageHead } from "@/components/sections/page-head";
import { Process } from "@/components/sections/process";
import { ProjectCard } from "@/components/sections/project-card";
import { Go } from "@/components/ui/go";
import { ArrowRight } from "@/components/ui/icons";
import { ScrollWords } from "@/components/ui/scroll-words";
import { headArt } from "@/content/art";
import { getProject } from "@/content/projects";
import { getServices, isServiceSlug, serviceSlugs } from "@/content/services";
import { twoDigits } from "@/i18n/format";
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
        label={`(${twoDigits(index + 1)}) ${service.name}`}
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

      <section className={`gets t${index}`} aria-labelledby="includes">
        <div className="wrap">
          <div className="gets-head">
            <h2 id="includes" className="h2">
              {copy.includes}
            </h2>
            <p className="gets-short">{service.short}</p>
          </div>
          <ul className={`gets-grid n${service.includes.length}`}>
            {service.includes.map((item, i) => (
              <li key={item} className="get rv">
                <span className="get-n" aria-hidden>
                  {twoDigits(i + 1)}
                </span>
                {service.art[i] && (
                  <Image
                    className="get-art"
                    src={`/art/gets/${service.art[i]}.webp`}
                    alt=""
                    width={1200}
                    height={800}
                    sizes="(min-width: 900px) 46vw, (min-width: 560px) 50vw, 100vw"
                  />
                )}
                <h3>{item}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="price-band" aria-labelledby="price">
        <div className="wrap">
          <Label id="price">{copy.price}</Label>
          <ScrollWords className="price-say" text={service.price} />
          <Go href={contact} tone="sun">
            {service.cta}
          </Go>
        </div>
      </section>

      <Process copy={dict.home.process} />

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
          <ul className="other-cards">
            {services.map((other, i) =>
              other.slug === slug ? null : (
                <li key={other.slug} className="rv">
                  <Link href={href(`/services/${other.slug}`)}>
                    <span className="other-art">
                      <Image
                        src={`/art/${other.slug}.jpg`}
                        alt=""
                        width={1440}
                        height={1800}
                        sizes="(min-width: 800px) 30vw, 92vw"
                      />
                    </span>
                    <span className="other-n" aria-hidden>
                      ({twoDigits(i + 1)})
                    </span>
                    <b>
                      {other.name}
                      <i aria-hidden>
                        <ArrowRight />
                      </i>
                    </b>
                    <span className="other-short">{other.short}</span>
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
      </section>
    </>
  );
}
