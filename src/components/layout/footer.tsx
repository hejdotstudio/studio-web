import { cacheLife } from "next/cache";
import Link from "next/link";
import { Dots } from "@/components/ui/dots";
import { Go } from "@/components/ui/go";
import { Rich } from "@/components/ui/rich";
import { fillLegal } from "@/content/legal";
import { site } from "@/content/site";
import { getI18n } from "@/i18n/server";
import { FinaleShell } from "./finale-shell";

/**
 * The end of every page, as one dark block: the closing call to action (left out on the
 * Contact page, which is the call to action) and the footer.
 */
export async function Footer() {
  const { dict, href } = await getI18n();
  const socials = site.socials.filter((s) =>
    ["Instagram", "LinkedIn"].includes(s.label),
  );

  return (
    <FinaleShell
      cta={
        <section id="cta" className="n-cta wrap">
          {/* The journey's dots, partly lit and brighter around the cursor. */}
          <Dots level={0.32} className="fin-dots" />
          <div className="fin-shade" aria-hidden />
          <span className="eyebrow">{dict.cta.eyebrow}</span>
          <h2 className="n-cta-h disp rv">
            <Rich text={dict.cta.title} />
          </h2>
          <p className="rv">{dict.cta.body}</p>
          <div className="acts rv">
            <Go href={href("/contact")} light>
              {dict.ui.startProject}
            </Go>
            <Link className="ghost" href={href("/contact?service=audit")}>
              {dict.ui.getAudit}
            </Link>
          </div>
        </section>
      }
    >
      <footer className="foot wrap">
        <div className="inner-w">
          <div className="foot-grid">
            <div>
              <Link className="logo" href={href("/")}>
                hej.studio
              </Link>
              <p className="about">{dict.footer.about}</p>
            </div>
            <div>
              <h2>{dict.footer.studio}</h2>
              <ul>
                <li>
                  <Link className="tl" href={href("/work")}>
                    {dict.nav.work}
                  </Link>
                </li>
                <li>
                  <Link className="tl" href={href("/#services")}>
                    {dict.nav.services}
                  </Link>
                </li>
                <li>
                  <Link className="tl" href={href("/about")}>
                    {dict.nav.about}
                  </Link>
                </li>
                <li>
                  <Link className="tl" href={href("/contact?service=audit")}>
                    {dict.footer.audit}
                  </Link>
                </li>
                <li>
                  <Link className="tl" href={href("/contact")}>
                    {dict.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2>{dict.footer.contact}</h2>
              <ul>
                <li>
                  <a className="tl" href={`mailto:${site.email.sales}`}>
                    {site.email.sales}
                  </a>
                </li>
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      className="tl"
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="foot-bot">
            <span>
              © <CopyrightYear /> {site.name}
            </span>
            <span>
              <Link className="tl" href={href("/privacy")}>
                {dict.ui.privacyShort}
              </Link>
              {" · "}
              <Link className="tl" href={href("/terms")}>
                {dict.ui.termsShort}
              </Link>
            </span>
            {/* Business details required on a Czech trader's website (§ 435 Civil Code). */}
            <p className="imprint">{fillLegal(dict.footer.imprint)}</p>
          </div>
        </div>
      </footer>
    </FinaleShell>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
