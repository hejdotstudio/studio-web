import { Fragment } from "react";

/**
 * Renders the dictionaries' one inline mark: **bold** words in running text. Headlines are
 * plain on purpose (no italic half), so nothing else is interpreted.
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <b key={i}>{part.slice(2, -2)}</b>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** The same text without marks, for titles, alt text and aria labels. */
export function plain(text: string) {
  return text.replace(/\*+/g, "");
}
