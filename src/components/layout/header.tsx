import { ArrowUpRight } from "@/components/ui/icons";
import { serviceMeta } from "@/content/services";
import { site } from "@/content/site";
import { getI18n } from "@/i18n/server";
import { Logo } from "./logo";

const link = "transition-colors duration-200 hover:text-ink";

/**
 * The header: the symbol on the left, three small mono links on the right (the services,
 * with their count, the about section, and an email). Not sticky; the page is short.
 */
export async function Header() {
  const { dict, href } = await getI18n();
  const home = href("/");

  return (
    <header className="container-page flex items-start justify-between pt-6 md:pt-8">
      <Logo href={home} label={dict.ui.home} />
      <nav aria-label={dict.ui.mainNav} className="pt-3">
        <ul className="label flex items-center gap-5 text-ink-muted md:gap-8">
          <li>
            <a href={`${home}#services`} className={link}>
              {dict.ui.services}
              <sup className="ml-1 text-[0.625rem]">
                {String(serviceMeta.length).padStart(2, "0")}
              </sup>
            </a>
          </li>
          <li>
            <a href={`${home}#about`} className={link}>
              {dict.ui.about}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.email.sales}`}
              className={`${link} inline-flex items-center gap-1`}
            >
              {dict.ui.sayHej}
              <ArrowUpRight aria-hidden className="size-3" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
