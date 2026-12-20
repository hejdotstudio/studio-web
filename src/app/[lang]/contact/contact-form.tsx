"use client";

import Link from "next/link";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { GoArrow } from "@/components/ui/go";
import { CaretDown, CaretUp, Check, Enter } from "@/components/ui/icons";
import { Rich } from "@/components/ui/rich";
import { useI18n } from "@/i18n/client";
import type { Dictionary } from "@/i18n/dictionaries";
import { submitContact, type ContactState } from "./actions";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = "services" | "name" | "email" | "details";
type Errors = Partial<Record<Field, string>>;

/** One question a screen, in this order; each step checks its own fields. */
const STEPS: { key: string; fields: Field[] }[] = [
  { key: "services", fields: ["services"] },
  { key: "name", fields: ["name"] },
  { key: "email", fields: ["email"] },
  { key: "company", fields: [] },
  { key: "details", fields: ["details"] },
];
const LAST = STEPS.length - 1;
const LETTERS = "ABCDEFGHIJ";
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The enquiry form, one question at a time: what they need, their name, their email, the
 * company and website (optional), and where they want to be in six months. Enter moves
 * on once the answer checks out; the letters pick the services. Every field stays in the
 * one form, so the Server Action, which checks again, gets it all. Links can pre-tick a
 * choice with ?service=audit or ?service=0–3.
 */
