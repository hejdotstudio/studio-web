import { cacheLife } from "next/cache";
import { Suspense, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import Link from "next/link";
import { nav, site } from "@/content/site";
import { ArrowUpRight } from "@/components/ui/icons";
import { fillLegal } from "@/content/legal";
import { getI18n } from "@/i18n/server";
import { getSiteStatus, type SiteStatus } from "@/lib/status";
import { LanguageMenu } from "./language-switcher";
import { Wordmark } from "./logo";

export async function Footer() {
  const { dict, href } = await getI18n();

  return (
    <footer className="container-page pt-24 pb-8 md:pt-32">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-12 lg:gap-x-10">
        <div className="col-span-2 sm:col-span-3 lg:col-span-5">
          <Motto text={dict.meta.motto} word={dict.meta.mottoWords[0]} />
          <dl className="mt-6 flex flex-col gap-3">
            {[
              { label: dict.footer.general, email: site.email.general },
              { label: dict.footer.newProjects, email: site.email.sales },
            ].map((item) => (
              <div key={item.email} className="flex flex-col gap-1">
                <dt className="label text-ink-muted">{item.label}</dt>
                <dd>
                  <a
                    href={`mailto:${item.email}`}
                    className="text-lg text-cobalt underline decoration-cobalt/30 underline-offset-4 transition-colors hover:decoration-cobalt"
                  >
                    {item.email}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <FooterColumn
          title={dict.footer.studio}
          className="lg:col-span-2 lg:col-start-7"
        >
          {nav.map((item) => (
            <FooterLink key={item.path} href={href(item.path)}>
              {dict.nav[item.key]}
            </FooterLink>
          ))}
        </FooterColumn>
        <FooterColumn title={dict.footer.services} className="lg:col-span-2">
          {dict.services.map((service) => (
            <FooterLink key={service.title} href={href("/#services")}>
              {service.title}
            </FooterLink>
          ))}
        </FooterColumn>
        <FooterColumn title={dict.footer.elsewhere} className="lg:col-span-2">
          {site.socials.map((social) => (
            <FooterLink key={social.label} href={social.href} external>
              {social.label}
            </FooterLink>
          ))}
        </FooterColumn>
      </div>

      <Wordmark className="rise-in-view mt-24 w-full md:mt-32" />

      {/* Two ends: who we are on the left; the legal pages and the language on the right. */}
      <div className="label mt-8 flex flex-col gap-4 text-ink-muted md:flex-row md:items-center md:justify-between">
        <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>
            © <CopyrightYear /> {site.name}
          </span>
          {/* Never holds up the page: until the status is read, just "Status". */}
          <Suspense
            fallback={<StatusLinkShell label={dict.footer.status.label} />}
          >
            <StatusLink labels={dict.footer.status} />
          </Suspense>
        </span>
        <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            href={href("/privacy")}
            className="transition-colors hover:text-ink"
          >
            {dict.ui.privacy}
          </Link>
          <Link
            href={href("/terms")}
            className="transition-colors hover:text-ink"
          >
            {dict.ui.terms}
          </Link>
          {/* Pulled out by its key padding, so its text lines up with the row. */}
          <LanguageMenu className="-mx-3" />
        </span>
      </div>
      {/* Business details required on a Czech trader's website (§ 435 of the Civil Code). */}
      <p className="mt-4 max-w-[90ch] text-xs text-ink-muted">
        {fillLegal(dict.footer.imprint)}
      </p>
    </footer>
  );
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <p className="label text-ink-muted">{title}</p>
      <ul className="mt-4 flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const classes =
    "text-[0.9375rem] text-ink transition-colors hover:text-cobalt";
  return (
    <li>
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={cn(classes, "group/link")}
        >
          {children}
          <ArrowUpRight
            aria-hidden
            className="ml-1 inline size-3.5 align-[-0.125em] text-ink-muted transition-transform duration-300 ease-out-soft group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
        </a>
      ) : (
        <Link href={href} className={classes}>
          {children}
        </Link>
      )}
    </li>
  );
}

const statusColors: Record<SiteStatus, string> = {
  operational: "bg-success",
  maintenance: "bg-cobalt",
  degraded: "bg-warning",
  partial: "bg-warning",
  major: "bg-error",
};

/**
 * The status page's overall state as a pixel square in its colour and a short label, linking
 * to the page. When the page can't be read it says only "Status", never a guess.
 */
async function StatusLink({
  labels,
}: {
  labels: Record<SiteStatus | "label", string>;
}) {
  const status = await getSiteStatus();
  if (!status) return <StatusLinkShell label={labels.label} />;
  return (
    <StatusLinkShell label={labels[status]}>
      <span
        aria-hidden
        className={cn("size-2 shrink-0", statusColors[status])}
      />
    </StatusLinkShell>
  );
}

function StatusLinkShell({
  label,
  children,
}: {
  label: string;
  children?: ReactNode;
}) {
  return (
    <a
      href={site.statusPage}
      target="_blank"
      rel="noreferrer"
      className="group/status inline-flex items-center gap-2 transition-colors hover:text-ink"
    >
      {children}
      {label}
      <ArrowUpRight
        aria-hidden
        className="size-3.5 transition-transform duration-300 ease-out-soft group-hover/status:-translate-y-0.5 group-hover/status:translate-x-0.5"
      />
    </a>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/** The motto, its word set in cobalt pixel type like the one typing in the hero. */
function Motto({ text, word }: { text: string; word: string }) {
  const [before, after] = text.split("#");
  // Punctuation right after the word ("Wir bauen #, die …") joins it, as in the hero.
  const glued = after.match(/^\S*/)?.[0] ?? "";
  return (
    <p className="max-w-[22ch] text-h3">
      {before}
      <span className="font-pixel tracking-normal text-cobalt">
        {word}
        {glued}
      </span>
      {after.slice(glued.length)}
    </p>
  );
}
