"use client";

import Link from "next/link";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { GoArrow } from "@/components/ui/go";
import { Building, Check, Globe, Mail, User } from "@/components/ui/icons";
import { Rich } from "@/components/ui/rich";
import { useI18n } from "@/i18n/client";
import type { Dictionary } from "@/i18n/dictionaries";
import { submitContact, type ContactState } from "./actions";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<
  Record<"services" | "name" | "email" | "details", string>
>;

/**
 * The enquiry form: what they need (chips), name, email, company, website and where they
 * want to be in six months. Checked in the browser first, then sent by the Server Action,
 * which checks again. Links can pre-tick a choice with ?service=audit or ?service=0–3.
 */
export function ContactForm({ copy }: { copy: Dictionary["contact"] }) {
  const { locale, ui, href } = useI18n();
  const [state, formAction, pending] = useActionState<ContactState, FormData>(
    submitContact,
    { status: "idle" },
  );
  const [errors, setErrors] = useState<Errors>({});
  const [preset, setPreset] = useState<number | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const options = copy.options.services;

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

  // The server's own checks, if it found something the browser didn't.
  const shown: Errors = { ...(state.errors as Errors | undefined), ...errors };

  const validate = (data: FormData): Errors => {
    const found: Errors = {};
    if (data.getAll("services").length === 0)
      found.services = copy.errors.services;
    if (!String(data.get("name") ?? "").trim()) found.name = copy.errors.name;
    if (!EMAIL.test(String(data.get("email") ?? "").trim()))
      found.email = copy.errors.email;
    const details = String(data.get("details") ?? "").trim();
    if (details.length < 10) found.details = copy.errors.detailsShort;
    else if (details.length > 5000) found.details = copy.errors.detailsLong;
    return found;
  };

  return (
    <form
      ref={formRef}
      className="c-form"
      action={formAction}
      noValidate
      // With JS, submit in a transition rather than through `action`: React resets a form
      // after its action runs, which would wipe the message if sending fails.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const found = validate(data);
        setErrors(found);
        const first = Object.keys(found)[0];
        if (first) {
          const field = event.currentTarget.querySelector<HTMLElement>(
            first === "services" ? "[name=services]" : `[name=${first}]`,
          );
          field?.focus();
          return;
        }
        startTransition(() => formAction(data));
      }}
      onInput={(event) => {
        const name = (event.target as HTMLInputElement).name as keyof Errors;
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

      <div className="f-top">
        <span className="avail">
          <i aria-hidden />
          {copy.available}
        </span>
        <span className="f-reply">{copy.reply}</span>
      </div>

      <fieldset
        className="need"
        aria-describedby={shown.services ? "err-services" : undefined}
      >
        <legend>{copy.fields.services}</legend>
        {options.map((option, i) => (
          <label key={`${option}-${preset}`}>
            <input
              type="checkbox"
              name="services"
              value={option}
              defaultChecked={i === preset}
            />
            <span>
              <i aria-hidden>
                <Check />
              </i>
              {option}
            </span>
          </label>
        ))}
        {shown.services && (
          <span id="err-services" className="err">
            {shown.services}
          </span>
        )}
      </fieldset>

      <div className="fgroup">
        <div className="frow">
          <Field
            name="name"
            label={copy.fields.name}
            icon={<User />}
            autoComplete="name"
            required
            error={shown.name}
          />
          <Field
            name="email"
            type="email"
            label={copy.fields.email}
            icon={<Mail />}
            autoComplete="email"
            required
            error={shown.email}
          />
        </div>
        <div className="frow">
          <Field
            name="company"
            label={copy.fields.company}
            icon={<Building />}
            autoComplete="organization"
          />
          <Field
            name="site"
            label={copy.fields.website}
            hint={ui.optional}
            icon={<Globe />}
            autoComplete="url"
          />
        </div>
        <label className={shown.details ? "fl ta bad" : "fl ta"}>
          <textarea
            name="details"
            rows={4}
            placeholder=" "
            required
            maxLength={5000}
            aria-invalid={shown.details ? true : undefined}
            aria-describedby={shown.details ? "err-details" : undefined}
          />
          <span>{copy.fields.details}</span>
          {shown.details && (
            <em id="err-details" className="err">
              {shown.details}
            </em>
          )}
        </label>
      </div>

      <div className="f-end">
        {state.message && (
          <p role="alert" className="alert">
            {state.message}
          </p>
        )}
        <p>
          {copy.privacyNote}{" "}
          <Link className="tl" href={href("/privacy")}>
            {ui.privacy}
          </Link>
        </p>
        <button className="go" type="submit" disabled={pending}>
          {pending ? copy.sending : copy.send}
          <GoArrow />
        </button>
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

function Field({
  name,
  label,
  hint,
  icon,
  type = "text",
  autoComplete,
  required,
  error,
}: {
  name: string;
  label: string;
  hint?: string;
  icon: ReactNode;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <label className={error ? "fl bad" : "fl"}>
      <i className="fi" aria-hidden>
        {icon}
      </i>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder=" "
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `err-${name}` : undefined}
      />
      <span>
        {label}
        {hint && <small>{hint}</small>}
      </span>
      <b className="ok" aria-hidden>
        <Check />
      </b>
      {error && (
        <em id={`err-${name}`} className="err">
          {error}
        </em>
      )}
    </label>
  );
}
