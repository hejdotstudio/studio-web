import Link from "next/link";
import type { CSSProperties } from "react";
import { Go } from "@/components/ui/go";
import { ArrowRight } from "@/components/ui/icons";
import { Rich } from "@/components/ui/rich";
import type { Dictionary } from "@/i18n/dictionaries";
import { RotatingWord } from "./rotating-word";
import { toolLogos } from "./tool-logos";

const delay = (ms: number) => ({ "--dl": `${ms}ms` }) as CSSProperties;

/** Just the words, with soft moving light behind them and the tools we use along the foot. */
/** "0 1.31 24 21.38" → "24 / 21.38" */
function ratio(viewBox: string) {
  const [, , w, h] = viewBox.split(" ");
  return `${w} / ${h}`;
}

/** "Let’s get your brand" → lead "Let’s get your", last "brand". */
function splitLast(text: string) {
  const at = text.lastIndexOf(" ");
  return at === -1
    ? { lead: "", last: text }
    : { lead: text.slice(0, at), last: text.slice(at + 1) };
}

export function Hero({
  copy,
  ui,
  href,
}: {
  copy: Dictionary["home"];
  ui: Dictionary["ui"];
  href: (path: string) => string;
}) {
  const { lead, last } = splitLast(copy.hero.title);

  return (
    <section className="hb wrap" data-pause>
      <div className="aurora" aria-hidden>
        <i />
        <i />
        <i />
      </div>
      <div className="hb-in">
        <Link className="announce intro" href={href("/contact")}>
          <span className="an-chip">
            <span className="dot" />
            {copy.announce.chip}
          </span>
          <span>{copy.announce.text}</span>
          <span className="an-arr">
            <ArrowRight />
          </span>
        </Link>
        <h1 className="hb-h1 disp intro" style={delay(120)}>
          {lead && <>{lead} </>}
          <br className="brk" />
          {/* The rotating word keeps the word before it on its line, so it never ends up
              alone on a line of its own. */}
          <span className="nowrap">
            {last} <RotatingWord words={copy.hero.words} />
          </span>
        </h1>
        <p className="lede intro" style={delay(260)}>
          <Rich text={copy.hero.lede} />
        </p>
        <div className="acts intro" style={delay(400)}>
          <Go href={href("/contact")}>{ui.startProject}</Go>
          <Link className="tl" href={href("/contact?service=audit")}>
            {copy.hero.orAudit}
          </Link>
        </div>
      </div>
      <ul
        className="hb-tools intro"
        style={delay(600)}
        aria-label={copy.hero.tools}
      >
        {toolLogos.map((logo) => (
          <li key={logo.name} className="lg" title={logo.name}>
            <svg
              viewBox={logo.viewBox}
              width={logo.width}
              height={logo.height}
              // The mark's proportions, so a height set in CSS (phones) gives the exact
              // width in every browser.
              style={{ aspectRatio: ratio(logo.viewBox) }}
              role="img"
              aria-label={logo.name}
            >
              <path d={logo.d} />
            </svg>
          </li>
        ))}
      </ul>
    </section>
  );
}
