import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/sections/page-head";
import { headArt } from "@/content/art";
import { Go } from "@/components/ui/go";
import { postsIn, readingMinutes } from "@/content/posts";
import { localeTags } from "@/i18n/config";
import { fill } from "@/i18n/format";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    title: dict.nav.blog,
    description: dict.blog.metaDescription,
    alternates: alternates(locale, "/blog"),
  };
}

export default async function BlogPage() {
  const { dict, href, locale } = await getI18n();
  const copy = dict.blog;
  const posts = postsIn(locale);
  const date = new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <>
      <PageHead
        label={copy.label}
        title={copy.title}
        lede={copy.lede}
        art={headArt.blog && { ...headArt.blog, alt: copy.headAlt }}
      />
      <div className="sec">
        <div className="wrap">
          {posts.length ? (
            <ul className="post-list">
              {posts.map((post) => (
                <li key={post.slug} className="rv">
                  <Link href={href(`/blog/${post.slug}`)}>
                    <time dateTime={post.date}>
                      {date.format(new Date(post.date))} ·{" "}
                      {fill(copy.minutes, readingMinutes(post.body))}
                    </time>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <section className="next-you" aria-labelledby="empty">
              <h2 id="empty" className="h2">
                {copy.empty.title}
              </h2>
              <p>{copy.empty.body}</p>
              <Go href={href("/contact")}>{dict.ui.letsTalk}</Go>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
