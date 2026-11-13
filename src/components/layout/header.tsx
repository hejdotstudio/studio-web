import { nav, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { getI18n } from "@/i18n/server";
import { LanguageMenu } from "./language-switcher";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { NavLink } from "./nav-link";

export async function Header() {
  const { dict, href } = await getI18n();
  const links = nav.map((item) => ({
    href: href(item.path),
    label: dict.nav[item.key],
  }));
  const logoLabel = `${site.name}, ${dict.ui.home}`;

  return (
    <header className="header-settle sticky top-0 z-40 border-b border-transparent bg-cream/85 backdrop-blur-md supports-[backdrop-filter]:bg-cream/75">
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-20">
        <Logo href={href("/")} label={logoLabel} />
        <nav
          aria-label={dict.ui.mainNav}
          className="hidden items-center gap-8 md:flex"
        >
          <ul className="flex items-center gap-7">
            {links.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
          <LanguageMenu />
          <ButtonLink href={href("/contact")}>
            {dict.ui.startProject}
          </ButtonLink>
        </nav>
        <MobileNav
          home={{ href: href("/"), label: dict.ui.home }}
          links={links}
          contactHref={href("/contact")}
          logoLabel={logoLabel}
        />
      </div>
    </header>
  );
}
