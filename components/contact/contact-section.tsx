import { useId } from "react";

import { ContactIllustration } from "@/components/contact/contact-illustration";
import type { ContactProps } from "@/components/contact/types";
import { Button } from "@/components/ui/button";
import { siteConfig, toTelHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const themes = {
  dark: {
    section: "bg-dark text-white/75",
    heading: "text-white",
    number: "text-primary decoration-primary",
    art: "text-white",
  },
  white: {
    section: "bg-neutral",
    heading: "",
    number: "text-secondary decoration-primary",
    art: "text-secondary",
  },
};

/** Contact call to action: copy, phone line and quote button on the left, a moving illustration on the right. */
export function ContactSection({
  heading,
  description,
  phoneLabel,
  buttonLabel,
  phone = siteConfig.phone,
  theme = "dark",
}: ContactProps) {
  const headingId = useId();
  const t = themes[theme];

  return (
    <section
      aria-labelledby={headingId}
      className={cn("px-4 py-14 sm:px-6 lg:py-24", t.section)}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <div>
          <h2
            id={headingId}
            className={cn(
              "text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl",
              t.heading,
            )}
          >
            {heading}
          </h2>
          <div className="mt-5 space-y-3 text-base leading-relaxed ">
            {description}
          </div>

          <p className="mt-8 text-lg font-bold">
            {phoneLabel}{" "}
            <a
              href={toTelHref(phone)}
              className={cn(
                "whitespace-nowrap underline decoration-2 underline-offset-4",
                t.number,
              )}
            >
              {phone}
            </a>
          </p>
          <Button
            action="whatsapp"
            size="lg"
            className="mt-4 max-sm:h-auto max-sm:min-h-12 max-sm:py-2 max-sm:whitespace-normal"
          >
            {buttonLabel}
          </Button>
        </div>

        <ContactIllustration
          className={cn("mx-auto w-full max-w-sm lg:max-w-none", t.art)}
        />
      </div>
    </section>
  );
}
