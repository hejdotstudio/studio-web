import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Go } from "@/components/ui/go";
import { SubHero } from "@/components/ui/sub-hero";
import { founder } from "@/content/studio";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { Words } from "@/components/ui/words";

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
      <SubHero title={copy.title} lede={copy.lede} />

      {/* The founder. */}
      <section className="n-sec wrap">
        <div className="inner-w">
          <article className="n-card ab-founder rv">
            {founder.photo ? (
              <div className="n-vis photo">
                <Image
                  src={founder.photo}
                  alt={founder.name}
                  fill
                  sizes="(min-width: 900px) 380px, 100vw"
                />
              </div>
            ) : (
              <div className="n-vis">
                <span className="monogram" aria-hidden>
                  {founder.initials}
                </span>
              </div>
            )}
            <div className="n-body">
              <h2 className="disp">{founder.name}</h2>
              <p className="role">{copy.founder.role}</p>
              {copy.founder.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <Go href={href("/contact")}>{copy.founder.cta}</Go>
            </div>
          </article>
        </div>
      </section>

      {/* How a partnership runs: four steps along a line. */}
      <section className="wrap">
        <div className="inner-w">
          <header className="n-head left">
            <h2 className="n-h2 disp rv words">
              <Words text={copy.timeline.title} />
            </h2>
            <p className="n-sub rv">{copy.timeline.sub}</p>
          </header>
          <ol className="steps" style={{ "--n": 4 } as CSSProperties}>
            {copy.timeline.steps.map((step, i) => (
              <li
                key={step.title}
                className="rv"
                style={{ "--i": i, "--dl": `${i * 80}ms` } as CSSProperties}
              >
                <h3 className="disp">{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we believe. */}
      <section className="n-sec wrap">
        <div className="inner-w">
          <header className="n-head left">
            <h2 className="n-h2 disp rv words">
              <Words text={copy.beliefs.title} />
            </h2>
          </header>
          <ul className="promises">
            {copy.beliefs.items.map((item, i) => (
              <li
                key={item.title}
                className="rv"
                style={{ "--dl": `${i * 80}ms` } as CSSProperties}
              >
                <h3 className="disp">{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The name. */}
      <section className="ab-name wrap" style={{ paddingTop: 0 }}>
        <div className="inner-w">
          <p className="disp rv words">
            <Words text={copy.name.text} />
          </p>
        </div>
      </section>
    </>
  );
}
