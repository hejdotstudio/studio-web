"use client";

import { Form } from "@base-ui/react/form";
import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";
import { ChipsField, RadioChipsField, TextField } from "@/components/ui/field";
import { useToast } from "@/components/ui/toast";
import { useI18n } from "@/i18n/client";
import type { Dictionary } from "@/i18n/dictionaries";
import { submitContact, type ContactState } from "./actions";

export function ContactForm({ copy }: { copy: Dictionary["contact"] }) {
  const { locale, ui, href } = useI18n();
  const [state, formAction, pending] = useActionState<ContactState, FormData>(
    submitContact,
    { status: "idle" },
  );
  const toast = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const handledSubmission = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (
      state.status !== "success" ||
      handledSubmission.current === state.submittedAt
    )
      return;
    handledSubmission.current = state.submittedAt;
    toast.add({ title: copy.toastTitle, description: copy.toastBody });
    formRef.current?.reset();
  }, [state.submittedAt, state.status, toast, copy.toastTitle, copy.toastBody]);

  return (
    <Form
      ref={formRef}
      action={formAction}
      // With JS, submit in a transition rather than through `action`: React resets a form after its
      // action runs, which would wipe the visitor's message when sending fails. `action` remains
      // for submits without JS. Base UI only calls this once the fields are valid.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => formAction(data));
      }}
      errors={state.errors}
      className="border-b border-cobalt-line"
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
        className="hidden"
      />
      <ChipsField
        index="01"
        name="services"
        label={copy.fields.services}
        options={copy.options.services}
        required
        requiredMessage={copy.errors.services}
      />
      <RadioChipsField
        index="02"
        name="budget"
        label={copy.fields.budget}
        options={copy.options.budgets}
      />
      <RadioChipsField
        index="03"
        name="timeline"
        label={copy.fields.timeline}
        options={copy.options.timelines}
      />
      <TextField
        index="04"
        name="name"
        label={copy.fields.name}
        autoComplete="name"
        required
        errorMessage={state.errors?.name ?? copy.errors.name}
      />
      <TextField
        index="05"
        name="email"
        label={copy.fields.email}
        type="email"
        autoComplete="email"
        required
        errorMessage={state.errors?.email ?? copy.errors.email}
      />
      <TextField
        index="06"
        name="company"
        label={copy.fields.company}
        autoComplete="organization"
      />
      <TextField
        index="07"
        name="details"
        label={copy.fields.details}
        multiline
        required
        minLength={10}
        placeholder={copy.detailsPlaceholder}
        errorMessage={state.errors?.details ?? copy.errors.detailsShort}
      />
      <div className="flex flex-col gap-4 border-t border-cobalt-line py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3">
          {state.message && (
            <p
              role="alert"
              className="text-sm font-medium text-error-on-cobalt"
            >
              {state.message}
            </p>
          )}
          <p className="text-sm text-cobalt-muted">
            {copy.footnote}
            <br />
            {copy.privacyNote}{" "}
            <Link
              href={href("/privacy")}
              className="text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
            >
              {ui.privacy}
            </Link>
            .
          </p>
        </div>
        <Button
          type="submit"
          tone="cobalt"
          variant="secondary"
          disabled={pending}
          focusableWhenDisabled
        >
          {pending ? copy.sending : copy.send}
          {!pending && (
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-300 ease-out-soft motion-safe:group-hover/button:translate-x-1"
            />
          )}
        </Button>
      </div>
    </Form>
  );
}
