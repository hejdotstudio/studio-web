import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

type GoProps = {
  href: string;
  children: ReactNode;
  /** White, for dark surfaces. */
  light?: boolean;
  className?: string;
};

/**
 * The site's button: an ink pill with a cobalt circle that grows to fill it on hover
 * (`.go` in globals.css). Use it for the one main action in a place; pair it with a text
 * link (`.tl`) or, on dark, an outline (`.ghost`).
 */
export function Go({ href, children, light, className }: GoProps) {
  const cls = ["go", light && "light", className].filter(Boolean).join(" ");
  // The label again as data-label, for the white copy the fill reveals (see .go::after).
  const label = typeof children === "string" ? children : undefined;
  return (
    <Link href={href} className={cls} data-label={label}>
      {children}
      <GoArrow />
    </Link>
  );
}

/** The circle with the arrow, for buttons that aren't links (the contact form). */
export function GoArrow() {
  return (
    <i>
      <ArrowRight />
    </i>
  );
}
