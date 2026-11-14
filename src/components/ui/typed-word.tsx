"use client";

import { useEffect, useState } from "react";
import { useMotionPaused } from "@/lib/motion-pause";

const TYPE_MS = 90;
const DELETE_MS = 45;
const HOLD_MS = 2200;

type Phase = "typing" | "holding" | "deleting";

/**
 * A word that types itself, in Hej Pixel with a hard pixel shadow and a blinking pixel
 * cursor (styles in globals.css), cycling through
 * `words`: typed letter by letter, held, erased, then the next. Hover pauses it; a click
 * skips to the next word. Reduced motion: no typing, the whole word shows, and a click still
 * swaps it.
 *
 * Decorative (aria-hidden): give the sentence it sits in a stable text for screen readers.
 * The server renders the first word in full, so the headline reads before JavaScript runs.
 * Every word is stacked invisibly underneath, so the space fits the longest one and the
 * text around it never jumps while typing.
 */
export function TypedWord({
  words,
  suffix = "",
}: {
  words: string[];
  /** Punctuation that follows the word with no space ("Produkte,"), kept on its line. */
  suffix?: string;
}) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const [phase, setPhase] = useState<Phase>("holding");
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  // Paused with the hero's pause button: the whole word shows and stays, like reduced motion.
  const stopped = useMotionPaused();

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const word = words[index];
  const shown = stopped ? word.length : length;

  useEffect(() => {
    // Hover holds the word that's showing, but lets one that's being typed finish.
    if (reduced || stopped || (paused && phase !== "typing")) return;
    const step =
      phase === "typing"
        ? () =>
            length < word.length ? setLength(length + 1) : setPhase("holding")
        : phase === "holding"
          ? () => setPhase("deleting")
          : () => {
              if (length > 0) return setLength(length - 1);
              setIndex((index + 1) % words.length);
              setPhase("typing");
            };
    const delay =
      phase === "typing" ? TYPE_MS : phase === "holding" ? HOLD_MS : DELETE_MS;
    const timer = window.setTimeout(step, delay);
    return () => window.clearTimeout(timer);
  }, [
    index,
    length,
    phase,
    paused,
    reduced,
    stopped,
    word.length,
    words.length,
  ]);

  const next = () => {
    const following = (index + 1) % words.length;
    setIndex(following);
    if (reduced || stopped) {
      setLength(words[following].length);
      setPhase("holding");
    } else {
      setLength(0);
      setPhase("typing");
    }
  };

  return (
    <span
      aria-hidden
      onClick={next}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="typed-word inline-grid cursor-pointer font-pixel tracking-normal whitespace-nowrap select-none"
    >
      {words.map((w) => (
        <span key={w} className="invisible col-start-1 row-start-1">
          {w}
          {suffix}
          <Cursor />
        </span>
      ))}
      <span className="col-start-1 row-start-1">
        {word.slice(0, shown)}
        {/* The punctuation arrives as if typed, once the word is complete. */}
        {shown === word.length && suffix}
        <Cursor />
      </span>
    </span>
  );
}

/** A pixel cursor two font pixels wide and x-height tall, blinking in hard steps. */
function Cursor() {
  return (
    <span className="typed-cursor ml-[0.1em] inline-block h-[0.5em] w-[0.2em] bg-current align-baseline" />
  );
}
