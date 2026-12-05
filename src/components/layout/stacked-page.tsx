"use client";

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

  return null;
}
