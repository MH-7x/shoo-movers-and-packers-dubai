"use client";

import { useActionState, useEffect, useId, useRef } from "react";

import { Button, type ButtonVariant } from "@/components/ui/button";
import { submitQuote } from "@/lib/quote-action";
import { initialQuoteState, type QuoteField } from "@/lib/quote-types";
import { siteConfig, toWhatsAppHref } from "@/lib/site";

const boxed =
  "rounded-button border border-[#d9d9d9] bg-white px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";
const underlined =
  "border-0 border-b-2 border-secondary/60 bg-transparent px-0 py-2 outline-none focus-visible:border-secondary";
const base = "w-full text-base text-secondary placeholder:text-[#6b6b6b]";

/** Today in Asia/Dubai (UTC+4, no DST). */
function todayInDubai(): string {
  return new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/**
 * Puts today's Dubai date on the date input as `min`, after hydration.
 *
 * The input element is the external system here, and writing the attribute to
 * it directly is deliberate on two counts. Reading the clock during render
 * would bake the build date into the prerendered HTML and freeze `min`
 * forever, which `cacheComponents` rejects outright; holding the value in
 * state and setting it from an effect would instead trigger a cascading render
 * on every mount of the form. The server action re-checks the date regardless,
 * so this is only a convenience for the native picker.
 */
function useEarliestMovingDate() {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.setAttribute("min", todayInDubai());
  }, []);

  return ref;
}

/** Validation message for one field, linked to it by id. */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-semibold text-[#b00020]">
      {message}
    </p>
  );
}

/** Visual required marker. The native `required` attribute carries the semantics. */
function RequiredMark() {
  return (
    <span className="text-[#b00020]" aria-hidden="true">
      {" *"}
    </span>
  );
}

/**
 * Shared quote form used by quote-v1/v2/v3.
 *
 * A Client Component so that `useActionState` can show validation errors and a
 * delivery result inline. Submission itself is the `submitQuote` server action
 * in lib/quote-action.ts — before this, the form had no `action` at all and
 * every lead was lost to a GET that put the customer's name and phone number
 * in the URL.
 */
