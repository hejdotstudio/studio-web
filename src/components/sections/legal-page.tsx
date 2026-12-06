import { Glide } from "@/components/ui/glide";
import { SubHero } from "@/components/ui/sub-hero";
import { fillLegal, getLegal, type LegalBlock } from "@/content/legal";
import { company } from "@/content/site";
import { localeTags } from "@/i18n/config";
import { fill } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

/**
 * A legal document: sections with an "On this page" index that stays in view on larger
 * screens. Text lives in src/content/legal; company details in site.ts.
 */
export async function LegalPage({ doc }: { doc: "privacy" | "terms" }) {
  const { locale, dict } = await getI18n();
  const { title, intro, sections } = getLegal(locale, doc);
  const updated = new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "long",
  }).format(new Date(`${company.legalUpdated}T12:00:00Z`));
  const id = (section: (typeof sections)[number], i: number) =>
    section.id ?? `section-${i + 1}`;

  return (
    <>
      <SubHero kicker={dict.legal.label} title={title} lede={fillLegal(intro)}>
        <p className="legal-meta mono intro">
          {fill(dict.legal.updated, updated)}
        </p>
      </SubHero>

      <section className="wrap legal">
        <div className="inner-w legal-grid">
          <nav className="toc" aria-label={dict.legal.contents}>
            <span className="eyebrow">{dict.legal.contents}</span>
            <Glide as="ol">
              {sections.map((section, i) => (
                <li key={section.heading}>
                  <a href={`#${id(section, i)}`}>{section.heading}</a>
                </li>
              ))}
            </Glide>
          </nav>
          <div className="legal-body">
            {sections.map((section, i) => (
              <section key={section.heading} id={id(section, i)}>
                <h2 className="disp">{section.heading}</h2>
                {section.blocks.map((block, j) => (
                  <Block key={j} block={block} />
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p>{linkEmail(fillLegal(block))}</p>;
  return (
    <ul>
      {block.list.map((item) => (
        <li key={item}>{fillLegal(item)}</li>
      ))}
    </ul>
  );
}

/** Turns email addresses in a sentence into mailto links. */
function linkEmail(text: string) {
  return text.split(/(\S+@\S+\.[a-z]+)/).map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} className="tl" href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}
