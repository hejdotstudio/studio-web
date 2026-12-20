import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { Go } from "@/components/ui/go";
import { Wordmark } from "@/components/ui/wordmark";
import { fillLegal } from "@/content/legal";
import { postsIn } from "@/content/posts";
import { site } from "@/content/site";
import { getI18n } from "@/i18n/server";
import { FooterCta } from "./footer-cta";

/**
 * The end of every page, a bookend to the hero: the closing call in the blue sky above
 * Ostrava (not on Contact), the city falling into night, and the links and small print on
 * the night blue.
 */
export async function Footer() {
  const { dict, href, locale } = await getI18n();
  const hasBlog = postsIn(locale).length > 0;

  return (
    <footer className="foot">
      <div className="foot-sky">
        <FooterCta>
          <section className="wrap foot-cta" aria-labelledby="foot-cta">
            <h2 id="foot-cta" className="foot-title rv">
              {dict.cta.title}
            </h2>
            <div className="foot-cta-r rv">
              <p>{dict.cta.body}</p>
              <div className="acts">
                <Go href={href("/contact")} tone="sun">
                  {dict.ui.startProject}
                </Go>
                <span className="foot-direct">
                  <a className="mail" href={`mailto:${site.email.sales}`}>
                    {site.email.sales}
                  </a>
                  <a className="mail" href={site.phone.href}>
                    {site.phone.display}
                  </a>
                </span>
              </div>
            </div>
          </section>
        </FooterCta>
        <Image
          className="foot-city"
          src="/art/ostrava.jpg"
          alt=""
          width={3000}
          height={1286}
          sizes="100vw"
        />
      </div>

      <div className="foot-night">
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <Link className="logo" href={href("/")} aria-label={site.name}>
              <Wordmark />
            </Link>
            <p>{dict.footer.about}</p>
          </div>
          <nav aria-label={dict.footer.studio}>
            <h2>{dict.footer.studio}</h2>
            <ul>
              <li>
                <Link href={href("/services")}>{dict.nav.services}</Link>
              </li>
              <li>
                <Link href={href("/work")}>{dict.nav.work}</Link>
              </li>
              <li>
                <Link href={href("/about")}>{dict.nav.about}</Link>
              </li>
              {hasBlog && (
                <li>
                  <Link href={href("/blog")}>{dict.nav.blog}</Link>
                </li>
              )}
              <li>
                <Link href={href("/contact")}>{dict.nav.contact}</Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2>{dict.footer.contact}</h2>
            <ul>
              <li>
                <a href={`mailto:${site.email.sales}`}>{site.email.sales}</a>
              </li>
              <li>
                <a href={site.phone.href}>{site.phone.display}</a>
              </li>
              <li>
                <Link href={href("/contact?service=audit")}>
                  {dict.services.audit.cta}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>{dict.footer.follow}</h2>
            <ul>
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="wrap foot-bot">
          <span>
            © <CopyrightYear /> {site.name}
          </span>
          <Link href={href("/privacy")}>{dict.ui.privacy}</Link>
          {/* Business details required on a Czech trader's website (§ 435 Civil Code). */}
          <p className="imprint">{fillLegal(dict.footer.imprint)}</p>
        </div>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
