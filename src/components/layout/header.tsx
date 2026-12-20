"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Go } from "@/components/ui/go";
import { Wordmark } from "@/components/ui/wordmark";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/client";
import { splitLocale } from "@/i18n/config";
import { LanguageLinks, LanguageMenu } from "./language-switcher";

type NavItem = { href: string; label: string; path: string };

/**
 * The header sits on the blue sky every page opens with: white wordmark and links, the
 * main button in sun yellow. Once you scroll it gets a night-blue background, steps away
 * while you scroll down and comes back as soon as you scroll up. Below 900px the links
 * move into a full-screen night menu with the city at its foot.
 */
export function Header({ links }: { links: NavItem[] }) {
  const { ui, href } = useI18n();
  const pathname = usePathname();
  const { path } = splitLocale(pathname);
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [solid, setSolid] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = scrollY;
    let frame = 0;
    const check = () => {
      frame = 0;
      const y = scrollY;
      setSolid(y > 24);
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > innerHeight * 0.6);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- close on route change
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    // The menu covers the page, so the keyboard stays in it.
    const behind = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement && !el.matches(".bar, .mmenu") && !el.inert,
    );
    behind.forEach((el) => (el.inert = true));
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      menuButton.current?.focus();
      setOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => {
      behind.forEach((el) => (el.inert = false));
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = (item: NavItem) =>
    item.path === path || path.startsWith(item.path + "/") ? "page" : undefined;

  const cls = ["bar", solid && "solid", away && !open && "away"]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={cls}>
        <div className="bar-in">
          <Link
            className="logo"
            href={href("/")}
            aria-label={`${site.name}, ${ui.home}`}
          >
            <Wordmark />
          </Link>
          <nav className="bar-nav" aria-label={ui.mainNav}>
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current(item)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="bar-r">
            <LanguageMenu />
            <Go href={href("/contact")} tone="sun" className="bar-go">
              {ui.letsTalk}
            </Go>
            <button
              ref={menuButton}
              className="menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="mmenu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? ui.close : ui.menu}
              <i aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <div className="mmenu" id="mmenu" inert={!open}>
        <nav aria-label={ui.mobileNav}>
          {[
            ...links,
            { href: href("/contact"), path: "/contact", label: ui.letsTalk },
          ].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ "--i": i } as CSSProperties}
              aria-current={current(item)}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="m-foot">
          <LanguageLinks />
          <a href={`mailto:${site.email.sales}`}>{site.email.sales}</a>
        </div>
        <Image
          className="m-city"
          src="/art/ostrava.jpg"
          alt=""
          width={3000}
          height={1286}
          sizes="100vw"
        />
      </div>
    </>
  );
}
