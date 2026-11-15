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

  // A clean, full-width bar: paper with one hairline underneath, sticky at the top. Links
  // and language are plain; the pixel symbol and the pixel-built action are the only pixel
  // elements. The
  // full nav needs about 1024px in the longest language (German); below that the bar holds
  // the menu button.
  return (
    // Height: h-16 + the 1px hairline = 65px, md: h-20 + 1px = 81px (--header-h in globals.css).
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-20">
        <Logo href={href("/")} label={logoLabel} />
        <nav
          aria-label={dict.ui.mainNav}
          className="hidden items-center gap-8 lg:flex"
        >
          <ul className="flex items-center gap-7">
            {links.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
          <LanguageMenu className="label text-ink-muted hover:text-cobalt data-popup-open:text-cobalt" />
          <ButtonLink href={href("/contact")} size="sm">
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
