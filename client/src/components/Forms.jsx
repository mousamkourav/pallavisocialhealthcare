import { useId, useState } from "react";
import { api } from "../lib/api.js";

export function FormMessage({ state }) {
  if (!state.message) return <div role="status" aria-live="polite" />;
  const tone = state.status === "success" ? "border-green-ink/30 bg-green-50 text-green-900" : "border-red-300 bg-red-50 text-red-800";
  return (
    <div role="status" aria-live="polite">
      <p className={`rounded border px-3 py-2 text-sm ${tone}`}>{state.message}</p>
    </div>
  );
}

export function FieldError({ id, message }) {
  if (!message) return null;
  return <p id={id} className="mt-1 text-xs font-medium text-red-700">{message}</p>;
}

/** Shared submit logic for the public forms. */
export function useFormSubmit(path, successMessage) {
  const [state, setState] = useState({ status: "idle", message: "", errors: {} });
  const [pending, setPending] = useState(false);
  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    setPending(true);
    try {
      await api(path, { method: "POST", body });
      setState({ status: "success", message: successMessage, errors: {} });
      form.reset();
    } catch (err) {
      setState({ status: "error", message: err.message || "Something went wrong. Please try again.", errors: err.data?.errors || {} });
    } finally {
      setPending(false);
    }
  }
  return { state, pending, onSubmit };
}

export function NewsletterForm({ cfg }) {
  const id = useId();
  const { state, pending, onSubmit } = useFormSubmit("/subscribe", cfg.successMessage);
  const err = state.errors;
  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto w-full max-w-[38rem]" aria-label="Newsletter sign-up">
      <label htmlFor={`${id}-email`} className="block text-xs text-ink">
        {cfg.emailLabel} <span aria-hidden="true">*</span>
      </label>
      <input id={`${id}-email`} name="email" type="email" required autoComplete="email" aria-invalid={err.email ? true : undefined} aria-describedby={err.email ? `${id}-email-err` : undefined} className="mt-1 h-10 w-full border-2 border-ink bg-white px-3 text-sm" />
      <FieldError id={`${id}-email-err`} message={err.email} />
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <label className="flex items-center gap-2 text-xs text-ink">
            <input type="checkbox" name="consent" value="yes" required aria-invalid={err.consent ? true : undefined} className="h-4 w-4 accent-ink" />
            {cfg.consentLabel} <span aria-hidden="true">*</span>
          </label>
          <FieldError id={`${id}-consent-err`} message={err.consent} />
        </div>
        <button type="submit" disabled={pending} className="h-10 w-full bg-ink px-6 text-sm font-semibold uppercase text-white transition-colors hover:bg-navy disabled:opacity-60 sm:w-44">
          {pending ? "Sending…" : cfg.buttonLabel}
        </button>
      </div>
      <div className="mt-3"><FormMessage state={state} /></div>
    </form>
  );
}

const inputCls = "mt-1 h-10 w-full border-2 border-[#5b5872] bg-white px-3 text-sm aria-[invalid=true]:border-red-600";

export function EnquiryForm({ buttonLabel = "Submit", successMessage }) {
  const id = useId();
  const { state, pending, onSubmit } = useFormSubmit("/enquiries", successMessage);
  const err = state.errors;
  const field = (name, label, props = {}, required = false) => (
    <div>
      <label htmlFor={`${id}-${name}`} className="text-xs text-ink">
        {label} {required ? <span className="text-red-700" aria-hidden="true">*</span> : null}
      </label>
      {props.as === "textarea" ? (
        <textarea id={`${id}-${name}`} name={name} rows={3} className={`${inputCls} h-auto py-2`} />
      ) : (
        <input id={`${id}-${name}`} name={name} required={required} className={inputCls} aria-invalid={err[name] ? true : undefined} aria-describedby={err[name] ? `${id}-${name}-err` : undefined} {...props} />
      )}
      <FieldError id={`${id}-${name}-err`} message={err[name]} />
    </div>
  );
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Enquiry form" className="space-y-4">
      {field("name", "Name", { autoComplete: "name" }, true)}
      {field("email", "Email", { type: "email", autoComplete: "email" }, true)}
      {field("phone", "Phone Number", { type: "tel", autoComplete: "tel", placeholder: "+91" })}
      {field("message", "Message", { as: "textarea" })}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={pending} className="h-10 w-full bg-green-ink text-sm font-semibold text-white transition-colors hover:bg-navy disabled:opacity-60">
        {pending ? "Sending…" : buttonLabel}
      </button>
      <FormMessage state={state} />
    </form>
  );
}
