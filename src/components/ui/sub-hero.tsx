import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft } from "./icons";
import { Words } from "./words";

const delay = (ms: number) => ({ "--dl": `${ms}ms` }) as CSSProperties;

/**
 * The light opening of every subpage: a small chip (or a back link), a serif headline and a
 * short lede, under a soft cobalt glow.
 */
export function SubHero({
  kicker,
  back,
  title,
  lede,
  align = "center",
  children,
}: {
  kicker?: string;
  /** A back link in place of the chip. */
  back?: { href: string; label: string };
  title: string;
  lede?: string;
  align?: "center" | "left";
  children?: ReactNode;
}) {
  return (
    <section className={`s-hero wrap${align === "left" ? " left" : ""}`}>
      <div className="inner-w">
        {back ? (
          <Link className="s-kick intro" href={back.href}>
            <ArrowLeft />
            {back.label}
          </Link>
        ) : (
          kicker && <span className="s-kick intro">{kicker}</span>
        )}
        <h1 className="s-h1 disp intro words" style={delay(120)}>
          <Words text={title} />
        </h1>
        {lede && (
          <p className="lede intro" style={delay(240)}>
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
