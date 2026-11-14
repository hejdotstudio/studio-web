import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { Accordion } from "@/components/ui/accordion";
import { Placeholder } from "@/components/ui/placeholder";
import { SampleTag } from "@/components/ui/sample-tag";
import { PageHeader, Section } from "@/components/ui/section";
import { team, teamEmail } from "@/content/studio";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    title: dict.about.label,
    description: dict.about.metaDescription,
    alternates: alternates(locale, "/about"),
  };
}

export default async function AboutPage() {
  const { dict } = await getI18n();

  return (
    <>
      <PageHeader label={dict.about.label} title={dict.about.title} />

      <div className="container-page">
        <Placeholder
          caption={dict.about.photo}
          art="plain"
          ratio="21/9"
          sizes="100vw"
          className="aspect-[4/3] sm:aspect-[21/9]"
        />
      </div>

      <Section
        label={dict.about.principles.label}
        title={dict.about.principles.title}
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          {dict.principles.map((principle) => (
            <li
              key={principle.title}
              className="reveal pixel-corners-md bg-surface p-6 md:p-10"
            >
              <h3 className="text-h3">{principle.title}</h3>
              <p className="mt-3 max-w-[40ch] text-ink-muted">
                {principle.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        label={dict.about.process.label}
        title={dict.about.process.title}
      >
        <Accordion
          numbered
          items={dict.process.map((step) => ({
            title: step.title,
            meta: step.duration,
            content: step.description,
          }))}
        />
      </Section>

      <Section label={dict.about.team.label} title={dict.about.team.title}>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
          {team.map((member, index) => (
            <li key={index} className="reveal">
              <Placeholder
                caption={member.name ?? dict.about.teammate}
                art="portrait"
                src={member.photo}
                ratio="3/4"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-medium">
                {member.name ?? dict.about.teammate}
                {member.sample && <SampleTag className="text-ink-muted" />}
              </p>
              <p className="text-sm text-ink-muted">
                {dict.roles[member.role]}
              </p>
              {member.name && !member.sample && (
                <a
                  href={`mailto:${teamEmail(member.name)}`}
                  className="mt-1 block truncate text-sm text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
                >
                  {teamEmail(member.name)}
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
