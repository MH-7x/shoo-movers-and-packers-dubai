import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type ServiceCardProps = {
  /** Service name, rendered as an <h3>. */
  heading: string;
  /**
   * Any React content: paragraphs, a list, inline links... Put the link to the
   * service page here, e.g. <Link href="/services/x">Learn more</Link>.
   */
  description: ReactNode;
  /** Shown at a fixed 4:3 aspect ratio. */
  image?: { src: string; alt?: string };
  /** Used instead of `image`, e.g. an image placeholder. It fills the 4:3 box. */
  media?: ReactNode;
  /** Service icon shown in the badge on the image, e.g. <House />. Optional. */
  icon?: ReactNode;
  className?: string;
};

/** Typography for the free-form description so any markup looks consistent. */
const descriptionStyles =
  "text-[0.9375rem]  text-body sm:text-base " +
  "[&>p+p]:mt-3 [&_a]:font-semibold [&_a]:text-secondary [&_a]:underline " +
  "[&_a]:decoration-primary [&_a]:decoration-2 [&_a]:underline-offset-4 " +
  "[&_a:hover]:bg-primary " +
  "[&_ul]:mt-3 [&_ul]:grid [&_ul]:gap-1.5 [&_ul]:list-disc [&_ul]:pl-5 " +
  "[&_li]:marker:text-primary-hover";

/** Outlined service card: 4:3 image, heading, free-form description. */
export function ServiceCard({
  heading,
  description,
  image,
  media,
  icon,
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group flex h-full flex-col rounded-card border-2 border-neutral bg-white p-3",
        "transition-[border-color,box-shadow] duration-300",
        "hover:border-primary hover:shadow-[0_14px_36px_-20px_rgb(0_0_0/0.4)]",
        className,
      )}
    >
      <div className="relative">
        <div className="relative aspect-4/3 overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)]">
          {image ? (
            <Image
              src={image.src}
              alt={image.alt ?? ""}
              fill
              sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
              className="object-cover"
            />
          ) : (
            media
          )}
        </div>

        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute right-4 -bottom-6 grid size-12 place-items-center rounded-full border-4 border-white",
              "bg-primary text-secondary transition-colors duration-300 [&>svg]:size-5",
              "group-hover:bg-secondary group-hover:text-primary",
            )}
          >
            {icon}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pt-8 pb-2 sm:px-3">
        <h3 className="text-lg font-bold text-secondary sm:text-xl">
          {heading}
        </h3>
        <div className={cn("mt-2", descriptionStyles)}>{description}</div>
      </div>
    </div>
  );
}
