import { Button as BaseButton } from "@base-ui/react/button";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight, ArrowUpRight } from "./icons";

type Variant = "primary" | "secondary" | "quiet";
type Size = "sm" | "md";
type Tone = "cream" | "cobalt";

type StyleProps = { variant?: Variant; size?: Size; tone?: Tone };

const variants: Record<Tone, Record<Variant, string>> = {
  cream: {
    primary: "bg-cobalt text-cream hover:bg-cobalt-hover",
    secondary: "border border-ink/80 text-ink hover:bg-ink hover:text-cream",
    quiet: "text-ink underline-offset-4 hover:underline",
  },
  cobalt: {
    primary: "bg-cream text-cobalt hover:bg-surface",
    secondary:
      "border border-cream/80 text-cream hover:bg-cream hover:text-cobalt",
    quiet: "text-cream underline-offset-4 hover:underline",
  },
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  tone = "cream",
}: StyleProps = {}) {
  return cn(
    "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap select-none",
    "transition-[color,background-color,border-color,scale] duration-150 ease-out-soft motion-safe:active:scale-[0.98]",
    "data-disabled:cursor-not-allowed data-disabled:opacity-40",
    variant === "quiet" && "h-auto px-0",
    variant !== "quiet" && sizes[size],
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
          className="size-4 transition-transform duration-300 ease-out-soft motion-safe:group-hover/button:-translate-y-0.5 motion-safe:group-hover/button:translate-x-0.5"
        />
      ) : (
        arrow && (
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-300 ease-out-soft motion-safe:group-hover/button:translate-x-1"
          />
        )
      )}
    </BaseButton>
  );
}
