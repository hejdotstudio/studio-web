import type { Metadata } from "next";
import Image from "next/image";
import { FaqList } from "@/components/sections/faq-list";
import { Mail, Phone } from "@/components/ui/icons";
import { founder } from "@/content/studio";
import { site } from "@/content/site";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";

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
  const copy = dict.contact;

  return (
    <>
      {/* The sky again: who you're writing to on the left, the form on a white card, one
          question at a time. */}
      <section className="phead c-head">
        <div className="wrap c-in">
          <div className="c-intro">
            <p className="phead-label">({dict.nav.contact.toLowerCase()})</p>
            <h1 className="h1">{copy.title}</h1>
            <p className="lede">{copy.lede}</p>
            <div className="c-person">
              {founder.photo && (
                <Image
                  className="ava"
                  src={founder.photo}
                  alt=""
                  width={128}
                  height={128}
                />
              )}
              <div>
                <b>{founder.name}</b>
                <span>{dict.home.intro.role}</span>
              </div>
            </div>
            <div className="c-direct">
              <span>{copy.direct}</span>
              <div className="mail-pill">
                <a href={`mailto:${site.email.sales}`}>
                  <Mail />
                  {site.email.sales}
                </a>
                <CopyEmail
                  email={site.email.sales}
                  label={copy.copyEmail}
                  done={copy.copied}
                />
              </div>
              <a className="tel-pill" href={site.phone.href}>
                <Phone />
                {site.phone.display}
              </a>
            </div>
          </div>
          <div className="c-card" aria-label={copy.formLabel} role="group">
            <ContactForm copy={copy} />
          </div>
        </div>
      </section>

      <FaqList label={copy.faqLabel} items={copy.faq} />
    </>
  );
}
