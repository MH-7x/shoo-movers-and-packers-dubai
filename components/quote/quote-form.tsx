import { useId } from "react";

import { Button, type ButtonVariant } from "@/components/ui/button";
import { siteConfig, toWhatsAppHref } from "@/lib/site";

const boxed =
  "rounded-button border border-[#d9d9d9] bg-white px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";
const underlined =
  "border-0 border-b-2 border-secondary/60 bg-transparent px-0 py-2 outline-none focus-visible:border-secondary";
const base = "w-full text-base text-secondary placeholder:text-[#6b6b6b]";

/**
 * Shared quote form used by quote-v1/v2/v3.
 * TODO: add an `action` (server action or endpoint) when submission is wired up.
 */
export function QuoteForm({
  className,
  buttonVariant = "dark",
  underline = false,
  buttonLabel = "Get A Quote",
}: {
  className?: string;
  buttonVariant?: ButtonVariant;
  buttonLabel?: string;
  /** Minimal underlined fields instead of boxed ones. */
  underline?: boolean;
}) {
  const fieldClasses = `${base} ${underline ? underlined : boxed}`;
  const id = useId();

  return (
    <form className={className}>
      <div>
        <label
          htmlFor={`${id}-name`}
          className="mb-1.5 block text-sm font-semibold text-secondary "
        >
          Name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          required
          className={fieldClasses}
        />
      </div>

      <div>
        <label
          htmlFor={`${id}-phone`}
          className="mb-1.5 block text-sm font-semibold text-secondary"
        >
          Phone No
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="05X XXX XXXX"
          required
          className={fieldClasses}
        />
      </div>

      <div>
        <label
          htmlFor={`${id}-type`}
          className="mb-1.5 block text-sm font-semibold text-secondary"
        >
          Moving Type
        </label>
        <select
          id={`${id}-type`}
          name="movingType"
          required
          defaultValue=""
          className={`${fieldClasses} invalid:text-[#6b6b6b]`}
        >
          <option value="" disabled>
            Select moving type
          </option>
          <option value="home">House Moving</option>
          <option value="villa">Villa Moving</option>
          <option value="apartment">Apartment Moving</option>
          <option value="office">Office Moving</option>
          <option value="furniture">Furniture Only</option>
          <option value="moving_storage">Moving & Storage</option>
          <option value="other">Other</option>
        </select>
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
          name="date"
          type="date"
          className={fieldClasses}
        />
      </div>

      <div className="sm:col-span-full">
        <label
          htmlFor={`${id}-details`}
          className="mb-1.5 block text-sm font-semibold text-secondary"
        >
          Moving Details
        </label>
        <textarea
          id={`${id}-details`}
          name="details"
          rows={3}
          placeholder="Moving from, moving to and what needs to be moved"
          className={`${fieldClasses} resize-y`}
        />
      </div>

      <Button
        type="submit"
        variant={buttonVariant}
        size="lg"
        className="sm:col-span-full"
      >
        {buttonLabel}
      </Button>

      <p className="sm:col-span-full text-center">
        For quick quotes, contact us{" "}
        <a
          className="underline text-whatsapp"
          href={toWhatsAppHref(siteConfig.whatsapp)}
        >
          directly on WhatsApp
        </a>
        .
      </p>
    </form>
  );
}
