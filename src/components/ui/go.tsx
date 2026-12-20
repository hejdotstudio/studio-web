import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

/**
 * The site's button: a pill with the label and the arrow in a round well. On hover the
 * well grows, as a true circle, until it fills the pill, the label changes colour with it
 * and the arrow turns (`.go` in styles/buttons.css). `sun` is the main action on blue, `ink` on
 * light surfaces, `line` the quieter second action. One main action per place.
 */
export function Go({
  href,
  children,
  label,
  tone = "ink",
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  /** The visible label, for the recoloured copy the fill reveals. Defaults to `children`
   * when that is plain text. */
  label?: string;
  tone?: "sun" | "ink" | "line";
  className?: string;
  external?: boolean;
}) {
  const cls = ["go", tone, className].filter(Boolean).join(" ");
  const dataLabel =
    label ?? (typeof children === "string" ? children : undefined);
  if (external)
    return (
      <a
        className={cls}
        href={href}
        target="_blank"
        rel="noreferrer"
        data-label={dataLabel}
      >
        {children}
        <GoArrow />
      </a>
    );
  return (
    <Link className={cls} href={href} data-label={dataLabel}>
      {children}
      <GoArrow />
    </Link>
  );
}

export function GoArrow() {
  return (
    <i aria-hidden className="arr">
      <ArrowRight />
    </i>
  );
}
