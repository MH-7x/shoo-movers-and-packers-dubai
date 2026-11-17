import {
  includedHeading,
  includedIntro,
  includedSteps,
} from "@/components/included/included-content";
import { stepIcons } from "@/components/included/included-icons";
import { cn } from "@/lib/utils";

/** What's included: centered intro, then 3 + 2 cards with custom two-tone SVG icons. */
export function IncludedIllustrated() {
  return (
    <section
      aria-labelledby="included-heading"
      className="bg-neutral/60 px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="included-heading"
            className="text-2xl font-bold text-secondary sm:text-3xl lg:text-4xl lg:leading-tight"
          >
            {includedHeading}
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-4 block h-1.5 w-14 rounded-full bg-primary"
          />
          <p className="mt-5 text-[0.9375rem] leading-relaxed sm:text-base">
            {includedIntro}
          </p>
        </div>

        <ol role="list" className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-6">
          {includedSteps.map((step, i) => {
            const optional = i === includedSteps.length - 1;
            return (
              <li
                key={step.id}
                className={cn(
                  "relative overflow-hidden rounded-card border-2 bg-white p-6 sm:p-7 lg:col-span-2",
                  optional
                    ? "border-dashed border-primary-hover sm:col-span-2"
                    : "border-white shadow-[0_10px_30px_-18px_rgb(0_0_0/0.35)]",
                  i === 3 && "lg:col-start-2",
                )}
              >
                {/* Brand accent edge */}

                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="size-[4.5rem] rounded-2xl bg-primary/25 p-3 text-secondary"
                  >
                    {stepIcons[i]}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-secondary sm:text-xl">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed sm:text-base">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
