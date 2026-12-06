import { useId } from "react";

import type { WhyChooseUsProps } from "@/components/why-choose-us/types";
import { cn } from "@/lib/utils";

/** Dark split layout: sticky intro on the left, a stack of icon cards on the right. */
export function WhySplit({ heading, description, items }: WhyChooseUsProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="bg-dark px-4 py-14 text-white/75 sm:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id={headingId}
            className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl lg:leading-tight"
          >
            {heading}
          </h2>
          <div className="mt-5 space-y-3 text-[0.9375rem] leading-relaxed sm:text-base">
            {description}
          </div>
        </header>

        <ul role="list" className="grid gap-3 sm:gap-4">
          {items.map(({ id, title, description, icon, featured }) => (
            <li
              key={id}
              className={cn(
                "flex gap-4 rounded-card border border-white/10 p-4 sm:gap-5 sm:p-6",
                featured ? "bg-white/10" : "bg-white/5",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-11 shrink-0 place-items-center rounded-full sm:size-12 [&>svg]:size-5",
                  featured
                    ? "bg-primary text-secondary"
                    : "bg-white/10 text-primary",
                )}
              >
                {icon}
              </span>
              <div>
                <h3 className="text-lg font-bold text-white sm:text-xl">
                  {title}
                </h3>
                <div className="mt-1.5 space-y-3 text-[0.9375rem] leading-relaxed sm:text-base">
                  {description}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
