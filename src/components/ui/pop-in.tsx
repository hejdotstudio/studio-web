"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Pops its content up once, like a popup, the first time it's a third on screen.
 * The motion is time-based (a spring), not tied to scroll, so it lands as a small
 * surprise. Children marked `data-pop` follow in a short stagger (set `--pop-i`).
 *
 * Content is only hidden beforehand when scripting is on and motion is allowed
 * (see `.pop-in` in globals.css), so nothing can get stuck invisible.
 */
export function PopIn({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.shown = "";
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("pop-in", className)}>
      {children}
    </div>
  );
}
