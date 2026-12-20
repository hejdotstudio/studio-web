import type { Metadata } from "next";
import { FaqList } from "@/components/sections/faq-list";
import { Label } from "@/components/sections/label";
import { PageHead } from "@/components/sections/page-head";
import { Process } from "@/components/sections/process";
import { ServicePanels } from "@/components/sections/service-panels";
import { Go } from "@/components/ui/go";
import { headArt } from "@/content/art";
import { getServices } from "@/content/services";
import { twoDigits } from "@/i18n/format";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    title: dict.nav.services,
    description: dict.services.metaDescription,
    alternates: alternates(locale, "/services"),
  };
}

export default async function ServicesPage() {
  const { dict, href } = await getI18n();
  const copy = dict.services;

  return (
    <>
      <PageHead
        label={copy.label}
        title={copy.title}
        lede={copy.lede}
        art={headArt.services && { ...headArt.services, alt: copy.headAlt }}
      >
        <div className="acts">
          <Go href={href("/contact")} tone="sun">
            {dict.ui.startProject}
          </Go>
        </div>
      </PageHead>

      <section className="services-list" aria-label={dict.nav.services}>
        <ServicePanels
          services={getServices(dict)}
          href={href}
          more={copy.more}
          headingLevel={2}
        />
      </section>

      <section className="sec" aria-labelledby="pricing">
        <div className="wrap">
          <Label as="p">{copy.pricing.label}</Label>
          <h2 id="pricing" className="h2 sec-title">
            {copy.pricing.title}
          </h2>
          <ol className="cols3">
            {copy.pricing.items.map((item, i) => (
              <li key={item.title} className="rv">
                <span className="col-n" aria-hidden>
                  ({twoDigits(i + 1)})
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Process copy={dict.home.process} />

      <section className="sec" aria-labelledby="audit">
        <div className="wrap">
          <div className="audit rv">
            <h2 id="audit" className="h2">
              {copy.audit.title}
            </h2>
            <div>
              <p>{copy.audit.body}</p>
              <Go href={href("/contact?service=audit")}>{copy.audit.cta}</Go>
            </div>
          </div>
        </div>
      </section>

      <FaqList label={copy.faq} items={dict.contact.faq} />
    </>
  );
}
