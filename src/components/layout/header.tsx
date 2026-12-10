"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Glide } from "@/components/ui/glide";
import { Go } from "@/components/ui/go";
import { Wordmark } from "@/components/ui/wordmark";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/client";
import { splitLocale } from "@/i18n/config";
import { LanguageLinks, LanguageMenu } from "./language-switcher";

type NavItem = { href: string; label: string; path: string };

type HeaderProps = {
  links: NavItem[];
  /** The mobile menu also lists Home and Contact. */
  mobileLinks: NavItem[];
};

/**
 * A floating glass bar. It turns dark over dark sections (anything marked `data-dark`),
 * and below 860px holds a Menu button that opens a full-screen dark menu.
 */
export function Header({ links, mobileLinks }: HeaderProps) {
  const { ui, href } = useI18n();
  const pathname = usePathname();
  const { path } = splitLocale(pathname);
  const lenis = useLenis();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Dark over dark sections: checked on scroll, once per frame.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      // What's really under the bar's middle, skipping the bar itself: a dark section
      // can be covered by a light one (the home page's sheet over the journey).
      const under = document
        .elementsFromPoint(innerWidth / 2, 40)
        .find((el) => !el.closest(".bar, .mmenu"));
      setDark(Boolean(under?.closest("[data-dark]")));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // The menu closes on navigation; while open, the page behind can't scroll.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- close on route change
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("menu-open", open);
    if (open) lenis?.stop();
    else lenis?.start();
    if (!open) return;
    // The menu covers the page, so the keyboard stays in it: everything else on the page
    // (content, footer, notes, skip link) is inert until it closes.
    const behind = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement && !el.matches(".bar, .mmenu") && !el.inert,
    );
    behind.forEach((el) => (el.inert = true));
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Focus goes back to the Menu button, not lost with the closing menu.
      menuButton.current?.focus();
      setOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => {
      behind.forEach((el) => (el.inert = false));
      removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const current = (item: NavItem) =>
    item.path === path ||
    (item.path !== "/" && path.startsWith(item.path + "/"))
      ? "page"
      : undefined;

  return (
    <>
      <header className={dark && !open ? "bar dark" : "bar"}>
        <Link
          className="logo"
          href={href("/")}
          aria-label={`${site.name}, ${ui.home}`}
        >
          <Wordmark />
        </Link>
        <Glide as="nav" className="navl" aria-label={ui.mainNav} watch={path}>
          {links.map((item) => (
            <Link key={item.href} href={item.href} aria-current={current(item)}>
              {item.label}
            </Link>
          ))}
        </Glide>
        <div className="bar-r">
          <LanguageMenu />
          <button
            ref={menuButton}
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="mmenu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? ui.close : ui.menu} <i />
          </button>
          <Go href={href("/contact")}>{ui.letsTalk}</Go>
        </div>
      </header>

      <div className="mmenu" id="mmenu" inert={!open}>
        <nav aria-label={ui.mobileNav}>
          {mobileLinks.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ "--i": i } as React.CSSProperties}
              aria-current={item.path.includes("#") ? undefined : current(item)}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="m-foot">
          <Go href={href("/contact")} light>
            {ui.startProject}
          </Go>
          <LanguageLinks />
          <a href={`mailto:${site.email.sales}`}>{site.email.sales}</a>
        </div>
      </div>
    </>
  );
}
