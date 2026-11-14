import { Button as BaseButton } from "@base-ui/react/button";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight, ArrowUpRight } from "./icons";

type Variant = "primary" | "secondary" | "quiet";
type Size = "sm" | "md";
type Tone = "paper" | "cobalt";

type StyleProps = { variant?: Variant; size?: Size; tone?: Tone };

const variants: Record<Tone, Record<Variant, string>> = {
  paper: {
    primary:
      "text-paper [--pixel-fill:var(--color-cobalt)] [--pixel-line:var(--color-cobalt)] hover:[--pixel-fill:var(--color-cobalt-hover)] hover:[--pixel-line:var(--color-cobalt-hover)]",
    secondary:
      "text-ink [--pixel-fill:transparent] [--pixel-line:var(--color-ink)] hover:text-paper hover:[--pixel-fill:var(--color-ink)]",
    quiet: "text-ink underline-offset-4 hover:underline",
  },
  cobalt: {
    primary:
      "text-cobalt [--pixel-fill:var(--color-paper)] [--pixel-line:var(--color-paper)] hover:[--pixel-fill:var(--color-surface)] hover:[--pixel-line:var(--color-surface)]",
    secondary:
      "text-paper [--pixel-fill:transparent] [--pixel-line:var(--color-paper)] hover:text-cobalt hover:[--pixel-fill:var(--color-paper)]",
    quiet: "text-paper underline-offset-4 hover:underline",
  },
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  tone = "paper",
}: StyleProps = {}) {
  return cn(
    "group/button inline-flex shrink-0 items-center justify-center gap-2 font-medium whitespace-nowrap select-none",
    "transition-[color,background-color,border-color,scale] duration-150 ease-out-soft motion-safe:active:scale-[0.98]",
    "data-disabled:cursor-not-allowed data-disabled:opacity-40",
    variant === "quiet" && "h-auto px-0",
    // Filled and outline buttons are pixel-built (see `pixel-frame` in globals.css).
    variant !== "quiet" && ["pixel-frame", sizes[size]],
    variants[tone][variant],
  );
}

type ButtonProps = ComponentProps<typeof BaseButton> & StyleProps;

export function Button({
  variant,
  size,
  tone,
  className,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      className={cn(
        buttonClasses({ variant, size, tone }),
        className as string,
      )}
      {...props}
    />
  );
}

type ButtonLinkProps = StyleProps & {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
};

/** A Base UI Button rendered as a Next.js Link. External links get an ↗ icon automatically. */
export function ButtonLink({
  href,
  children,
  className,
  arrow,
  variant,
  size,
  tone,
}: ButtonLinkProps) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  return (
    <BaseButton
      nativeButton={false}
      render={external ? <a href={href} /> : <Link href={href} />}
      className={cn(buttonClasses({ variant, size, tone }), className)}
    >
      {children}
      {external ? (
        <ArrowUpRight
          aria-hidden
          className="size-3.5 transition-transform duration-300 ease-out-soft motion-safe:group-hover/button:-translate-y-0.5 motion-safe:group-hover/button:translate-x-0.5"
        />
      ) : (
        arrow && (
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-300 ease-out-soft motion-safe:group-hover/button:translate-x-1"
          />
        )
      )}
    </BaseButton>
  );
}
