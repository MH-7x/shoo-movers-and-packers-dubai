import type { Metadata } from "next";
import { ArrowLeft, CalendarDays, Clock, Phone, User } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { BUSINESS, SITE_URL } from "@/lib/constants";
import { blogArticles, getArticle } from "@/lib/blog-posts";
import { buildMetadata } from "@/lib/metadata";
import { pageSchema, pageUrl, SCHEMA_IDS } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

/** Every post is known at build time, so all three routes prerender as static. */
export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) return {};

  const base = buildMetadata({
    // No brand suffix: all three post titles are descriptive already, and the
    // suffix pushed every one of them past the ~60-character SERP limit.
    title: { absolute: article.title },
    description: article.metaDescription,
    path: article.href,
    image: article.image.src,
    imageAlt: article.image.alt,
  });

  return {
    ...base,
    // A post is the one place on this site where og:type "article" is correct,
    // and the only one with publication dates to advertise.
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.date,
      modifiedTime: article.updated,
    },
  };
}

/** "14 November 2026" — en-GB, which is what the UAE market reads. */
function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  const url = pageUrl(article.href);

  const schema = pageSchema({
    path: article.href,
    title: article.title,
    description: article.metaDescription,
    image: article.image.src,
    imageAlt: article.image.alt,
    crumbs: [
      ["Blog", "/blog"],
      [article.title, article.href],
    ],
    extra: [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.metaDescription,
        url,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        image: { "@id": `${url}#primaryimage` },
        datePublished: article.date,
        dateModified: article.updated,
        inLanguage: BUSINESS.language,
        articleSection: article.category,
        author: {
          "@type": "Organization",
          name: article.author,
          url: SITE_URL,
        },
        publisher: { "@id": SCHEMA_IDS.organization },
      },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />

      <article>
        <header className="bg-neutral px-4 py-12 sm:px-6 lg:py-16">
          <div className="mx-auto max-w-3xl md:px-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-secondary underline decoration-secondary/40 underline-offset-4 hover:decoration-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              All moving guides
            </Link>

            <p className="mt-6 text-sm font-bold tracking-wide text-secondary uppercase">
              {article.category}
            </p>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              {article.title}
            </h1>

            <ul
              aria-label="Article details"
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-secondary"
            >
              <li className="flex items-center gap-2">
                <User aria-hidden="true" className="size-4" />
                {article.author}
              </li>
              <li className="flex items-center gap-2">
                <CalendarDays aria-hidden="true" className="size-4" />
                <time dateTime={article.date}>{formatDate(article.date)}</time>
              </li>
              <li className="flex items-center gap-2">
                <Clock aria-hidden="true" className="size-4" />
                {article.readingMinutes} min read
              </li>
            </ul>
          </div>
        </header>

        <div className="px-4 py-12 sm:px-6 lg:py-16">
          <div className="mx-auto max-w-3xl md:px-10">
            <ImagePlaceholder
              image={{ src: article.image.src }}
              alt={article.image.alt}
              ratio="3/2"
              eager
              sizes="(min-width: 768px) 48rem, 100vw"
            />

            <div className="mt-10 space-y-4 text-lg leading-relaxed">
              {article.lead}
            </div>

            <nav
              aria-label="In this guide"
              className="mt-10 rounded-card bg-neutral p-5 sm:p-6"
            >
              <h2 className="text-sm font-bold tracking-wide text-secondary uppercase">
                In this guide
              </h2>
              <ul role="list" className="mt-3 space-y-2">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="font-semibold text-secondary underline decoration-secondary/40 underline-offset-4 hover:decoration-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-12 space-y-12">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="scroll-mt-28"
                >
                  <h2
                    id={`${section.id}-heading`}
                    className="text-xl font-bold sm:text-2xl"
                  >
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 leading-relaxed">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>

      <section
        aria-labelledby="post-cta-heading"
        className="bg-dark px-4 py-14 text-white/80 sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-3xl text-center md:px-10">
          <h2
            id="post-cta-heading"
            className="text-2xl leading-tight font-bold text-white sm:text-3xl"
          >
            Planning a move in Dubai?
          </h2>
          <p className="mt-5 text-base sm:text-lg">
            Tell us the properties, the dates and roughly what needs moving, and
            we will give you a fixed, all-inclusive quotation after a free
            survey.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              action="link"
              href={BUSINESS.phoneHref}
              size="lg"
              icon={<Phone />}
            >
              Call {BUSINESS.phoneDisplay}
            </Button>
            <Button action="link" href="/contact-us" variant="dark" size="lg">
              Request a quote
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
