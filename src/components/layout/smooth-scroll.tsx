"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import type { ReactNode } from "react";

/**
 * Smooth wheel scrolling (Lenis). Native scroll stays in charge, so CSS scroll-driven
 * animations keep working. Lenis turns smoothing off for prefers-reduced-motion.
 * The mobile menu pauses it while open (see mobile-nav.tsx).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{ lerp: 0.1, anchors: true, stopInertiaOnNavigate: true }}
    >
      {children}
    </ReactLenis>
  );
}
