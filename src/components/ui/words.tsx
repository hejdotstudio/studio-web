import { Fragment, type CSSProperties } from "react";

/**
 * A headline split into words for the word-by-word reveal (`.w` in globals.css): each word
 * fades in from a blur and a small drop, a beat after the one before it. Put it inside an
 * element with `rv words` (on scroll) or `intro words` (on load).
 *
 * Splits on normal spaces only, so non-breaking spaces (Czech "v Ostravě") keep their words
 * together. Screen readers read the spans as the plain sentence.
 */
export function Words({ text }: { text: string }) {
  const words = text.split(" ").filter(Boolean);
  return words.map((word, i) => (
    <Fragment key={i}>
      <span className="w" style={{ "--i": i } as CSSProperties}>
        {word}
      </span>
      {i < words.length - 1 && " "}
    </Fragment>
  ));
}
