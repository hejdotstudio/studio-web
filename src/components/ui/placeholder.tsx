"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import type { PlaceholderArt } from "@/content/projects";
import { ArrowRight } from "./icons";

type Ratio = "4/3" | "16/10" | "1/1" | "3/4" | "21/9";
type Variant = "surface" | "cobalt";

const ratios: Record<Ratio, string> = {
  "4/3": "aspect-[4/3]",
  "16/10": "aspect-[16/10]",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
  "21/9": "aspect-[21/9]",
};

type PlaceholderProps = {
  caption: string;
  ratio?: Ratio;
  variant?: Variant;
  art?: PlaceholderArt | "portrait" | "plain";
  /** A real image in /public. When set, it replaces the drawn placeholder. */
  src?: string;
  className?: string;
  sizes?: string;
};

/** Project and team imagery: a real image when `src` is set, otherwise a drawn stand-in. */
export function Placeholder({
  caption,
  ratio = "4/3",
  variant = "surface",
  art = "browser",
  src,
  className,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: PlaceholderProps) {
  const { ui } = useI18n();
  // Hovering any `.group` ancestor (cards, links) gives the image a soft zoom.
  const zoom =
    "transition-transform duration-700 ease-out-soft motion-safe:group-hover:scale-[1.03]";

  if (src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden pixel-corners-md bg-surface",
          ratios[ratio],
          className,
        )}
      >
        <Image
          src={src}
          alt={caption}
          fill
          sizes={sizes}
          className={cn("object-cover", zoom)}
        />
      </div>
    );
  }

  const tones = {
    surface: {
      box: "bg-surface text-ink-muted",
      panel: "border-line bg-paper",
      fill: "bg-line",
    },
    cobalt: {
      box: "bg-cobalt text-cobalt-muted",
      panel: "border-cobalt-line bg-cobalt-hover",
      fill: "bg-cobalt-line",
    },
  }[variant];

  return (
    <div
      role="img"
      aria-label={`${caption} (${ui.placeholderImage})`}
      className={cn(
        "relative overflow-hidden pixel-corners-md",
        ratios[ratio],
        tones.box,
        className,
      )}
    >
      <div className={cn("absolute inset-0", zoom)}>
        <Art art={art} panel={tones.panel} fill={tones.fill} />
      </div>
      <span className="label absolute bottom-3 left-3 z-10">{caption}</span>
    </div>
  );
}

function Art({
  art,
  panel,
  fill,
}: {
  art: PlaceholderProps["art"];
  panel: string;
  fill: string;
}) {
  const bar = (w: string, extra?: string) => (
    <span className={cn("block h-1.5 rounded-full", fill, w, extra)} />
  );

  switch (art) {
    case "phone":
      return (
        <div
          aria-hidden
          className="absolute inset-0 flex items-end justify-center gap-[6%]"
        >
          {[0, 1].map((i) => (
            <div
              key={i}
              style={{ "--delay": `${i * -3}s` } as CSSProperties}
              className={cn(
                "float flex w-[24%] flex-col gap-2 rounded-t-[1.25rem] border border-b-0 p-3 pt-6",
                panel,
                i === 0 ? "h-[72%]" : "h-[84%]",
              )}
            >
              {bar("w-1/2")}
              <span
                className={cn("mt-2 block aspect-square rounded-md", fill)}
              />
              {bar("w-full")}
              {bar("w-3/4")}
            </div>
          ))}
        </div>
      );
    case "document":
      return (
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center gap-[4%] px-[10%]"
        >
          <div
            className={cn(
              "flex h-[70%] w-[38%] flex-col gap-2 rounded-md border p-4",
              panel,
            )}
          >
            {bar("w-2/3")}
            {bar("w-full", "mt-3")}
            {bar("w-full")}
            {bar("w-5/6")}
            {bar("w-full", "mt-3")}
            {bar("w-1/2")}
          </div>
          <ArrowRight
            aria-hidden
            className="nudge size-[21px] shrink-0 opacity-60"
          />
          <div
            className={cn(
              "flex h-[50%] w-[34%] flex-col justify-center gap-3 rounded-md border p-4",
              panel,
            )}
          >
            {["w-3/4", "w-1/2", "w-2/3"].map((w) => (
              <div key={w} className="flex items-center gap-2">
                <span className={cn("size-2 shrink-0 rounded-full", fill)} />
                {bar(w)}
              </div>
            ))}
          </div>
        </div>
      );
    case "split":
      return (
        <div
          aria-hidden
          className="absolute inset-0 grid grid-cols-2 gap-[4%] p-[10%] pb-[14%]"
        >
          <div
            className={cn("flex flex-col gap-3 rounded-md border p-4", panel)}
          >
            {bar("w-1/3")}
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn("block h-5 rounded-sm border", panel)}
              />
            ))}
            <span className={cn("mt-auto block h-5 w-1/2 rounded-sm", fill)} />
          </div>
          <div
            className={cn(
              "flex items-end gap-[8%] rounded-md border p-4",
              panel,
            )}
          >
            {["h-[35%]", "h-[60%]", "h-[45%]", "h-[80%]"].map((h) => (
              <span
                key={h}
                className={cn("grow-y block w-full rounded-sm", fill, h)}
              />
            ))}
          </div>
        </div>
      );
    case "portrait":
      return (
        <div
          aria-hidden
          className="absolute inset-0 flex flex-col items-center justify-end"
        >
          <span
            className={cn("block aspect-square w-[34%] rounded-full", fill)}
          />
          <span
            className={cn("mt-[6%] block h-[30%] w-[70%] rounded-t-full", fill)}
          />
        </div>
      );
    case "plain":
      return null;
    case "browser":
    default:
      return (
        <div
          aria-hidden
          className={cn(
            "absolute inset-x-[12%] top-[14%] bottom-0 rounded-t-md border border-b-0",
            panel,
          )}
        >
          <div className={cn("flex gap-1.5 border-b p-3", panel)}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-1.5 rounded-full bg-current opacity-40"
              />
            ))}
          </div>
          <div className="grid grid-cols-[22%_1fr] gap-3 p-3">
            <div className="flex flex-col gap-2">
              {bar("w-full")}
              {bar("w-3/4")}
              {bar("w-5/6")}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <span key={i} className={cn("block h-10 rounded-sm", fill)} />
              ))}
              <span
                className={cn(
                  "col-span-3 block h-16 rounded-sm opacity-60",
                  fill,
                )}
              />
            </div>
          </div>
        </div>
      );
  }
}
