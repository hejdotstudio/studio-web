"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "./icons";

/**
 * A small pill that trails the pointer over anything marked `data-cursor="Label"`.
 * Mouse/trackpad only; it follows instantly (no easing) for reduced motion.
 */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      const ease = reduce ? 1 : 0.2;
      pos.x += (target.x - pos.x) * ease;
      pos.y += (target.y - pos.y) * ease;
      if (ref.current)
        ref.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      const el = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-cursor]",
      );
      setLabel(el?.dataset.cursor ?? null);
    };
    const onLeave = () => setLabel(null);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-50"
    >
      <div
        data-visible={label ? "" : undefined}
        className="ml-4 mt-4 flex scale-75 items-center gap-1.5 rounded-full bg-cobalt px-3.5 py-2 text-sm font-medium whitespace-nowrap text-cream opacity-0 transition-[opacity,scale] duration-300 ease-out-soft data-visible:scale-100 data-visible:opacity-100"
      >
        {label}
        <ArrowUpRight className="size-3.5" />
      </div>
    </div>
  );
}
