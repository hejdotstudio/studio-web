import { cacheLife } from "next/cache";
import Link from "next/link";
import { WithFounder } from "@/components/ui/founder-link";
import { fillLegal } from "@/content/legal";
import { site } from "@/content/site";
import { getI18n } from "@/i18n/server";
import { CookieSettings } from "./cookie-notice";
import { LanguageMenu } from "./language-switcher";

/**
 * One quiet row: what we are, where to find us, the year. Below it, in small type, the
 * legal imprint, the policies and the language menu.
 */
export async function Footer() {
  const { dict, href } = await getI18n();

  return (
    <footer className="container-page mt-28 pb-8 md:mt-40 md:pb-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="text-ink-muted">
          <WithFounder text={dict.footer.line} className="text-ink" />
        </p>
        <ul className="label flex flex-wrap gap-x-6 gap-y-3 text-ink-muted">
          {site.socials.map((social) => (
            <li key={social.href}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-200 hover:text-ink"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-ink-muted">
          © <CopyrightYear /> {site.name}
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-xs text-ink-muted md:flex-row md:items-center md:justify-between">
        <p className="max-w-[90ch]">{fillLegal(dict.footer.imprint)}</p>
        <div className="label flex shrink-0 items-center gap-6 text-[0.6875rem]">
          <Link href={href("/privacy")} className="hover:text-ink">
            {dict.ui.privacy}
          </Link>
          <Link href={href("/terms")} className="hover:text-ink">
            {dict.ui.terms}
          </Link>
          <CookieSettings className="hover:text-ink" />
          <LanguageMenu />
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
