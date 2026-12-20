"use client";

import { useRef, type MouseEvent } from "react";

const OPEN_MS = 420;
const CLOSE_MS = 300;
const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

/**
 * A question set big that opens smoothly: the answer's height grows while the text fades in and
 * rises a little; closing plays it back. A native <details> underneath, so it works
 * without JavaScript, and opens instantly with reduced motion.
 */
export function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const details = useRef<HTMLDetailsElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const running = useRef<Animation | null>(null);

  const toggle = (event: MouseEvent) => {
    const el = details.current;
    const panel = body.current;
    if (!el || !panel) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();

    const closing = el.open && !panel.dataset.closing;
    // Start from wherever a running animation has got to. A closed <details> still
    // reports its content's height, so closed means 0.
    const from = el.open ? panel.getBoundingClientRect().height : 0;
    running.current?.cancel();

    if (closing) {
      panel.dataset.closing = "1";
      running.current = panel.animate(
        [
          { height: `${from}px`, opacity: 1 },
          { height: "0px", opacity: 0 },
        ],
        { duration: CLOSE_MS, easing: EASE },
      );
      running.current.onfinish = () => {
        el.open = false;
        delete panel.dataset.closing;
        running.current = null;
      };
    } else {
      delete panel.dataset.closing;
      el.open = true;
      const to = panel.scrollHeight;
      running.current = panel.animate(
        [
          { height: `${from}px`, opacity: 0, transform: "translateY(-6px)" },
          { height: `${to}px`, opacity: 1, transform: "none" },
        ],
        { duration: OPEN_MS, easing: EASE },
      );
      running.current.onfinish = () => (running.current = null);
    }
  };

  return (
    <details ref={details}>
      <summary onClick={toggle}>
        <span className="faq-q">{question}</span>
      </summary>
      <div ref={body} className="faq-body">
        <p>{answer}</p>
      </div>
    </details>
  );
}
