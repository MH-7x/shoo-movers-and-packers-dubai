import { useId } from "react";

import type { ProcessProps } from "@/components/process/types";

/** Variant A: icon route. Two-tone icons on a dashed route, 3 steps per row on desktop. */
export function ProcessRoute({ heading, description, steps, cta, hideBadge }: ProcessProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="max-w-3xl">
          <h2
            id={headingId}
            className="text-2xl font-bold sm:text-3xl lg:text-4xl lg:leading-tight"
          >
            {heading}
          </h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed sm:text-lg">
            {description}
          </div>
        </header>

        <ol role="list" className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-14">
          {steps.map(({ id, title, description, icon }, i) => (
            <li key={id} className="group relative">
              <span
                aria-hidden="true"
                className="relative block size-[4.5rem] rounded-2xl bg-primary/25 p-3.5 text-secondary"
              >
                {icon}
                {!hideBadge && (
                  <b className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-secondary text-sm text-primary">
                    {i + 1}
                  </b>
                )}
              </span>
              {/* Dashed route line to the next step. Hidden on the last card of
                  each 3-up row and on the final step. Decided here rather than
                  with `group-nth-[3n]:hidden lg:block`, because cn() cannot
                  resolve two competing `display` utilities and `lg:block` won
                  on stylesheet order, leaving the line hanging past the grid. */}
              {(i + 1) % 3 !== 0 && i !== steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-9 left-24 -right-10 hidden border-t-2 border-dashed border-secondary/25 lg:block"
                />
              )}
              <h3 className="mt-5 text-lg font-bold sm:text-xl">{title}</h3>
              <div className="mt-2 space-y-3 leading-relaxed">{description}</div>
            </li>
          ))}
        </ol>

        {cta && (
          <div className="mt-12 rounded-card bg-neutral p-6 text-center text-lg sm:p-8 lg:mt-16">
            {cta}
          </div>
        )}
      </div>
    </section>
  );
}
