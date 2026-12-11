import type { Dictionary } from "@/i18n/dictionaries";
import { Badge, Key, Talk } from "@/components/ui/icons";
import { Promises } from "@/components/ui/promises";
import { Words } from "@/components/ui/words";

/** "A partner, not a supplier": three promises in a row. */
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
        <Promises items={copy.items} icons={[Talk, Badge, Key]} />
      </div>
    </section>
  );
}
