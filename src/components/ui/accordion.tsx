import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Minus, Plus } from "./icons";

type Item = { title: ReactNode; meta?: ReactNode; content: ReactNode };

type AccordionProps = {
  items: Item[];
  numbered?: boolean;
  tone?: "paper" | "cobalt";
  className?: string;
};

export function Accordion({
  items,
  numbered,
  tone = "paper",
  className,
}: AccordionProps) {
  const rule = tone === "cobalt" ? "border-cobalt-line" : "border-line";
  const muted = tone === "cobalt" ? "text-cobalt-muted" : "text-ink-muted";

  return (
    <BaseAccordion.Root className={cn("border-t", rule, className)}>
      {items.map((item, index) => (
        <BaseAccordion.Item key={index} className={cn("border-b", rule)}>
          <BaseAccordion.Header>
            <BaseAccordion.Trigger className="group flex w-full cursor-pointer items-baseline gap-4 py-5 text-left md:gap-6 md:py-6">
              {numbered && (
                <span className={cn("label w-8 shrink-0", muted)}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              <span className="flex-1 text-lg font-medium tracking-tight md:text-h3">
                {item.title}
              </span>
              {item.meta && (
                <span className={cn("label hidden sm:block", muted)}>
                  {item.meta}
                </span>
              )}
              {/* Pixel + and −, swapped rather than rotated: a rotated pixel icon loses its grid. */}
              <Plus
                aria-hidden
                className="size-[21px] shrink-0 self-center group-data-panel-open:hidden"
              />
              <Minus
                aria-hidden
                className="hidden size-[21px] shrink-0 self-center group-data-panel-open:block"
              />
            </BaseAccordion.Trigger>
          </BaseAccordion.Header>
          <BaseAccordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 ease-out-soft data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
            <div
              className={cn(
                "max-w-[60ch] pb-6",
                numbered && "pl-12 md:pl-14",
                muted,
              )}
            >
              {item.content}
            </div>
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
}
