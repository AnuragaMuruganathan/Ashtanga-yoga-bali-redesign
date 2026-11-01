"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Arrow, cx } from "@/components/ui";
import { site } from "@/content/site";
import { submitApplication } from "./actions";
import { APPLY_EVENT } from "./events";
import { fieldGroups, programField, type FieldDef, type FormState } from "./fields";

const inputClass =
  "mt-[5px] block min-h-11 w-full rounded-[var(--radius-control)] border border-line bg-white px-3.5 py-2 text-base text-ink placeholder:text-muted transition-colors focus:border-indigo focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo aria-[invalid=true]:border-om";

const groupByLegend = Object.fromEntries(fieldGroups.map((g) => [g.legend, g]));

/** The original questions, paced as a short guided conversation. */
type Step = { title: string; groups: (typeof fieldGroups)[number][]; extra: FieldDef[] };
const steps: Step[] = [
  { title: "About you", groups: [groupByLegend["About you"]], extra: [programField] },
  { title: "Your practice", groups: [groupByLegend["Your practice"]], extra: [] },
  { title: "Your stay & health", groups: [groupByLegend["Your stay"], groupByLegend["Health"]], extra: [] },
  { title: "Review", groups: [], extra: [] },
];
const REVIEW = steps.length;

const stepOfField = (name: string) =>
  steps.findIndex((s) => s.extra.some((f) => f.name === name) || s.groups.some((g) => g.fields.some((f) => f.name === name))) + 1;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Without JavaScript every question is shown on one page with a plain submit button.
// Declared in the same cascade layer as Tailwind's preflight [hidden] rule, so specificity decides.
const noScriptCss =
  "@layer base{[data-panel][hidden]{display:block!important}[data-noscript][hidden]{display:flex!important}[data-step-ui]{display:none!important}}";

