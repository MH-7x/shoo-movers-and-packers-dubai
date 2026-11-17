import { Phone } from "lucide-react";

import { QuoteForm } from "@/components/quote/quote-form";
import { siteConfig, toTelHref } from "@/lib/site";

/** V2: split band. Yellow panel with headline and phone, minimal form on white. */
export function QuoteV2() {
  return (
    <section aria-labelledby="quote-v2-heading" className="grid lg:grid-cols-2">
      <div className="flex flex-col justify-center bg-secondary-hover px-4 py-14 sm:px-10 lg:px-16 lg:py-24 md:text-start text-center">
        <h2
          id="quote-v2-heading"
          className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
        >
          Request a Quote for Your{" "}
          <span className="border-b-2 border-primary">Dubai Move</span>
        </h2>
        <p className="mt-4 text-white">Prefer to talk? Call us any time.</p>
        <a
          href={toTelHref(siteConfig.phone)}
          className="mt-3 inline-flex items-center gap-2 text-xl font-bold text-primary md:justify-start justify-center"
        >
          <Phone aria-hidden="true" className="size-5" />
          {siteConfig.phoneDisplay}
        </a>

        <p className="mt-8 text-white">
          Tell us what you are moving, your current and new locations, preferred
          moving date and any access details you already know. <br /> We will
          review the requirements and arrange the next step for your quote.
        </p>
      </div>

      <div className="flex flex-col bg-white px-4 py-14 sm:px-10 lg:px-16 justify-center">
        <QuoteForm
          underline
          className="grid w-full max-w-xl grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 "
        />
      </div>
    </section>
  );
}
