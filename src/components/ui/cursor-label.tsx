"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "./icons";

/**
 * A small chat bubble that trails the pointer over anything marked `data-cursor="Label"`.
 * It springs out of its corner at the pointer like the "hej!" bubble in the hero, floats
 * behind the pointer, leaning into the movement and bobbing gently at rest, and shrinks back
 * into the corner when it leaves, keeping its last label. Mouse/trackpad only; for reduced
 * motion it follows instantly, stays upright and fades.
 */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  // The bubble mounts on the first hover. It shows a frame later, once it has been drawn
  // hidden, so that first entrance springs in like every later one.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!label || ready) return;
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [label, ready]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let tilt = 0;
    let frame = 0;

    const tick = (time: number) => {
      const ease = reduce ? 1 : 0.14;
      pos.x += (target.x - pos.x) * ease;
      pos.y += (target.y - pos.y) * ease;
      // Lean towards where the pointer is heading, as if the bubble were dragged through air.
      const lean = Math.max(-10, Math.min(10, (target.x - pos.x) * 0.12));
      tilt += (lean - tilt) * 0.12;
      const bob = reduce ? 0 : Math.sin(time / 450) * 2;
      if (ref.current)
        ref.current.style.transform = `translate3d(${pos.x}px, ${pos.y + bob}px, 0) rotate(${reduce ? 0 : tilt}deg)`;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      const el = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-cursor]",
      );
      const next = el?.dataset.cursor;
      if (next) setLabel(next);
      setVisible(Boolean(next));
    };
    const onLeave = () => setVisible(false);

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
      className="pointer-events-none fixed top-0 left-0 z-50 origin-top-left"
    >
      {/* Not rendered until the first hover, so nothing can show before then. The square
          top-left corner is the bubble's tail, pointing at the pointer. */}
      {label && (
        <div
          data-visible={visible && ready ? "" : undefined}
          className="cursor-bubble mt-4 ml-4 flex origin-top-left items-center gap-1.5 pixel-corners-tail bg-cobalt px-3.5 py-2 font-pixel text-[15px] tracking-[0.1em] whitespace-nowrap text-paper opacity-0 data-visible:opacity-100"
        >
          {label}
          <ArrowUpRight className="size-3.5" />
        </div>
      )}
    </div>
  );
}
