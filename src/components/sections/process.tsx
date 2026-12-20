import Image from "next/image";
import { ScrollWords } from "@/components/ui/scroll-words";
import type { Dictionary } from "@/i18n/dictionaries";
import { Label } from "./label";
import { twoDigits } from "@/i18n/format";

// One illustration per step, in the order of the steps (public/art/steps): the call, the
// design, the launch, the growth. Each fills the top of its card and runs off the card's
// own edges; the top-left corner is left clear for the number.
const ART = ["call", "design", "launch", "grow"];

/**
 * How a project runs, on the sky: one big light sentence, then four night-blue cards, each
 * opening with an illustration of its step.
 */
export function Process({ copy }: { copy: Dictionary["home"]["process"] }) {
  return (
    <section className="process" aria-labelledby="process">
      <div className="wrap">
        <Label id="process">{copy.label}</Label>
        <ScrollWords className="process-title" text={copy.title} />
        <ol className="steps">
          {copy.steps.map((step, i) => (
            <li key={step.title} className="rv">
              <span className="step-n" aria-hidden>
                {twoDigits(i + 1)}
              </span>
              {ART[i] && (
                <Image
                  className="step-art"
                  src={`/art/steps/${ART[i]}.webp`}
                  alt=""
                  width={1200}
                  height={800}
                  sizes="(min-width: 1024px) 25vw, (min-width: 560px) 50vw, 100vw"
                />
              )}
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
