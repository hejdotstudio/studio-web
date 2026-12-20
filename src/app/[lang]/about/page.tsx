import type { Metadata } from "next";
import Image from "next/image";
import { Label } from "@/components/sections/label";
import { PageHead } from "@/components/sections/page-head";
import { Go } from "@/components/ui/go";
import { ScrollWords } from "@/components/ui/scroll-words";
import { headArt } from "@/content/art";
import { founder } from "@/content/studio";
import { twoDigits } from "@/i18n/format";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    title: dict.nav.about,
    description: dict.about.metaDescription,
    alternates: alternates(locale, "/about"),
  };
}

export default async function AboutPage() {
  const { dict, href } = await getI18n();
  const copy = dict.about;

  return (
    <>
      <PageHead
        label={copy.label}
        title={copy.title}
        lede={copy.lede}
        art={headArt.about && { ...headArt.about, alt: copy.alt }}
      />

      <section className="sec" aria-labelledby="founder">
        <div className="wrap founder">
          {founder.photo && (
            <Image
              className="founder-photo rv"
              src={founder.photo}
              alt={founder.name}
              width={800}
              height={1000}
              sizes="(min-width: 900px) 36vw, 90vw"
            />
          )}
          <div className="founder-txt rv">
            <h2 id="founder" className="h2">
              {copy.founder.title}
            </h2>
            <p className="lede">{copy.founder.body}</p>
            <div className="person">
              <div>
                <b>{founder.name}</b>
                <span>{copy.founder.role}</span>
              </div>
              <Go href={href("/contact")}>{copy.founder.cta}</Go>
            </div>
          </div>
        </div>
      </section>

      <section className="sec tinted" aria-labelledby="partner">
        <div className="wrap">
          <Label as="p">{copy.partner.label}</Label>
          <h2 id="partner" className="h2 sec-title">
            {copy.partner.title}
          </h2>
          <ol className="cols3">
            {copy.partner.items.map((item, i) => (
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

      <section className="sec" aria-labelledby="beliefs">
        <div className="wrap">
          <Label as="p">{copy.beliefs.label}</Label>
          <h2 id="beliefs" className="h2 sec-title">
            {copy.beliefs.title}
          </h2>
          <ol className="rows">
            {copy.beliefs.items.map((item, i) => (
              <li key={item.title} className="rv">
                <span aria-hidden>({twoDigits(i + 1)})</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec why-hej" aria-labelledby="why-hej">
        <div className="wrap">
          <Label id="why-hej">{copy.name.label}</Label>
          <ScrollWords className="statement" text={copy.name.body} />
        </div>
      </section>
    </>
  );
}
