"use client";

import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { splitLocale } from "@/i18n/config";

/**
 * The end of every page: the content scrolls normally until its last screen, then holds
 * still while the dark closing block slides up over it like a new card.
 *
 * <main> is sticky with a negative top (viewport height minus its own height), so it can't
 * scroll further up than "bottom of the content at the bottom of the screen". The closing
 * block sits above it (globals.css). This only measures; the movement is native scrolling.
 *
 * Contact ends with its form, so there the footer just follows (`data-flat`). This is
 * decided from the URL, not from what's in the document: Next keeps visited pages mounted
 * (hidden), so a check like "the page contains the contact form" would stay true later.
 */
export function StackedPage() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;
    const flat = splitLocale(pathname).path === "/contact";
    main.toggleAttribute("data-flat", flat);
    const set = () => {
      main.style.top = `${Math.min(0, innerHeight - main.offsetHeight)}px`;
    };
    set();
    const observer = new ResizeObserver(set);
    observer.observe(main);
    addEventListener("resize", set);
    return () => {
      observer.disconnect();
      removeEventListener("resize", set);
    };
  }, [pathname]);

  // Tabbing back up from the closing block, the browser scrolls a focused element into
  // view as if <main> weren't stuck, which leaves it off screen. It also doesn't know the
  // floating header covers the top of the screen. So keyboard focus is brought into view
  // here: measured where it sits in the page's flow, clear of the header.
  useEffect(() => {
    const onFocus = (event: FocusEvent) => {
      const el = event.target;
      if (!(el instanceof HTMLElement) || !el.matches(":focus-visible")) return;
      if (el.closest(".bar, .mmenu, .note, .skip")) return; // fixed: always in view
      // A section focused by a #link or page change: its own scroll is already running.
      if (el.getAttribute("tabindex") === "-1") return;
      const rect = el.getBoundingClientRect();
      const top =
        (document.querySelector(".bar")?.getBoundingClientRect().bottom ?? 0) +
        16;
      const bottom = innerHeight - 16;
      // <main> is the first block in the page's flow, so it naturally starts at 0; when
      // it's stuck its content sits higher or lower on screen than the scroll says.
      const main = document.getElementById("main");
      const shift =
        main && main.contains(el)
          ? main.getBoundingClientRect().top + scrollY
          : 0;
      const flowTop = rect.top - shift;
      if (flowTop >= top && rect.bottom - shift <= bottom) return;
      // Too tall to fit: show its top. Otherwise centre it, so what's around it shows too.
      const room = bottom - top;
      const offset = rect.height > room ? top : top + (room - rect.height) / 2;
      const y = Math.max(0, scrollY + flowTop - offset);
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (lenis && !reduced) lenis.scrollTo(y, { duration: 0.6 });
      else scrollTo({ top: y });
    };
    addEventListener("focusin", onFocus);
    return () => removeEventListener("focusin", onFocus);
  }, [lenis]);

  return null;
}
