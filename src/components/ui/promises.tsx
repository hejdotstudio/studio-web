import type { CSSProperties } from "react";
import type { Icon } from "./icons";

/**
 * Short promises in a row of quiet cards: a cobalt icon on a faint tile, a serif title and
 * a sentence. Used on Home ("A partner, not a supplier"), About and in case studies.
 */
export function Promises({
  items,
  icons,
}: {
  items: { title: string; body: string }[];
  /** One per item, in the same order. */
  icons: Icon[];
}) {
  return (
    <ul className="promises">
      {items.map((item, i) => {
        const Glyph = icons[i];
        return (
          <li
            key={item.title}
            className="rv"
            style={{ "--dl": `${i * 80}ms` } as CSSProperties}
          >
            {Glyph && (
              <span className="pr-icon">
                <Glyph />
              </span>
            )}
            <h3 className="disp">{item.title}</h3>
            <p>{item.body}</p>
          </li>
        );
      })}
    </ul>
  );
}
