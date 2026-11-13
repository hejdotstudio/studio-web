import type { Metadata } from "next";
import { Accordion } from "@/components/ui/accordion";
import { site } from "@/content/site";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { ContactForm } from "./contact-form";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    title: dict.nav.contact,
    description: dict.contact.metaDescription,
    alternates: alternates(locale, "/contact"),
  };
}

export default async function ContactPage() {
  const { dict } = await getI18n();

  return (
    <div className="on-cobalt bg-cobalt text-cream">
      <div className="container-page pt-16 pb-24 md:pt-28 md:pb-36">
        <p className="label text-cobalt-muted">{dict.contact.label}</p>
        <h1 className="mt-6 max-w-[16ch] text-h1">{dict.contact.title}</h1>
        <p className="mt-8 max-w-[52ch] text-lead text-cobalt-muted">
          {dict.contact.intro}{" "}
          <a
            href={`mailto:${site.email.sales}`}
            className="text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
          >
            {site.email.sales}
          </a>
          .
        </p>

        <div className="mt-16 md:mt-24">
          <ContactForm copy={dict.contact} />
        </div>

        <section className="mt-24 grid gap-8 md:mt-36 md:grid-cols-12 md:gap-x-10">
          <h2 className="label text-cobalt-muted md:col-span-4">
            {dict.contact.faqTitle}
          </h2>
          <div className="md:col-span-8">
            <Accordion
              tone="cobalt"
              items={dict.faq.map((item) => ({
                title: item.question,
                content: item.answer,
              }))}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
