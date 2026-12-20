"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Lets `.rv` elements rise into place once as they scroll into view. Without JavaScript,
 * or with reduced motion, everything simply shows (see `.js .rv` in styles/base.css).
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".rv:not([data-in])");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((el) => (el.dataset.in = ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.in = "";
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
