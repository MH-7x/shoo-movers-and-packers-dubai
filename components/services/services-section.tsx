import type { ReactNode } from "react";

import {
  ServiceCard,
  type ServiceCardProps,
} from "@/components/services/service-card";

type ServicesSectionProps = {
  heading: string;
  /** Intro under the heading. Any React content. */
  description: ReactNode;
  services: (ServiceCardProps & { id: string })[];
  /** Optional content under the cards, e.g. a call to action. */
  footer?: ReactNode;
};

export function ServicesSection({
  heading,
  description,
  services,
  footer,
}: ServicesSectionProps) {
  return (
    <section
      aria-labelledby="services-heading"
      className="px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        {/* Long intro: stacked on mobile, heading left / copy right on desktop. */}
        <div className="grid gap-4 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-12">
          <h2
            id="services-heading"
            className="text-2xl font-bold text-secondary sm:text-3xl lg:text-4xl lg:leading-tight"
          >
            {heading}
          </h2>
          <div className="space-y-3 border-l-4 border-primary pl-4 text-[0.9375rem] leading-relaxed text-body sm:text-base lg:pl-6">
            {description}
          </div>
        </div>

        <ul
          role="list"
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-12 xl:grid-cols-3 lg:gap-6"
        >
          {services.map(({ id, ...card }) => (
            <li key={id} className="flex">
              <ServiceCard {...card} className="w-full" />
            </li>
          ))}
        </ul>

        {footer && <div className="mt-10">{footer}</div>}
      </div>
    </section>
  );
}
