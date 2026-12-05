import { Hero } from "@/components/home/hero";
import { Journey } from "@/components/home/journey";
import { OurWork } from "@/components/home/our-work";
import { Services } from "@/components/home/services";
import { Why } from "@/components/home/why";
import { getFeaturedProject } from "@/content/projects";
import { getI18n } from "@/i18n/server";

export default async function Home() {
  const { dict, href, locale } = await getI18n();
  const featured = getFeaturedProject(dict);

  return (
    <>
      <Hero copy={dict.home} ui={dict.ui} href={href} />
      <Journey copy={dict.home.journey} locale={locale} />
      {/* The rest of the page slides up over the journey, like a new card. */}
      <div className="after-night">
        <Services copy={dict.home.services} />
        <OurWork
          copy={dict.home.work}
          project={featured}
          readCase={dict.ui.readCase}
          href={href(`/work/${featured.slug}`)}
        />
        <Why copy={dict.home.why} />
      </div>
    </>
  );
}
