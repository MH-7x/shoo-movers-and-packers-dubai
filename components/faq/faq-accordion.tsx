import { Plus } from "lucide-react";
import { useId } from "react";

import { FaqSchema } from "@/components/faq/faq-schema";
import type { FaqProps } from "@/components/faq/types";

/** Centered header and white accordion cards on a neutral band. Native <details>, so no JavaScript. */
export function FaqAccordion({ heading, description, items }: FaqProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="bg-neutral px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2
            id={headingId}
            className="text-2xl font-bold sm:text-3xl lg:text-4xl lg:leading-tight"
          >
            {heading}
          </h2>
          {description && (
            <div className="mt-4 space-y-3 text-base leading-relaxed sm:text-lg">
              {description}
            </div>
          )}
        </div>

        <div className="mt-8 space-y-3 lg:mt-12">
          {items.map((item, i) => (
            <div key={item.id}>
              <details
                name={headingId}
                open={i === 0}
                className="faq-item group rounded-card bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:px-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base leading-snug font-bold sm:text-lg">
                    {item.question}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-secondary group-hover:bg-primary-hover"
                  >
                    <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" />
                  </span>
                </summary>
                <div className="space-y-3 px-5 pb-6 leading-relaxed sm:px-6">
                  {item.answer}
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>
      <FaqSchema items={items} />
    </section>
  );
}
