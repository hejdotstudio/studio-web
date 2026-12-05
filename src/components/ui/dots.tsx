"use client";

import { useEffect, useRef } from "react";
import { dotField } from "./dot-field";

/**
 * A dot field at a fixed level that also lights up around the cursor. Decorative.
 * `tone="light"` for paper backgrounds; `cx`/`cy` place the lit centre.
 */
export function Dots({
  level,
  tone = "dark",
  cx,
  cy,
  className,
}: {
  level: number;
  tone?: "dark" | "light";
  cx?: number;
  cy?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    return dotField(canvas, {
      level: () => level,
      pointer: true,
      tone,
      cx,
      cy,
    });
  }, [level, tone, cx, cy]);
  return <canvas ref={ref} className={className} aria-hidden />;
}
