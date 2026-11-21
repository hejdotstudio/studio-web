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
        "label inline-flex h-6 items-center rounded-full border border-current px-2.5 text-[0.6875rem] opacity-70",
        className,
      )}
    >
      {ui.sample}
    </span>
  );
}
