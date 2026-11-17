import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useId } from "react";

import { BlogLink, BlogMeta } from "@/components/blog/blog-parts";
import type { BlogGridProps } from "@/components/blog/types";
import { Button } from "@/components/ui/button";

/** Blog grid: white cards on a neutral band. Inset 4:3 photo with a category tag, icon meta, title, excerpt and link row. */
export function BlogCards({
  heading,
  description,
  cta,
  posts,
}: BlogGridProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="bg-white px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="flex flex-col gap-6 border-b-2 border-neutral pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-10">
          <div className="max-w-3xl">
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
          {cta && (
            <Button
              action="link"
              href={cta.href}
              variant="secondary"
              size="lg"
              icon={<ArrowRight />}
              iconPosition="right"
              className="self-start"
            >
              {cta.label}
            </Button>
          )}
        </header>

        <ul role="list" className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6 xl:grid-cols-3">
          {posts.map((post) => (
            <li
              key={post.id}
              className="relative flex flex-col rounded-card bg-white p-3 shadow-[0_10px_30px_-20px_rgb(0_0_0/0.35)]"
            >
              <div className="relative aspect-4/3 overflow-hidden rounded-xl">
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  fill
                  sizes="(min-width: 1280px) 360px, (min-width: 640px) 44vw, 90vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-secondary">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                <BlogMeta
                  date={post.date}
                  author={post.author}
                  className="mb-3 text-body/80"
                />
                <h3 className="text-lg leading-snug font-bold">{post.title}</h3>

                <p className="mt-3 text-sm leading-relaxed">{post.excerpt}</p>
                <div className="mt-auto border-t border-neutral pt-4">
                  <BlogLink href={post.href} label={post.linkLabel} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