export function QuoteForm({
  className,
  buttonVariant = "dark",
  underline = false,
  buttonLabel = "Get A Quote",
  detailed = false,
}: {
  className?: string;
  buttonVariant?: ButtonVariant;
  buttonLabel?: string;
  /** Minimal underlined fields instead of boxed ones. */
  underline?: boolean;
  /** Adds "Moving from" and "Moving to", and asks for home size instead of moving type. */
  detailed?: boolean;
}) {
  const fieldClasses = `${base} ${underline ? underlined : boxed}`;
  const id = useId();
  const [state, formAction, pending] = useActionState(
    submitQuote,
    initialQuoteState,
  );
  const dateRef = useEarliestMovingDate();

  const { errors, values } = state;

  /** Wires a field to its error message for assistive tech. */
  const field = (name: QuoteField) =>
    errors[name]
      ? {
          "aria-invalid": true as const,
          "aria-describedby": `${id}-${name}-error`,
        }
      : {};

  return (
    <form action={formAction} className={className} noValidate>
      {/* Honeypot. Hidden from sight and from assistive tech; bots fill it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input
          id={`${id}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label
          htmlFor={`${id}-name`}
          className="mb-1.5 block text-sm font-semibold text-secondary"
        >
          Name
          <RequiredMark />
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          required
          defaultValue={values.name ?? ""}
          className={fieldClasses}
          {...field("name")}
        />
        <FieldError id={`${id}-name-error`} message={errors.name} />
      </div>

      <div>
        <label
          htmlFor={`${id}-phone`}
          className="mb-1.5 block text-sm font-semibold text-secondary"
        >
          {detailed ? "Phone or WhatsApp" : "Phone No"}
          <RequiredMark />
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="05X XXX XXXX"
          required
          defaultValue={values.phone ?? ""}
          className={fieldClasses}
          {...field("phone")}
        />
        <FieldError id={`${id}-phone-error`} message={errors.phone} />
      </div>

      {detailed &&
        (
          [
            ["moveFrom", "Moving from"],
            ["moveTo", "Moving to"],
          ] as const
        ).map(([name, label]) => (
          <div key={name}>
            <label
              htmlFor={`${id}-${name}`}
              className="mb-1.5 block text-sm font-semibold text-secondary"
            >
              {label}
            </label>
            <input
              id={`${id}-${name}`}
              name={name}
              type="text"
              placeholder="Area or building"
              defaultValue={values[name] ?? ""}
              className={fieldClasses}
              {...field(name)}
            />
            <FieldError id={`${id}-${name}-error`} message={errors[name]} />
          </div>
        ))}

      <div>
        <label
          htmlFor={`${id}-type`}
          className="mb-1.5 block text-sm font-semibold text-secondary"
        >
          {detailed ? "Home size" : "Moving Type"}
          <RequiredMark />
        </label>
        <select
          id={`${id}-type`}
          name="movingType"
          required
          defaultValue={values.movingType ?? ""}
          className={`${fieldClasses} invalid:text-[#6b6b6b]`}
          {...field("movingType")}
        >
          <option value="" disabled>
            {detailed ? "Select home size" : "Select moving type"}
          </option>
          {detailed ? (
            <>
              <option value="studio">Studio</option>
              <option value="1br">1BR</option>
              <option value="2br">2BR</option>
              <option value="3br">3BR</option>
              <option value="villa">Villa</option>
              <option value="few_items">Few items</option>
              <option value="office">Office</option>
            </>
          ) : (
            <>
              <option value="home">House Moving</option>
              <option value="villa">Villa Moving</option>
              <option value="apartment">Apartment Moving</option>
              <option value="office">Office Moving</option>
              <option value="furniture">Furniture Only</option>
              <option value="moving_storage">Moving &amp; Storage</option>
              <option value="other">Other</option>
            </>
          )}
        </select>
        <FieldError id={`${id}-movingType-error`} message={errors.movingType} />
      </div>

      <div>
        <label
          htmlFor={`${id}-date`}
          className="mb-1.5 block text-sm font-semibold text-secondary"
        >
          Moving Date
        </label>
        <input
          id={`${id}-date`}
          ref={dateRef}
          name="date"
          type="date"
          defaultValue={values.date ?? ""}
          className={fieldClasses}
          {...field("date")}
        />
        <FieldError id={`${id}-date-error`} message={errors.date} />
      </div>

      <div className="sm:col-span-full">
        <label
          htmlFor={`${id}-details`}
          className="mb-1.5 block text-sm font-semibold text-secondary"
        >
          {detailed ? "Notes" : "Moving Details"}
        </label>
        <textarea
          id={`${id}-details`}
          name="details"
          rows={3}
          placeholder={
            detailed
              ? "Anything else we should know"
              : "Moving from, moving to and what needs to be moved"
          }
          defaultValue={values.details ?? ""}
          className={`${fieldClasses} resize-y`}
          {...field("details")}
        />
        <FieldError id={`${id}-details-error`} message={errors.details} />
      </div>

      <Button
        type="submit"
        variant={buttonVariant}
        size="lg"
        disabled={pending}
        className="sm:col-span-full"
      >
        {pending ? "Sending…" : buttonLabel}
      </Button>

      {/* Announced to screen readers as soon as the action returns. */}
      <p
        role="status"
        aria-live="polite"
        className={
          "sm:col-span-full text-center " +
          (state.status === "success"
            ? " text-green-700"
            : state.status === "error"
              ? "font-semibold text-[#b00020]"
              : "sr-only")
        }
      >
        {state.message}
      </p>

      <p className="sm:col-span-full text-center">
        For quick quotes, contact us{" "}
        <a
          className="underline text-whatsapp"
          href={toWhatsAppHref(siteConfig.whatsapp, siteConfig.whatsappMessage)}
        >
          directly on WhatsApp
        </a>
        .
      </p>
    </form>
  );
}
