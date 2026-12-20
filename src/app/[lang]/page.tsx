import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { Label } from "@/components/sections/label";
import { Process } from "@/components/sections/process";
import { ProjectCard } from "@/components/sections/project-card";
import { ServicePanels } from "@/components/sections/service-panels";
import { Go } from "@/components/ui/go";
import { ScrollWords } from "@/components/ui/scroll-words";
import { postsIn } from "@/content/posts";
import { getProjects } from "@/content/projects";
import { getServices } from "@/content/services";
import { founder } from "@/content/studio";
import { localeTags } from "@/i18n/config";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    title: { absolute: dict.meta.title },
    alternates: alternates(locale, "/"),
  };
}

export default async function Home() {
  const { dict, href, locale } = await getI18n();
  const home = dict.home;
  const [latest] = getProjects(dict);
  const posts = postsIn(locale).slice(0, 3);
  const date = new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <>
      <Hero copy={home.hero} alt={dict.art.city} href={href} />

      {/* Like Cognito's reference cards, the newest project rises out of the city. */}
      {latest && (
        <div className="wrap latest">
          <ProjectCard
            project={latest}
            href={href}
            cta={dict.ui.readCase}
            tag={home.latest}
            className="rv"
          />
        </div>
      )}

      <section className="sec intro" aria-labelledby="intro">
        <div className="wrap">
          <Label id="intro">{home.intro.label}</Label>
          <div className="intro-grid">
            <div className="intro-txt">
              <ScrollWords className="statement" text={home.intro.text} />
              <div className="person rv">
                <div>
                  <b>{founder.name}</b>
                  <span>{home.intro.role}</span>
                </div>
                <Go href={href("/about")}>{home.intro.cta}</Go>
              </div>
            </div>
            {founder.photo && (
              <Image
                className="intro-photo rv"
                src={founder.photo}
                alt={founder.name}
                width={800}
                height={1000}
                sizes="(min-width: 900px) 34vw, 90vw"
              />
            )}
          </div>
        </div>
      </section>

      <section className="services-home" aria-labelledby="services">
        <div className="wrap">
          <Label id="services">{home.services.label}</Label>
        </div>
        <ServicePanels
          services={getServices(dict)}
          href={href}
          more={dict.ui.more}
        />
      </section>

      <Process copy={home.process} />

      {posts.length > 0 && (
        <section className="sec" aria-labelledby="blog">
          <div className="wrap">
            <Label id="blog">{home.blog.label}</Label>
            <h2 className="h2 sec-title">{home.blog.title}</h2>
            <ul className="post-list">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={href(`/blog/${post.slug}`)}>
                    <time dateTime={post.date}>
                      {date.format(new Date(post.date))}
                    </time>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <Go href={href("/blog")}>{dict.ui.allPosts}</Go>
          </div>
        </section>
      )}
    </>
  );
}
