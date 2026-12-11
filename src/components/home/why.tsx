import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { Words } from "@/components/ui/words";

/** "A partner, not a supplier": three plain promises in a row, no cards, no icons. */
export function Why({ copy }: { copy: Dictionary["home"]["why"] }) {
  return (
    <section className="n-sec wrap">
      <div className="inner-w">
        <header className="n-head left">
          <h2 className="n-h2 disp rv words">
            <Words text={copy.title} />
          </h2>
          <p className="n-sub rv">{copy.sub}</p>
        </header>
        <ul className="promises">
          {copy.items.map((item, i) => (
            <li
              key={item.title}
              className="rv"
              style={{ "--dl": `${i * 80}ms` } as CSSProperties}
            >
              <h3 className="disp">{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
