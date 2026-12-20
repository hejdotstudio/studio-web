import type { CSSProperties } from "react";

/**
 * A big sentence whose words light up one after another as it scrolls through the
 * screen (`.sw` in styles/motion.css, a CSS scroll-driven animation). Where that isn't
 * supported, or with reduced motion, the sentence simply shows.
 */
export function ScrollWords({
  text,
  className,
  as: Tag = "p",
  id,
}: {
  text: string;
  className?: string;
  as?: "p" | "h2";
  id?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag
      id={id}
      className={className ? `sw ${className}` : "sw"}
      style={{ "--n": words.length } as CSSProperties}
    >
      {words.map((word, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {i < words.length - 1 ? `${word} ` : word}
        </span>
      ))}
    </Tag>
  );
}