export function ContactForm({ copy }: { copy: Dictionary["contact"] }) {
  const { locale, ui, href } = useI18n();
  const [state, formAction, pending] = useActionState<ContactState, FormData>(
    submitContact,
    { status: "idle" },
  );
  const [step, setStep] = useState(0);
  const [back, setBack] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [preset, setPreset] = useState<number | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  // Focus follows the question only once someone has moved on, never on load.
  const moved = useRef(false);
  const options = copy.options.services;
  const flow = copy.flow;

  // Read after mount, so the page itself stays static.
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("service");
    const index =
      value === "audit"
        ? options.length - 1
        : value === null
          ? NaN
          : Number(value);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one read of the URL on mount
    if (index >= 0 && index < options.length) setPreset(index);
  }, [options.length]);

  // The server's own checks, if it found something the browser didn't: back to the first
  // question it didn't accept.
  useEffect(() => {
    const found = state.errors;
    if (!found) return;
    const at = STEPS.findIndex((s) => s.fields.some((f) => f in found));
    if (at < 0) return;
    moved.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- follows the action's answer
    setStep(at);
  }, [state]);

  // The new question's answer takes the focus, without scrolling the page.
  useEffect(() => {
    if (!moved.current) return;
    formRef.current
      ?.querySelector<HTMLElement>(
        `[data-step="${step}"] input, [data-step="${step}"] textarea`,
      )
      ?.focus({ preventScroll: true });
  }, [step]);

  const shown: Errors = { ...(state.errors as Errors | undefined), ...errors };

  const validate = (data: FormData, fields: Field[]): Errors => {
    const found: Errors = {};
    if (fields.includes("services") && data.getAll("services").length === 0)
      found.services = copy.errors.services;
    if (fields.includes("name") && !String(data.get("name") ?? "").trim())
      found.name = copy.errors.name;
    if (
      fields.includes("email") &&
      !EMAIL.test(String(data.get("email") ?? "").trim())
    )
      found.email = copy.errors.email;
    if (fields.includes("details")) {
      const details = String(data.get("details") ?? "").trim();
      if (details.length < 10) found.details = copy.errors.detailsShort;
      else if (details.length > 5000) found.details = copy.errors.detailsLong;
    }
    return found;
  };

  const go = (to: number) => {
    moved.current = true;
    setBack(to < step);
    setStep(to);
  };

  // OK, Enter and the down arrow: check this question, then the next one (or send).
  const advance = () => {
    const form = formRef.current;
    if (!form || pending) return;
    const data = new FormData(form);
    if (step < LAST) {
      const found = validate(data, STEPS[step].fields);
      setErrors(found);
      if (Object.keys(found).length) {
        form
          .querySelector<HTMLElement>(`[data-step="${step}"] input`)
          ?.focus({ preventScroll: true });
        return;
      }
      go(step + 1);
      return;
    }
    const found = validate(
      data,
      STEPS.flatMap((s) => s.fields),
    );
    setErrors(found);
    const at = STEPS.findIndex((s) => s.fields.some((f) => f in found));
    if (at >= 0) {
      if (at !== step) go(at);
      else
        form
          .querySelector<HTMLElement>(`[data-step="${step}"] textarea`)
          ?.focus({ preventScroll: true });
      return;
    }
    startTransition(() => formAction(data));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    const target = event.target as HTMLElement;
    const typing =
      target instanceof HTMLTextAreaElement ||
      (target instanceof HTMLInputElement && target.type !== "checkbox");
    // Enter moves on from a choice or the long answer too (Shift + Enter: a new line).
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      (target instanceof HTMLTextAreaElement ||
        (target instanceof HTMLInputElement && target.type === "checkbox"))
    ) {
      event.preventDefault();
      advance();
      return;
    }
    // On the services, a letter ticks its choice.
    if (
      step === 0 &&
      !typing &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey &&
      event.key.length === 1
    ) {
      const index = LETTERS.indexOf(event.key.toUpperCase());
      const box =
        index >= 0 && index < options.length
          ? formRef.current?.querySelectorAll<HTMLInputElement>(
              "[name=services]",
            )[index]
          : undefined;
      if (box) {
        event.preventDefault();
        box.click();
        box.focus({ preventScroll: true });
      }
    }
  };

  const progress = flow.progress
    .replace("{0}", String(step + 1))
    .replace("{1}", String(STEPS.length));

  return (
    <form
      ref={formRef}
      className="c-form tf"
      action={formAction}
      noValidate
      data-back={back ? "" : undefined}
      // With JS, submit in a transition rather than through `action`: React resets a form
      // after its action runs, which would wipe the answers if sending fails.
      onSubmit={(event) => {
        event.preventDefault();
        advance();
      }}
      onKeyDown={onKeyDown}
      onInput={(event) => {
        const name = (event.target as HTMLInputElement).name as Field;
        if (errors[name])
          setErrors((current) => {
            const next = { ...current };
            delete next[name];
            return next;
          });
      }}
    >
      {/* Tells the Server Action which language to answer in. */}
      <input type="hidden" name="lang" value={locale} />
      {/* Spam trap: hidden from people and assistive tech, tempting to bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hp"
      />

      <div className="tf-top">
        <span className="tf-count" aria-label={progress}>
          {pad(step + 1)} / {pad(STEPS.length)}
        </span>
        <span className="tf-bar" aria-hidden>
          <i style={{ scale: `${(step + 1) / STEPS.length} 1` }} />
        </span>
      </div>

      <div className="tf-steps">
        {/* What they need: the choices keep their size when ticked (the letter turns into
            a tick in the same box). */}
        <fieldset
          className="tf-step"
          data-step={0}
          hidden={step !== 0}
          aria-describedby={shown.services ? "err-services" : "hint-services"}
        >
          <legend className="tf-q disp">{flow.questions.services}</legend>
          <p id="hint-services" className="tf-hint">
            {flow.hints.services}
          </p>
          <div className="tf-opts">
            {options.map((option, i) => (
              <label key={`${option}-${preset}`} className="tf-opt">
                <input
                  type="checkbox"
                  name="services"
                  value={option}
                  defaultChecked={i === preset}
                />
                <span>
                  <kbd aria-hidden>
                    <b>{LETTERS[i]}</b>
                    <Check />
                  </kbd>
                  {option}
                </span>
              </label>
            ))}
          </div>
          {shown.services && (
            <p id="err-services" className="err">
              {shown.services}
            </p>
          )}
        </fieldset>

        <Question
          step={1}
          current={step}
          name="name"
          label={flow.questions.name}
          placeholder={flow.placeholders.name}
          autoComplete="name"
          error={shown.name}
        />
        <Question
          step={2}
          current={step}
          name="email"
          type="email"
          label={flow.questions.email}
          placeholder={flow.placeholders.email}
          autoComplete="email"
          error={shown.email}
        />

        {/* The company and its website, both optional. */}
        <fieldset className="tf-step" data-step={3} hidden={step !== 3}>
          <legend className="tf-q disp">{flow.questions.company}</legend>
          <p className="tf-hint">{flow.hints.company}</p>
          <div className="tf-pair">
            <label>
              <span className="tf-lab">{copy.fields.company}</span>
              <input
                className="tf-in"
                name="company"
                autoComplete="organization"
                placeholder={flow.placeholders.company}
              />
            </label>
            <label>
              <span className="tf-lab">
                {copy.fields.website} <small>{ui.optional}</small>
              </span>
              <input
                className="tf-in"
                name="site"
                autoComplete="url"
                placeholder={flow.placeholders.website}
              />
            </label>
          </div>
        </fieldset>

        <div className="tf-step" data-step={4} hidden={step !== 4}>
          <label className="tf-q disp" htmlFor="f-details">
            {flow.questions.details}
          </label>
          <p className="tf-hint">{flow.hints.details}</p>
          <textarea
            id="f-details"
            className="tf-in"
            name="details"
            rows={3}
            required
            maxLength={5000}
            placeholder={flow.placeholders.details}
            aria-invalid={shown.details ? true : undefined}
            aria-describedby={shown.details ? "err-details" : undefined}
          />
          {shown.details && (
            <p id="err-details" className="err">
              {shown.details}
            </p>
          )}
          <p className="tf-note">
            {copy.privacyNote}{" "}
            <Link className="tl" href={href("/privacy")}>
              {ui.privacy}
            </Link>
          </p>
        </div>
      </div>

      <div className="tf-foot">
        {state.message && (
          <p role="alert" className="alert">
            {state.message}
          </p>
        )}
        <div className="tf-act">
          <button
            className="go"
            type="submit"
            disabled={pending}
            data-label={
              step < LAST ? flow.ok : pending ? copy.sending : copy.send
            }
          >
            {step < LAST ? flow.ok : pending ? copy.sending : copy.send}
            {step < LAST ? (
              <i aria-hidden>
                <Check />
              </i>
            ) : (
              <GoArrow />
            )}
          </button>
          <span className="tf-key" aria-hidden>
            {flow.press} <b>Enter</b>
            <Enter />
          </span>
        </div>
        <div className="tf-nav">
          <button
            type="button"
            aria-label={flow.back}
            disabled={step === 0}
            onClick={() => go(step - 1)}
          >
            <CaretUp />
          </button>
          <button
            type="button"
            aria-label={flow.next}
            disabled={step === LAST}
            onClick={advance}
          >
            <CaretDown />
          </button>
        </div>
      </div>

      {state.status === "success" && (
        <div className="f-done" role="status">
          <span className="ok-ic" aria-hidden>
            <Check />
          </span>
          <h2 className="disp">
            <Rich text={copy.done.title} />
          </h2>
          <p>{copy.done.body}</p>
        </div>
      )}
    </form>
  );
}

function Question({
  step,
  current,
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  error,
}: {
  step: number;
  current: number;
  name: Field;
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  error?: string;
}) {
  return (
    <div className="tf-step" data-step={step} hidden={current !== step}>
      <label className="tf-q disp" htmlFor={`f-${name}`}>
        {label}
      </label>
      <input
        id={`f-${name}`}
        className="tf-in"
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `err-${name}` : undefined}
      />
      {error && (
        <p id={`err-${name}`} className="err">
          {error}
        </p>
      )}
    </div>
  );
}
