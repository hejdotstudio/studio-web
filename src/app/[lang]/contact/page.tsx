import type { Metadata } from "next";
import { Mail } from "@/components/ui/icons";
import { site } from "@/content/site";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";
import { FaqItem } from "./faq";
import { Words } from "@/components/ui/words";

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
    <section className="c-page wrap">
      <div className="inner-w c-grid">
        <div>
          <h1
            className="c-h1 disp intro words"
            style={{ "--dl": "120ms" } as React.CSSProperties}
          >
            <Words text={copy.title} />
          </h1>
          <p
            className="c-lede intro"
            style={{ "--dl": "240ms" } as React.CSSProperties}
          >
            {copy.lede}
          </p>
          <div
            className="mail-pill intro"
            style={{ "--dl": "320ms" } as React.CSSProperties}
          >
            <a className="mp-main" href={`mailto:${site.email.sales}`}>
              <span className="mp-ic" aria-hidden>
                <Mail />
              </span>
              {site.email.sales}
            </a>
            <CopyEmail
              email={site.email.sales}
              label={copy.copyEmail}
              done={copy.copied}
            />
          </div>
        </div>
        <div
          className="intro c-side"
          style={{ "--dl": "200ms" } as React.CSSProperties}
        >
          <ContactForm copy={copy} />
        </div>
        <div className="c-faq rv">
          <span className="eyebrow">{copy.faqLabel}</span>
          {copy.faq.map((item) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
