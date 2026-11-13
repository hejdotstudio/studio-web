"use client";

import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

/** Marks placeholder content so it can't pass as real work. Remove `sample` in src/content to hide. */
export function SampleTag({ className }: { className?: string }) {
  const { ui } = useI18n();

  return (
    <span
      title={ui.sampleHint}
      className={cn(
        "label inline-flex items-center rounded-sm border border-dashed border-current px-1.5 py-0.5 opacity-70",
        className,
      )}
    >
      {ui.sample}
    </span>
  );
}
