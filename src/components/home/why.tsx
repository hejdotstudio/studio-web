import type { CSSProperties } from "react";
import { Chart, Chat, Key, Layers, Tag, User } from "@/components/ui/icons";
import { Rich } from "@/components/ui/rich";
import type { Dictionary } from "@/i18n/dictionaries";

const ICONS = [User, Chat, Chart, Tag, Layers, Key];

/** "A partner, not a supplier": six small promises, each with an icon. */
export function Why({ copy }: { copy: Dictionary["home"]["why"] }) {
  return (
    <section className="n-sec wrap">
      <div className="inner-w">
        <header className="n-head left">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2 className="n-h2 disp rv">
            <Rich text={copy.title} />
          </h2>
          <p className="n-sub rv">{copy.sub}</p>
        </header>
        <div className="n-six">
          {copy.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <div
                key={item.title}
                className="n-mini rv"
                style={{ "--dl": `${(i % 3) * 60}ms` } as CSSProperties}
              >
                <Icon />
                <h3 className="disp">{item.title}</h3>
                <p>{item.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
