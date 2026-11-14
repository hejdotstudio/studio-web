"use client";

import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";
import { Field } from "@base-ui/react/field";
import { Fieldset } from "@base-ui/react/fieldset";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import type { ComponentProps } from "react";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

// Form controls are designed for the cobalt contact page (paper on cobalt).

const rowClasses =
  "grid gap-3 border-t border-cobalt-line py-6 md:grid-cols-12 md:gap-x-10";
const labelClasses = "label text-cobalt-muted md:col-span-4";
const errorClasses = "mt-2 text-sm text-error-on-cobalt";

type TextFieldProps = {
  name: string;
  label: string;
  index: string;
  multiline?: boolean;
  /** Replaces the browser's own validation text, which follows the browser's language, not the page's. */
  errorMessage?: string;
} & Omit<ComponentProps<"input">, "name">;

export function TextField({
  name,
  label,
  index,
  multiline,
  required,
  errorMessage,
  ...props
}: TextFieldProps) {
  const { ui } = useI18n();
  const controlClasses =
    "w-full border-0 border-b border-cobalt-line bg-transparent pb-2 text-lg text-paper outline-none transition-colors duration-150 placeholder:text-cobalt-muted/70 focus:border-paper data-invalid:border-error-on-cobalt";

  return (
    <Field.Root name={name} className={rowClasses}>
      <Field.Label className={labelClasses}>
        <span className="mr-3 text-paper">{index}</span>
        {label}
        {!required && (
          <span className="ml-2 normal-case opacity-80">({ui.optional})</span>
        )}
      </Field.Label>
      <div className="md:col-span-8">
        {multiline ? (
          <Field.Control
            required={required}
            render={<textarea rows={4} />}
            className={cn(controlClasses, "resize-y")}
            placeholder={props.placeholder}
          />
        ) : (
          <Field.Control
            required={required}
            className={controlClasses}
            {...props}
          />
        )}
        <Field.Error className={errorClasses}>{errorMessage}</Field.Error>
      </div>
    </Field.Root>
  );
}

const chipClasses =
  "pixel-frame inline-flex h-10 cursor-pointer items-center gap-2 px-3.5 text-sm text-paper transition-colors duration-150 select-none [--pixel-line:var(--color-cobalt-line)] hover:[--pixel-line:var(--color-paper)] has-data-checked:text-cobalt has-data-checked:[--pixel-fill:var(--color-paper)] has-data-checked:[--pixel-line:var(--color-paper)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-paper";

type ChoiceFieldProps = {
  name: string;
  label: string;
  index: string;
  options: string[];
  required?: boolean;
  /** Shown when `required` and nothing is picked. */
  requiredMessage?: string;
};

/** Multi-select chips (Base UI CheckboxGroup). */
export function ChipsField({
  name,
  label,
  index,
  options,
  required,
  requiredMessage,
}: ChoiceFieldProps) {
  return (
    <Field.Root
      name={name}
      className={rowClasses}
      validate={(value) =>
        required && (!Array.isArray(value) || value.length === 0)
          ? (requiredMessage ?? null)
          : null
      }
    >
      <Fieldset.Root
        render={<CheckboxGroup defaultValue={[]} />}
        className="contents"
      >
        <Fieldset.Legend className={labelClasses}>
          <span className="mr-3 text-paper">{index}</span>
          {label}
        </Fieldset.Legend>
        <div className="md:col-span-8">
          <div className="flex flex-wrap gap-2">
            {options.map((option) => (
              <Field.Item key={option}>
                <Field.Label className={chipClasses}>
                  <Checkbox.Root value={option} className="sr-only" />
                  {option}
                </Field.Label>
              </Field.Item>
            ))}
          </div>
          <Field.Error className={errorClasses} />
        </div>
      </Fieldset.Root>
    </Field.Root>
  );
}

/** Single-select chips (Base UI RadioGroup). */
export function RadioChipsField({
  name,
  label,
  index,
  options,
  required,
}: ChoiceFieldProps) {
  return (
    <Field.Root name={name} className={rowClasses}>
      <Fieldset.Root
        render={<RadioGroup required={required} />}
        className="contents"
      >
        <Fieldset.Legend className={labelClasses}>
          <span className="mr-3 text-paper">{index}</span>
          {label}
        </Fieldset.Legend>
        <div className="md:col-span-8">
          <div className="flex flex-wrap gap-2">
            {options.map((option) => (
              <Field.Item key={option}>
                <Field.Label className={chipClasses}>
                  <Radio.Root value={option} className="sr-only" />
                  {option}
                </Field.Label>
              </Field.Item>
            ))}
          </div>
          <Field.Error className={errorClasses} />
        </div>
      </Fieldset.Root>
    </Field.Root>
  );
}
