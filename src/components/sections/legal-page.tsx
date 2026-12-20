import { fillLegal, getLegal, type LegalBlock } from "@/content/legal";
import { company } from "@/content/site";
import { localeTags } from "@/i18n/config";
import { fill } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import { PageHead } from "./page-head";

/** A legal document: the sky head, then the text with its contents alongside. */
export async function LegalPage({ doc }: { doc: "privacy" }) {
  const { locale, dict } = await getI18n();
  const legal = getLegal(locale, doc);
  const updated = new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(company.legalUpdated));
  const sections = legal.sections.map((section, i) => ({
    ...section,
    id: section.id ?? `section-${i + 1}`,
  }));

  return (
    <>
      <PageHead title={legal.title} lede={fillLegal(legal.intro)}>
        <p className="phead-meta">{fill(dict.legal.updated, updated)}</p>
      </PageHead>
      <div className="sec">
        <div className="wrap legal">
          <nav className="legal-toc" aria-label={dict.legal.contents}>
            <p>{dict.legal.contents}</p>
            <ol>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="prose">
            {sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.heading}</h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p>{linkify(fillLegal(block))}</p>;
  return (
    <ul>
      {block.list.map((item) => (
        <li key={item}>{linkify(fillLegal(item))}</li>
      ))}
    </ul>
  );
}

/** Turns email addresses in legal text into mailto links. */
function linkify(text: string) {
  const parts = text.split(/([\w.+-]+@[\w-]+\.[\w.]+)/g);
  return parts.map((part, i) =>
    i % 2 ? (
      <a key={i} href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}
