import { useId } from "react";

import type { PricingProps } from "@/components/pricing/types";

/** Variant B: dark price list. Centered intro, slim table with large yellow prices, two-column closing text. */
export function PricingList({
  heading,
  description,
  table,
  note,
  body,
  cta,
}: PricingProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="bg-dark px-4 py-14 text-white/75 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-5xl md:px-10">
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id={headingId}
            className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl lg:leading-tight"
          >
            {heading}
          </h2>
          <div className="mt-5 space-y-3 leading-relaxed">{description}</div>
        </header>

        <table
          aria-labelledby={headingId}
          className="mx-auto mt-10 w-full max-w-3xl text-left lg:mt-14"
        >
          <thead className="text-sm tracking-wide text-white/60 uppercase">
            <tr>
              <th scope="col" className="pb-3 font-semibold">
                {table.headers[0]}
              </th>
              <th scope="col" className="pb-3 text-right font-semibold">
                {table.headers[1]}
              </th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map(({ id, label, price }) => (
              <tr key={id} className="border-t border-white/15">
                <th
                  scope="row"
                  className="py-5 text-base font-semibold text-white sm:text-lg"
                >
                  {label}
                </th>
                <td className="py-5 text-right text-lg font-bold whitespace-nowrap text-primary sm:text-2xl">
                  {price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {note && (
          <div className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/60">
            {note}
          </div>
        )}

        {body && (
          <div className="mt-12 grid gap-4 leading-relaxed lg:mt-16 lg:grid-cols-2 lg:gap-10">
            {body}
          </div>
        )}
        {cta && (
          <div className="mt-10 rounded-card bg-primary p-6 text-center text-lg text-secondary sm:p-8">
            {cta}
          </div>
        )}
      </div>
    </section>
  );
}
