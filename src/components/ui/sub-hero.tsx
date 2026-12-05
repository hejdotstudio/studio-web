import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Dots } from "./dots";
import { ArrowLeft } from "./icons";
import { Rich } from "./rich";

const delay = (ms: number) => ({ "--dl": `${ms}ms` }) as CSSProperties;

/**
 * The light opening of every subpage: a small chip (or a back link), a serif headline and a
 * short lede, over a faint grid and a soft cobalt glow.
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
      {/* The journey's dots, in their light version: lit around the top, fading out. */}
      <Dots level={0.24} tone="light" cx={0.5} cy={0} className="hero-dots" />
      <div className="inner-w">
        {back ? (
          <Link className="s-kick intro" href={back.href}>
            <ArrowLeft />
            {back.label}
          </Link>
        ) : (
          kicker && <span className="s-kick intro">{kicker}</span>
        )}
        <h1 className="s-h1 disp intro" style={delay(120)}>
          <Rich text={title} />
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
