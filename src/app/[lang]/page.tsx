import type { CSSProperties } from "react";
import { Shelf } from "@/components/home/shelf";
import { ArrowUpRight } from "@/components/ui/icons";
import { serviceMeta } from "@/content/services";
import { site } from "@/content/site";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

// One quiet page: who we are in a sentence, what we do as a shelf of tabs (with starting
// prices), then how we work and how to reach us.
export default async function Home() {
  const { dict } = await getI18n();
  const items = serviceMeta.map((meta, i) => ({
    ...meta,
    ...dict.services[i],
  }));

  return (
    <div className="container-page">
      <h1 className="intro mt-16 text-display font-medium text-balance md:mt-24">
        {dict.home.intro}{" "}
        <span className="text-ink-muted">{dict.home.introMuted}</span>
      </h1>

      <div className="intro mt-14 md:mt-20" style={stagger(1)}>
        <Shelf items={items} label={dict.ui.shelf} from={dict.ui.from} />
      </div>

      <section id="about" className="mt-28 scroll-mt-8 md:mt-40">
        <h2 className="max-w-[32ch] text-title font-medium">
          {dict.home.about}{" "}
          <span className="text-ink-muted">{dict.home.aboutMuted}</span>
        </h2>

        <p className="label mt-16 text-ink-muted md:mt-20">
          {dict.home.process}
        </p>
        <ol className="mt-8 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {dict.process.map((step, i) => (
            <li
              key={step.title}
              className={cn(
                "border-line sm:border-l sm:px-5 lg:px-6",
                i % 2 === 0 && "sm:max-lg:border-l-0 sm:max-lg:pl-0",
                i === 0 && "lg:border-l-0 lg:pl-0",
              )}
            >
              <p className="label text-ink-muted">
                {String(i + 1).padStart(2, "0")} · {step.duration}
              </p>
              <p className="mt-4 text-xl font-medium tracking-[-0.02em]">
                {step.title}
              </p>
              <p className="mt-2 max-w-[40ch] text-ink-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col gap-8 rounded-[1.75rem] bg-surface px-5 py-7 md:mt-20 md:flex-row md:items-end md:justify-between md:p-10">
          <div>
            <p className="label text-ink-muted">{dict.ui.sayHej}</p>
            <p className="mt-3 max-w-[24ch] text-heading font-medium text-balance">
              {dict.home.contact}
            </p>
            <p className="mt-3 max-w-[48ch] text-ink-muted">
              {dict.home.reply}
            </p>
          </div>
          <a
            href={`mailto:${site.email.sales}`}
            className="pill self-start md:self-auto"
          >
            {site.email.sales}
            <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
