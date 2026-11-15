"use client";

import { Dialog } from "@base-ui/react/dialog";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Close, Menu } from "@/components/ui/icons";
import { useI18n } from "@/i18n/client";
import { LanguageLinks } from "./language-switcher";
import { Logo } from "./logo";

type NavItem = { href: string; label: string };

type MobileNavProps = {
  home: NavItem;
  links: NavItem[];
  contactHref: string;
  logoLabel: string;
};

export function MobileNav({
  home,
  links,
  contactHref,
  logoLabel,
}: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const { ui } = useI18n();

  // Pause smooth scrolling while the full-screen menu is open.
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  // Make the page behind the full-screen menu inert while it's open, so Tab can't wander
  // into it. Base UI hides it from screen readers, but its focus guards let Tab escape.
  const popupRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    let outside: Element[] = [];
    const frame = requestAnimationFrame(() => {
      const popup = popupRef.current;
      if (!popup) return;
      outside = [...document.body.children].filter(
        (el) => !el.contains(popup) && el.tagName !== "SCRIPT",
      );
      outside.forEach((el) => el.setAttribute("inert", ""));
    });
    return () => {
      cancelAnimationFrame(frame);
      outside.forEach((el) => el.removeAttribute("inert"));
    };
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="-mr-2 inline-flex h-10 cursor-pointer items-center gap-2 px-2 text-[0.9375rem] text-ink lg:hidden">
        {ui.menu}
        <Menu aria-hidden className="size-[21px]" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup
          ref={popupRef}
          data-lenis-prevent
          className="on-cobalt fixed inset-0 z-50 flex flex-col bg-cobalt text-paper transition-opacity duration-300 ease-out-soft data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
        >
          {/* Lines up with the header bar, so logo and button stay put. */}
          <div className="container-page border-b border-cobalt-line">
            <div className="flex h-16 items-center justify-between md:h-20">
              <Dialog.Title className="sr-only">{ui.menu}</Dialog.Title>
              <Logo tone="paper" href={home.href} label={logoLabel} />
              <Dialog.Close className="-mr-2 inline-flex h-10 cursor-pointer items-center gap-2 px-2 text-[0.9375rem]">
                {ui.close}
                <Close aria-hidden className="size-[21px]" />
              </Dialog.Close>
            </div>
          </div>
          <nav
            aria-label={ui.mainNav}
            className="container-page flex flex-1 flex-col justify-between pt-8 pb-10"
          >
            <ul className="flex flex-col">
              {[home, ...links].map((item) => (
                <li key={item.href}>
                  <MobileLink
                    href={item.href}
                    onNavigate={() => setOpen(false)}
                  >
                    {item.label}
                  </MobileLink>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-6">
              <ButtonLink
                href={contactHref}
                variant="secondary"
                tone="cobalt"
                arrow
                className="w-full"
              >
                {ui.startProject}
              </ButtonLink>
              <div className="label flex flex-wrap items-center justify-between gap-4">
                <a
                  href={`mailto:${site.email.sales}`}
                  className="text-cobalt-muted"
                >
                  {site.email.sales}
                </a>
                <LanguageLinks tone="cobalt" />
              </div>
            </div>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function MobileLink({
  href,
  children,
  onNavigate,
}: {
  href: string;
  children: string;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="block border-b border-cobalt-line py-4 text-[2.5rem] leading-none font-medium tracking-[-0.035em]"
    >
      {children}
    </Link>
  );
}
