import { ClientLogos } from "@/components/sections/client-logos";
import { CtaBand } from "@/components/sections/cta-band";
import { FeaturedProject, Hero } from "@/components/sections/hero";
import { ProcessSteps } from "@/components/sections/process-steps";
import { ProductList } from "@/components/sections/product-list";
import { ProjectCard } from "@/components/sections/project-card";
import { ServicesList } from "@/components/sections/services-list";
import { Statement } from "@/components/sections/statement";
import { Testimonials } from "@/components/sections/testimonials";
import { Section } from "@/components/ui/section";
import { shownClients } from "@/content/clients";
import { getProjects } from "@/content/projects";
import { testimonials } from "@/content/testimonials";
import { getI18n } from "@/i18n/server";

export default async function Home() {
  const { dict, href, locale } = await getI18n();
  const selected = getProjects(dict).slice(1, 4);

  return (
    <>
      <Hero />
      <FeaturedProject />

      <Statement text={dict.home.statement} locale={locale} />

      <ClientLogos label={dict.home.clients} clients={shownClients} />

      <Section
        label={dict.home.work.label}
        title={dict.home.work.title}
        action={{ href: href("/work"), label: dict.ui.allWork }}
      >
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {selected.map((project, index) => (
            <div
              key={project.slug}
              className={index === 2 ? "md:max-lg:hidden" : undefined}
            >
              <ProjectCard
                project={project}
                href={href(`/work/${project.slug}`)}
                categoryLabel={dict.categories[project.category]}
                cursorLabel={dict.ui.viewCase}
              />
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="services"
        label={dict.home.services.label}
        title={dict.home.services.title}
      >
        <ServicesList services={dict.services} />
      </Section>

      <ProcessSteps
        label={dict.home.process.label}
        title={dict.home.process.title}
        steps={dict.process}
      />

      <Section
        label={dict.home.products.label}
        title={dict.home.products.title}
        action={{ href: href("/products"), label: dict.ui.allProducts }}
      >
        <ProductList />
      </Section>

      <Testimonials
        label={dict.home.reviews.label}
        title={dict.home.reviews.title}
        testimonials={testimonials}
      />

      <CtaBand />
    </>
  );
}
