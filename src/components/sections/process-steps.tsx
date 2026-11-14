import type { CSSProperties } from "react";
import { Section } from "@/components/ui/section";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Four steps as quiet editorial columns, carried by their large cobalt numbers. As the
 * section scrolls into view a cobalt line draws above each step in turn, left to right
 * (`--timeline` in globals.css). Below lg the steps stack and each line draws as it comes
 * into view.
 */
type ProcessStepsProps = {
  label: string;
  title: string;
  steps: Dictionary["process"];
};

export function ProcessSteps({ label, title, steps }: ProcessStepsProps) {
  return (
    <Section label={label} title={title}>
      {/* Columns stretch to the same height and the deliverables sit at the bottom, so every
          row lines up across columns whatever the description length. */}
      <ol className="timeline grid gap-14 lg:grid-cols-4 lg:gap-8">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="relative flex flex-col pt-5"
            style={
              {
                "--from": `${8 + i * 6}%`,
                "--to": `${14 + i * 6}%`,
              } as CSSProperties
            }
          >
            <div aria-hidden className="absolute inset-x-0 top-0 h-px">
              <div className="step-line absolute inset-x-0 -top-px h-0.5 origin-left bg-cobalt" />
            </div>

            <div className="flex items-baseline justify-between gap-4">
              <span className="font-pixel text-h2 text-cobalt tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="label text-ink-muted">{step.duration}</span>
            </div>
            <h3 className="mt-8 text-h3 lg:mt-12">{step.title}</h3>
            <p className="mt-3 max-w-[38ch] text-[0.9375rem] text-ink-muted">
              {step.description}
            </p>
            <ul className="mt-6 flex flex-col gap-1 text-[0.9375rem] lg:mt-auto lg:pt-6">
              {step.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
