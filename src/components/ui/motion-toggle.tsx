"use client";

import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { setMotionPaused, useMotionPaused } from "@/lib/motion-pause";
import { Pause, Play } from "./icons";

/**
 * A small pixel button that pauses and plays the decorative motion on cobalt surfaces (the
 * drifting pixels, the typing word). Every toggle shares one setting. Hidden with reduced
 * motion, where nothing moves.
 */
export function MotionToggle({ className }: { className?: string }) {
  const paused = useMotionPaused();
  const { ui } = useI18n();
  const label = paused ? ui.playMotion : ui.pauseMotion;

  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      aria-label={label}
      title={label}
      className={cn(
        "pixel-frame inline-flex size-9 cursor-pointer items-center justify-center text-paper transition-colors duration-150 [--pixel-fill:transparent] [--pixel-line:var(--color-cobalt-line)] hover:text-cobalt hover:[--pixel-fill:var(--color-paper)] hover:[--pixel-line:var(--color-paper)] motion-reduce:hidden",
        className,
      )}
    >
      {paused ? (
        <Play aria-hidden className="size-3.5" />
      ) : (
        <Pause aria-hidden className="size-3.5" />
      )}
    </button>
  );
}