export function ApplicationForm({ programs }: { programs: string[] }) {
  const [step, setStep] = useState(1);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [review, setReview] = useState<{ title: string; step: number; rows: { label: string; value: string }[] }[]>([]);

  const [state, action, pending] = useActionState<FormState, FormData>(async (prev, formData) => {
    setClientErrors({});
    const result = await submitApplication(prev, formData);
    if (result.status === "error" && result.fieldErrors) {
      const first = Object.keys(result.fieldErrors)[0];
      if (first) setStep(stepOfField(first) || 1);
    }
    return result;
  }, { status: "idle" });

  const form = useRef<HTMLFormElement>(null);
  const startedAt = useRef<HTMLInputElement>(null);
  const programInput = useRef<HTMLInputElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Time-to-fill spam guard. The first-seen time is kept across the form reset
  // that follows each submission, so correcting an answer is never penalised.
  const firstSeen = useRef(0);
  useEffect(() => {
    if (!firstSeen.current) firstSeen.current = Date.now();
    if (startedAt.current) startedAt.current.value = String(firstSeen.current);
  });

  // Prefill the program from ?program= (set by every "Sign up" link) after
  // hydration, so the form itself stays server-rendered. The page can be kept
  // alive by <Activity>, so only replace the field if the visitor has not typed in it.
  const prefilled = useRef("");
  useEffect(() => {
    const apply = (program: string | null) => {
      const input = programInput.current;
      if (!program || !input) return;
      if (!input.value || input.value === prefilled.current) {
        input.value = program;
        prefilled.current = program;
      }
    };
    apply(new URLSearchParams(window.location.search).get("program"));
    // Program tiles on this page announce their choice before jumping here.
    const onChoose = (e: Event) => apply((e as CustomEvent<string>).detail);
    window.addEventListener(APPLY_EVENT, onChoose);
    return () => window.removeEventListener(APPLY_EVENT, onChoose);
  }, []);

  // After moving between steps, bring the new step into view and announce it.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    form.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    stepHeading.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    if (state.status === "error") {
      // Focus the first answer that needs fixing, or the summary for general errors.
      const firstInvalid = form.current?.querySelector<HTMLElement>(
        "[data-panel]:not([hidden]) [aria-invalid=true], [data-panel]:not([hidden]) fieldset[aria-describedby] input",
      );
      (firstInvalid ?? summary.current)?.focus();
    }
    if (state.status === "success") success.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={success} tabIndex={-1} className="border-l-2 border-indigo bg-indigo-soft p-[var(--pad)] outline-none" role="status">
        <h3 className="text-h3">Thank you, {state.name}.</h3>
        <p className="mt-[5px] max-w-[56ch]">
          Your application has been sent. Replies may take up to 7 days. Please check your spam folder and add{" "}
          <a href={`mailto:${site.email}`} className="link-inline">
            {site.email}
          </a>{" "}
          to your contacts.
        </p>
      </div>
    );
  }

  const serverErrors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const errors = { ...serverErrors, ...clientErrors };
  const values = state.status === "error" ? state.values ?? {} : {};

  const fieldsOf = (n: number): FieldDef[] => {
    const s = steps[n - 1];
    return [...s.extra, ...s.groups.flatMap((g) => g.fields)];
  };

  const validateStep = (n: number) => {
    const el = form.current;
    if (!el) return true;
    const data = new FormData(el);
    const found: Record<string, string> = {};
    for (const f of fieldsOf(n)) {
      const value = String(data.get(f.name) ?? "").trim();
      if (f.required && !value) found[f.name] = f.kind === "radio" ? "Please choose an option." : "This field is required.";
      else if (f.kind === "email" && value && !EMAIL.test(value)) found[f.name] = "Please enter a valid email address.";
    }
    const cleared = Object.fromEntries(Object.entries(clientErrors).filter(([k]) => !fieldsOf(n).some((f) => f.name === k)));
    setClientErrors({ ...cleared, ...found });
    if (Object.keys(found).length) {
      requestAnimationFrame(() =>
        el.querySelector<HTMLElement>(`[data-panel="${n}"] [aria-invalid=true], [data-panel="${n}"] fieldset[aria-describedby] input`)?.focus(),
      );
      return false;
    }
    return true;
  };

  const goTo = (n: number) => {
    if (n === REVIEW && form.current) {
      const data = new FormData(form.current);
      setReview(
        steps.slice(0, -1).map((s, i) => ({
          title: s.title,
          step: i + 1,
          rows: fieldsOf(i + 1).map((f) => ({ label: f.label, value: String(data.get(f.name) ?? "").trim() })),
        })),
      );
    }
    moved.current = true;
    setStep(n);
  };

  const next = () => {
    if (validateStep(step)) goTo(step + 1);
  };

  return (
    <form
      ref={form}
      action={action}
      noValidate
      className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
      onKeyDown={(e) => {
        // Enter moves forward through the steps instead of submitting early.
        if (e.key === "Enter" && step < REVIEW && (e.target as HTMLElement).tagName === "INPUT") {
          e.preventDefault();
          next();
        }
      }}
    >
      <noscript>
        <style>{noScriptCss}</style>
      </noscript>

      {/* Progress */}
      <nav aria-label="Application steps" data-step-ui className="mb-[5px]">
        <ol className="grid grid-cols-4 gap-[5px]">
          {steps.map((s, i) => {
            const n = i + 1;
            const done = n < step;
            const current = n === step;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  disabled={!done}
                  onClick={() => goTo(n)}
                  aria-current={current ? "step" : undefined}
                  className="group block w-full text-left disabled:cursor-default"
                >
                  <span
                    className={cx(
                      "block h-1 rounded-full transition-colors duration-500",
                      done || current ? "bg-indigo" : "bg-line",
                    )}
                  />
                  <span
                    className={cx(
                      "mt-[5px] hidden text-small sm:block",
                      current ? "font-medium text-ink" : done ? "text-indigo group-hover:underline" : "text-muted",
                    )}
                  >
                    {s.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-[5px] text-small text-ink sm:hidden">
          Step {step} of {steps.length}: {steps[step - 1].title}
        </p>
      </nav>

      {state.status === "error" && (
        <div
          ref={summary}
          tabIndex={-1}
          role="alert"
          className="mb-[5px] border-l-2 border-om bg-om/5 p-[var(--pad)] text-ink outline-none"
        >
          {state.message}
        </div>
      )}

      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <datalist id="program-options">
        {programs.map((p) => (
          <option key={p} value={p} />
        ))}
      </datalist>

      {steps.slice(0, -1).map((s, i) => {
        const n = i + 1;
        return (
          <section key={s.title} data-panel={n} hidden={step !== n} aria-labelledby={`step-${n}-title`} className="space-y-[5px]">
            <h3 id={`step-${n}-title`} ref={step === n ? stepHeading : undefined} tabIndex={-1} className="text-h3 outline-none">
              {s.title}
            </h3>
            {s.extra.map((f) => (
              <Field
                key={f.name}
                field={f}
                error={errors[f.name]}
                defaultValue={values[f.name]}
                list="program-options"
                inputRef={f.name === programField.name ? programInput : undefined}
              />
            ))}
            {s.groups.map((group) => (
              <fieldset key={group.legend}>
                {s.groups.length > 1 && (
                  <legend className="mb-[5px] w-full border-b border-line pb-[5px] font-display text-[1.2rem] text-ink">{group.legend}</legend>
                )}
                {s.groups.length === 1 && <legend className="sr-only">{group.legend}</legend>}
                <div className="grid gap-[5px] sm:grid-cols-2 sm:items-end">
                  {group.fields.map((f) => (
                    <div key={f.name} className={cx(f.kind === "textarea" || f.label.length > 60 ? "sm:col-span-2" : "")}>
                      <Field field={f} error={errors[f.name]} defaultValue={values[f.name]} />
                    </div>
                  ))}
                </div>
              </fieldset>
            ))}
          </section>
        );
      })}

      {/* Review (JavaScript only) */}
      <section data-step-ui hidden={step !== REVIEW} aria-labelledby="step-review-title">
        <h3 id="step-review-title" ref={step === REVIEW ? stepHeading : undefined} tabIndex={-1} className="text-h3 outline-none">
          Review
        </h3>
        <p className="mt-[5px] max-w-[56ch] text-muted">Please check your answers before sending.</p>
        <div className="mt-[5px] space-y-[5px]">
          {review.map((group) => (
            <div key={group.title}>
              <div className="flex items-baseline justify-between gap-[5px] border-b border-line pb-[5px]">
                <h4 className="font-display text-[1.2rem] text-ink">{group.title}</h4>
                <button
                  type="button"
                  onClick={() => goTo(group.step)}
                  className="min-h-11 text-sm font-medium text-indigo underline decoration-indigo/30 underline-offset-4 hover:decoration-indigo"
                >
                  Edit<span className="sr-only"> {group.title}</span>
                </button>
              </div>
              <dl className="divide-y divide-line">
                {group.rows.map((r) => (
                  <div key={r.label} className="grid gap-[5px] py-[5px] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                    <dt className="text-sm text-muted">{r.label}</dt>
                    <dd className="whitespace-pre-wrap break-words text-ink">{r.value || "—"}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Step navigation */}
      <div data-step-ui className="mt-[5px] flex flex-col-reverse gap-[5px] border-t border-line pt-[5px] sm:flex-row sm:items-center sm:justify-between">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="inline-flex min-h-12 items-center gap-[5px] self-start rounded-full px-[5px] font-medium text-indigo hover:text-indigo-deep"
          >
            <Arrow className="rotate-180" /> Back
          </button>
        ) : (
          <p className="max-w-md text-small text-muted">Fields marked * are required.</p>
        )}
        {step < REVIEW ? (
          <button
            type="button"
            onClick={next}
            className="group inline-flex min-h-12 items-center justify-center gap-[5px] rounded-[var(--radius-control)] bg-indigo px-3.5 font-medium text-white transition-colors hover:bg-indigo-deep"
          >
            {step === REVIEW - 1 ? "Review answers" : "Continue"}
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        ) : (
          <SubmitButton pending={pending} />
        )}
      </div>

      {/* Plain submit for visitors without JavaScript */}
      <div data-noscript hidden className="mt-[5px] items-center justify-end border-t border-line pt-[5px]">
        <SubmitButton pending={false} />
      </div>
    </form>
  );
}

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="group inline-flex min-h-12 items-center justify-center gap-[5px] rounded-[var(--radius-control)] bg-indigo px-3.5 font-medium text-white transition-colors hover:bg-indigo-deep disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? "Sending…" : "Send application"}
      <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

function Field({
  field,
  error,
  defaultValue,
  list,
  inputRef,
}: {
  field: FieldDef;
  error?: string;
  defaultValue?: string;
  list?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}) {
  const id = `f-${field.name}`;
  const errorId = `${id}-error`;
  const label = (
    <>
      {field.label}
      {field.required && (
        <span aria-hidden="true" className="text-om">
          {" "}
          *
        </span>
      )}
    </>
  );
  const common = {
    id,
    name: field.name,
    required: field.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    defaultValue,
  };

  if (field.kind === "radio") {
    return (
      <fieldset aria-describedby={error ? errorId : undefined}>
        <legend className="font-medium text-ink">{label}</legend>
        <div className="mt-[5px] flex flex-wrap gap-[5px]">
          {field.options?.map((opt) => (
            <label
              key={opt}
              className="inline-flex min-h-11 cursor-pointer items-center gap-[5px] rounded-[var(--radius-control)] border border-line px-3.5 has-[:checked]:border-indigo has-[:checked]:bg-indigo-soft"
            >
              <input
                type="radio"
                name={field.name}
                value={opt}
                defaultChecked={defaultValue === opt}
                required={field.required}
                className="size-4 accent-indigo"
              />
              {opt}
            </label>
          ))}
        </div>
        {error && <FieldError id={errorId}>{error}</FieldError>}
      </fieldset>
    );
  }

  return (
    <div>
      <label htmlFor={id} className="block font-medium leading-snug text-ink">
        {label}
      </label>
      {field.kind === "textarea" ? (
        <textarea {...common} rows={4} className={cx(inputClass, "resize-y")} />
      ) : (
        <input
          {...common}
          ref={inputRef}
          type={field.kind}
          autoComplete={field.autoComplete}
          inputMode={field.inputMode}
          placeholder={field.placeholder}
          spellCheck={field.kind === "email" || field.spellCheck === false ? false : undefined}
          list={list}
          className={inputClass}
        />
      )}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-[5px] text-small text-om">
      {children}
    </p>
  );
}
