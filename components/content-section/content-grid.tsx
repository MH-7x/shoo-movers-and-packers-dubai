import Image from "next/image";
import { useId } from "react";

import type { ContentSectionProps } from "@/components/content-section/types";
import { cn } from "@/lib/utils";

/**
 * Neutral band: yellow intro panel, then a 2 x 2 grid of white cards.
 * Without an image the heading sits left and the copy right on desktop.
 * With an image, heading and copy stack beside the image (4:3), which sits on the
 * right by default or on the left with imagePosition="left" (desktop; below the text on mobile).
 * `headerColor` sets the intro panel background: "primary" (default, yellow) or "white".
 * Optional `footer` content is shown under the cards.
 */
export function ContentGrid({
  heading,
  description,
  image,
  imagePosition = "right",
  headerColor = "primary",
  items,
  footer,
  media,
}: ContentSectionProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="bg-neutral px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <div
          className={cn(
            "grid gap-6 rounded-card p-6 sm:p-10 lg:items-center lg:gap-12 lg:p-14",
            headerColor === "white" ? "bg-white" : "bg-primary",
            !image && !media && "lg:grid-cols-[4fr_5fr]",
            !!(image || media) && imagePosition === "right" && "lg:grid-cols-[3fr_2fr]",
            !!(image || media) && imagePosition === "left" && "lg:grid-cols-[2fr_3fr]",
          )}
        >
          <div className={image || media ? "space-y-4" : "contents"}>
            <h2
              id={headingId}
              className="text-2xl leading-tight font-bold sm:text-3xl"
            >
              {heading}
            </h2>
            <div
              className={cn(
                "space-y-3 text-base leading-relaxed",
                headerColor !== "white" && "text-secondary/80",
              )}
            >
              {description}
            </div>
          </div>

          {media && (
            <div
              className={cn(
                imagePosition === "left" && "lg:order-first",
              )}
            >
              {media}
            </div>
          )}

          {image && (
            <div
              className={cn(
                "relative aspect-4/3 overflow-hidden rounded-2xl",
                imagePosition === "left" && "lg:order-first",
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1280px) 460px, (min-width: 1024px) 36vw, 92vw"
                className="object-cover"
              />
            </div>
          )}
        </div>

        <ul role="list" className="mt-4 grid gap-4 md:grid-cols-2 lg:mt-6 lg:gap-6">
          {items.map(({ id, title, description, icon }) => (
            <li
              key={id}
              className="rounded-card bg-white p-6 shadow-[0_10px_30px_-20px_rgb(0_0_0/0.3)] sm:p-8"
            >
              <div className="flex items-center gap-3">
                {icon && (
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-secondary [&>svg]:size-4"
                  >
                    {icon}
                  </span>
                )}
                <h3 className="text-lg font-bold sm:text-xl">{title}</h3>
              </div>
              <div className="mt-3 space-y-3 leading-relaxed">{description}</div>
            </li>
          ))}
        </ul>

        {footer && (
          <div className="mt-8 max-w-4xl space-y-3 leading-relaxed lg:mt-12 text-center mx-auto">
            {footer}
          </div>
        )}
      </div>
    </section>
  );
}
