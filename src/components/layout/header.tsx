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

  // A floating pixel bar, drawn like the popups: paper fill, pixel outline, soft pixel
  // shadow. The page scrolls past around it, so the header itself is see-through and only
  // the bar takes clicks. The pages are pixel-label keys, the same 36px tall as the language
  // key and the button beside them. The full nav needs about 1024px in the longest language
  // (German); below that the bar holds the menu button.
  return (
    // Height: pt-3 + h-14 = 68px, md: pt-4 + h-16 = 80px (--header-h in globals.css).
    <header className="pointer-events-none sticky top-0 z-40 pt-3 md:pt-4">
      <div className="container-page">
        <div className="pointer-events-auto pixel-frame pixel-shadow flex h-14 items-center justify-between gap-6 pr-2 pl-4 [--pixel-fill:var(--color-paper)] [--pixel-line:var(--color-line)] md:h-16 md:pr-3 md:pl-5">
          <Logo href={href("/")} label={logoLabel} />
          <nav
            aria-label={dict.ui.mainNav}
            className="hidden items-center gap-2 lg:flex xl:gap-4"
          >
            <ul className="flex items-center gap-1">
              {links.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </li>
              ))}
            </ul>
            <LanguageMenu />
            <ButtonLink href={href("/contact")} size="sm" className="ml-2">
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
      </div>
    </header>
  );
}
