import { Fragment } from "react";

/**
 * Renders the dictionaries' inline marks: *soft second half* (an <em>, which serif headlines
 * show in grey italic) and **bold** words in running text. Nothing else is interpreted.
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <b key={i}>{part.slice(2, -2)}</b>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 1)
      return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** The same text without marks, for titles, alt text and aria labels. */
export function plain(text: string) {
  return text.replace(/\*+/g, "");
}
