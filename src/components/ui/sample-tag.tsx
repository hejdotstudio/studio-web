"use client";

import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { tagClasses } from "./tag";

/** Marks placeholder content so it can't pass as real work. Remove `sample` in src/content to hide. */
export function SampleTag({ className }: { className?: string }) {
  const { ui } = useI18n();

  return (
    <span
      title={ui.sampleHint}
      className={cn(
        tagClasses,
        "pixel-frame opacity-70 [--pixel-fill:transparent] [--pixel-line:currentColor] [--pixel-size:2px]",
        className,
      )}
    >
      {ui.sample}
    </span>
  );
}
