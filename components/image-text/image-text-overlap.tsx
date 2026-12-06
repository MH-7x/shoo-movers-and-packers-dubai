import Image from "next/image";
import Link from "next/link";
import { useId } from "react";

import type { ImageTextProps } from "@/components/image-text/types";

/** Large square photo on the right (with a yellow offset block) and a white copy card overlapping its left edge. */
export function ImageTextOverlap({
  heading,
  description,
  image,
  media,
  links,
}: ImageTextProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="bg-white px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-18 lg:grid lg:grid-cols-12">
        <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:max-w-none">
          <div className="relative aspect-square overflow-hidden rounded-card">
            {image ? (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover"
              />
            ) : (
              media
            )}
          </div>
        </div>

        <div className="relative -mt-8 rounded-card bg-white p-6 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.35)] sm:mx-6 sm:p-10 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:m-0 lg:mr-auto lg:self-center lg:p-14">
          <h2
            id={headingId}
            className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl"
          >
            {heading}
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed ">
            {description}
          </div>
          {links && (
            <ul
              role="list"
              className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-base leading-relaxed"
            >
              {links.map(({ label, href }) => (
                <li key={label}>
                  <Link className="link" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
