import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight } from "./icons";

type SectionProps = {
  label: string;
  title?: ReactNode;
  /** A "see all" style link, set on the right of the title row. */
  action?: { href: string; label: string };
  children?: ReactNode;
  className?: string;
  id?: string;
};

/**
 * Every section shares one header: label + title on the left, an optional link on the
 * right, bottom-aligned. Sections are set apart by space, not rules. Content always starts
 * on the same left edge.
 */
export function Section({
  label,
  title,
  action,
  children,
  className,
  id,
}: SectionProps) {
  return (
    <section id={id} className={cn("container-page py-20 md:py-32", className)}>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-16">
        <div>
          <p className="label text-ink-muted">{label}</p>
          {title && (
            <h2 className="reveal mt-5 max-w-[18ch] text-h2">{title}</h2>
          )}
        </div>
        {action && <TextLink href={action.href}>{action.label}</TextLink>}
      </div>
      {children && <div className="mt-12 md:mt-16">{children}</div>}
    </section>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-cobalt"
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 ease-out-soft group-hover:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowRight
        aria-hidden
        className="size-3.5 transition-transform duration-300 ease-out-soft group-hover:translate-x-1"
      />
    </Link>
  );
}

export function PageHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <header className="container-page pt-16 pb-16 md:pt-28 md:pb-24">
      <p className="intro label text-ink-muted">{label}</p>
      <h1
        className="intro mt-6 max-w-[18ch] text-h1"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        {title}
      </h1>
      {intro && (
        <p
          className="intro mt-8 max-w-[52ch] text-lead text-ink-muted"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          {intro}
        </p>
      )}
    </header>
  );
}
