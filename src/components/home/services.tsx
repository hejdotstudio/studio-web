import type { CSSProperties } from "react";
import { CreditCard } from "@/components/ui/icons";
import { Rich } from "@/components/ui/rich";
import type { Dictionary } from "@/i18n/dictionaries";
import { paymentMarks } from "./payment-marks";

type Copy = Dictionary["home"]["services"];

const delay = (ms: number) => ({ "--dl": `${ms}ms` }) as CSSProperties;

/**
 * "What we do": four equal cards, each a small product-style panel (example UI, not
 * screenshots) above a title and a sentence or two.
 */
export function Services({ copy }: { copy: Copy }) {
  const panels = [
    <Scores key="web" copy={copy.scores} />,
    <Checkout key="shop" copy={copy.checkout} />,
    <Campaigns key="ads" copy={copy.campaigns} />,
    <Search key="seo" copy={copy.search} />,
  ];

  return (
    <section id="services" className="n-sec wrap">
      <div className="inner-w">
        <header className="n-head">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2 className="n-h2 disp rv">
            <Rich text={copy.title} />
          </h2>
        </header>
        <div className="n-grid">
          {copy.cards.map((card, i) => (
            <article
              key={card.title}
              className="n-card rv"
              style={i % 2 ? delay(80) : undefined}
            >
              <div className="n-vis" aria-hidden>
                {panels[i]}
              </div>
              <div className="n-body">
                <h3 className="disp">{card.title}</h3>
                <p>{card.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const SCORES = [98, 100, 100];

function Scores({ copy }: { copy: Copy["scores"] }) {
  return (
    <div className="p-panel">
      <div className="p-bar">
        <span className="p-dot" />
        <span className="p-dot" />
        <span className="p-dot" />
        <span className="p-title">{copy.title}</span>
      </div>
      <div className="p-rings">
        {SCORES.map((score, i) => (
          <div
            key={i}
            className="score"
            style={{ "--v": score / 100 } as CSSProperties}
          >
            <svg viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="27" />
              <circle className="fg" cx="32" cy="32" r="27" />
            </svg>
            <b>{score}</b>
            <small>{copy.labels[i]}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The width a payment mark needs at its height, from its viewBox's proportions. */
function markWidth(mark: { viewBox: string; height: number }) {
  const [, , w, h] = mark.viewBox.split(" ").map(Number);
  return Math.round((mark.height * w) / h);
}

function Checkout({ copy }: { copy: Copy["checkout"] }) {
  return (
    <div className="p-panel p-checkout">
      <div className="p-row">
        <span className="p-thumb" />
        <span className="grow">
          <b>{copy.product}</b>
          <small>{copy.variant}</small>
        </span>
        <b>{copy.price}</b>
      </div>
      <div className="p-row sm">
        <span>{copy.shipping}</span>
        <span>{copy.free}</span>
      </div>
      <div className="p-row">
        <span>{copy.total}</span>
        <b>{copy.price}</b>
      </div>
      <div className="p-pay">
        {copy.methods.map((method, i) => {
          const mark = paymentMarks[method];
          // The first method is the card: an icon and the word in the visitor's language.
          if (i === 0)
            return (
              <span key={method} className="pm on">
                <CreditCard />
                {method}
              </span>
            );
          return (
            <span key={method} className="pm" title={method}>
              {mark ? (
                <svg
                  viewBox={mark.viewBox}
                  width={markWidth(mark)}
                  height={mark.height}
                  role="img"
                  aria-label={method}
                >
                  <path d={mark.d} />
                </svg>
              ) : (
                <b>{method}</b>
              )}
            </span>
          );
        })}
      </div>
      <span className="p-btn">{copy.pay}</span>
    </div>
  );
}

const CHANNELS = ["Google", "Instagram", "Email", "Meta"];
const ACTIVE = [true, true, false, true];

function Campaigns({ copy }: { copy: Copy["campaigns"] }) {
  return (
    <div className="p-panel p-table">
      <div className="p-th">
        {copy.head.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
      {copy.rows.map((row, i) => (
        <div key={row} className="p-tr">
          <span>{row}</span>
          <span className="ch">{CHANNELS[i]}</span>
          <span className={ACTIVE[i] ? "st on" : "st"}>
            {ACTIVE[i] ? copy.active : copy.scheduled}
          </span>
        </div>
      ))}
    </div>
  );
}

function Search({ copy }: { copy: Copy["search"] }) {
  return (
    <div className="p-panel p-serp">
      <div className="p-q">
        <span className="p-g">G</span>
        <span>{copy.query}</span>
      </div>
      <div className="p-res me">
        <small>{copy.site}</small>
        <b>{copy.title}</b>
        <span>{copy.snippet}</span>
      </div>
      <div className="p-res">
        <small>{copy.otherSite}</small>
        <b>{copy.other}</b>
      </div>
    </div>
  );
}
