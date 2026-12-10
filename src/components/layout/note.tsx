"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A small floating card (cookie notice, language suggestion) in the header's glass. Like the
 * header, it turns dark over dark sections (anything marked `data-dark`): what's under the
 * card's middle is checked on scroll, once per frame.
 */
export function Note({
  label,
  lang,
  children,
}: {
  label: string;
  lang?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const under = document
        .elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2)
        .find((node) => !node.closest(".note, .bar, .mmenu"));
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

  return (
    <aside
      ref={ref}
      lang={lang}
      aria-label={label}
      className={dark ? "note dark" : "note"}
    >
      {children}
    </aside>
  );
}
