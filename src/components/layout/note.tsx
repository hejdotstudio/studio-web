import type { ReactNode } from "react";

/** A small floating card in the bottom corner: the cookie notice, the language suggestion. */
export function Note({
  label,
  lang,
  children,
}: {
  label: string;
  lang?: string;
  children: ReactNode;
}) {
  return (
    <aside className="note" aria-label={label} lang={lang}>
      {children}
    </aside>
  );
}
