"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view: anything with `.rv` gets `.in` once. Runs again on every page, since pages change without a reload.
 * Decorative motion (the hero light) pauses while it's off screen.
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));

    const pause = new IntersectionObserver((entries) => {
      for (const entry of entries)
        entry.target.classList.toggle("paused", !entry.isIntersecting);
    });
    document
      .querySelectorAll("[data-pause]")
      .forEach((el) => pause.observe(el));

    return () => {
      io.disconnect();
      pause.disconnect();
    };
  }, [pathname]);

  return null;
}
