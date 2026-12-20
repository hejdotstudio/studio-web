import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/blog/article-body";
import { PageHead } from "@/components/sections/page-head";
import { ArrowLeft } from "@/components/ui/icons";
import { getPost, posts, readingMinutes } from "@/content/posts";
import { localeTags } from "@/i18n/config";
import { fill } from "@/i18n/format";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

// Every post is prerendered, so letting navigation wait on params is fine.
export const instant = false;

export function generateStaticParams() {
  // A placeholder keeps the route buildable while there are no posts yet; it 404s.
  const slugs = posts.map((post) => post.slug);
  return (slugs.length ? slugs : ["_"]).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await getI18n();
  const post = getPost(locale, slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: alternates(locale, `/blog/${slug}`),
    openGraph: { type: "article", publishedTime: post.date },
  };
}

export default async function PostPage({
  params,
}: PageProps<"/[lang]/blog/[slug]">) {
  const { slug } = await params;
  const { dict, href, locale } = await getI18n();
  const post = getPost(locale, slug);
  if (!post) notFound();
  const date = new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(post.date));

  return (
    <>
      <PageHead label={dict.blog.label} title={post.title} lede={post.excerpt}>
        <p className="phead-meta">
          <time dateTime={post.date}>{date}</time> ·{" "}
          {fill(dict.blog.minutes, readingMinutes(post.body))}
        </p>
      </PageHead>
      <article className="sec">
        <div className="wrap article">
          <ArticleBody body={post.body} />
          <Link className="back" href={href("/blog")}>
            <ArrowLeft /> {dict.blog.back}
          </Link>
        </div>
      </article>
    </>
  );
}
