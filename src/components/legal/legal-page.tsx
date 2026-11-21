import { SampleTag } from "@/components/ui/sample-tag";
import { fillLegal, getLegal, type LegalBlock } from "@/content/legal";
import { company } from "@/content/site";
import { localeTags } from "@/i18n/config";
import { fill } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

/**
 * A legal document: numbered sections with an "On this page" index that stays in view
 * on larger screens. Text lives in src/content/legal; company details in site.ts.
 */
export async function LegalPage({ doc }: { doc: "privacy" | "terms" }) {
  const { locale, dict } = await getI18n();
  const { title, intro, sections } = getLegal(locale, doc);
  const updated = new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "long",
  }).format(new Date(`${company.legalUpdated}T12:00:00Z`));

  return (
    <>
      <header className="container-page mt-20 md:mt-28">
        <p className="label text-ink-muted">{dict.legal.label}</p>
        <h1 className="mt-4 text-title font-medium">{title}</h1>
        <p className="mt-4 max-w-[60ch] text-lg text-ink-muted">
          {fillLegal(intro)}
        </p>
      </header>

      <div className="container-page mt-12">
        <p className="label flex flex-wrap items-center gap-3 text-ink-muted">
          {fill(dict.legal.updated, updated)}
          {company.sample && <SampleTag />}
        </p>

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-x-10">
          <nav
            aria-label={dict.legal.contents}
            className="md:col-span-4 lg:col-span-3"
          >
            <div className="md:sticky md:top-28">
              <p className="label text-ink-muted">{dict.legal.contents}</p>
              <ol className="mt-4 flex flex-col gap-2 text-[0.9375rem]">
                {sections.map((section, i) => (
                  <li key={section.heading} className="flex gap-3">
                    <span className="label w-6 shrink-0 pt-0.5 text-ink-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={`#${section.id ?? `section-${i + 1}`}`}
                      className="text-ink transition-colors hover:text-cobalt"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="flex flex-col gap-12 md:col-span-8 lg:col-span-7 lg:col-start-5">
            {sections.map((section, i) => (
              <section
                key={section.heading}
                id={section.id ?? `section-${i + 1}`}
                className="scroll-mt-28"
              >
                <h2 className="flex gap-4 text-heading font-medium">
                  <span className="label w-6 shrink-0 pt-1.5 text-ink-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {section.heading}
                </h2>
                <div className="mt-4 flex flex-col gap-4 pl-10 text-ink-muted">
                  {section.blocks.map((block, j) => (
                    <Block key={j} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string")
    return <p className="max-w-[65ch]">{linkEmail(fillLegal(block))}</p>;
  return (
    <ul className="flex max-w-[65ch] flex-col gap-2">
      {block.list.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden
            className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-cobalt"
          />
          {fillLegal(item)}
        </li>
      ))}
    </ul>
  );
}

/** Turns email addresses in a sentence into mailto links. */
function linkEmail(text: string) {
  return text.split(/(\S+@\S+\.[a-z]+)/).map((part, i) =>
    i % 2 === 1 ? (
      <a
        key={i}
        href={`mailto:${part}`}
        className="text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}
