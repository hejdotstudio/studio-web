"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Infinity, Pen, Sparkles, Window } from "@/components/ui/icons";
import type { ServiceIcon, ServiceMeta } from "@/content/services";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";
import { MockShot } from "./mock-shot";

export type ShelfItem = ServiceMeta & Dictionary["services"][number];

const glyphs: Record<ServiceIcon, typeof Pen> = {
  design: Pen,
  apps: Window,
  ai: Sparkles,
  partnership: Infinity,
};

/**
 * What we do, as a shelf: a row of app-style icons that act as tabs (the service and its
 * starting price under each, hairlines between), and below it one large tinted panel for
 * the chosen service: what it is, what's included, price and timeline, and an
 * illustrative screen. Hovering a tab (with a mouse), clicking it or the arrow keys switch
 * the panel. On phones the row scrolls sideways.
 */
export function Shelf({
  items,
  label,
  from,
}: {
  items: ShelfItem[];
  label: string;
  from: string;
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = items[active];

  const select = (index: number) => {
    const next = (index + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: items.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(moves[event.key]);
  };

  return (
    <section id="services" aria-label={label} className="scroll-mt-8">
      <div
        role="tablist"
        aria-label={label}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((tab, i) => {
          const on = i === active;
          return (
            <button
              key={tab.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.slug}`}
              aria-selected={on}
              aria-controls={on ? `panel-${tab.slug}` : undefined}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              // With a mouse, pointing at a service is enough to preview it.
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && setActive(i)
              }
              onKeyDown={onKeyDown}
              className={cn(
                "group flex w-[46vw] shrink-0 cursor-pointer snap-start flex-col items-start border-l border-line px-5 pb-2 text-left md:w-auto md:px-6",
                i === 0 && "border-l-0 pl-0 md:pl-0",
              )}
            >
              <AppIcon
                item={tab}
                className={cn(
                  "transition-opacity duration-300",
                  !on && "opacity-60 group-hover:opacity-100",
                )}
              />
              <span
                className={cn(
                  "mt-6 text-xl font-medium tracking-[-0.02em] transition-colors duration-300",
                  on ? "text-ink" : "text-ink-muted group-hover:text-ink",
                )}
              >
                {tab.title}
              </span>
              <span className="mt-0.5 text-ink-muted">
                {from} {tab.price}
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={item.slug}
        id={`panel-${item.slug}`}
        role="tabpanel"
        aria-labelledby={`tab-${item.slug}`}
        className="panel-in mt-10 md:mt-14"
      >
        <div
          className="rounded-[1.75rem] px-5 pt-6 pb-5 md:px-10 md:pt-9 md:pb-16"
          style={{ background: item.tint }}
        >
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:justify-between">
            <div>
              <p className="label text-ink-muted">{item.title}</p>
              <p className="mt-3 max-w-[30ch] text-heading font-medium text-balance">
                {item.line}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-ink-muted">
                {item.items.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="size-1 rounded-full bg-cobalt"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <p className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-paper px-4 text-[0.9375rem] shadow-soft">
              <span className="font-medium text-cobalt">
                {from} {item.price}
              </span>
              <span className="text-ink-muted">{item.duration}</span>
            </p>
          </div>
          <div className="shot-in mx-auto mt-8 md:mt-14 md:w-[64%]">
            <MockShot art={item.art} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** A service's icon, drawn as an app icon: a rounded tile with its glyph. */
function AppIcon({ item, className }: { item: ShelfItem; className?: string }) {
  const Glyph = glyphs[item.icon];
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-16 items-center justify-center rounded-[1.1rem] shadow-soft md:size-[4.5rem] md:rounded-[1.25rem]",
        className,
      )}
      style={{ background: item.tile.bg, color: item.tile.fg }}
    >
      <Glyph className="size-7 md:size-8" />
    </span>
  );
}
