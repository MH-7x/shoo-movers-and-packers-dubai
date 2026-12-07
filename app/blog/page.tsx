import { Phone } from "lucide-react";

import { BlogCards } from "@/components/blog/blog-cards";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { BUSINESS, SITE_URL } from "@/lib/constants";
import { blogIndex } from "@/lib/blog-posts";
import { homeGuides } from "@/lib/blog";
import { buildMetadata } from "@/lib/metadata";
import { abs, pageSchema, pageUrl } from "@/lib/schema";

const page = {
  title: "Dubai Moving Guides | SHOO Movers and Packers Blog",
  description:
    "Practical guides to moving in Dubai: a week-by-week checklist, building NOCs and moving permits, and how to prepare for an apartment move.",
  path: "/blog",
  image: "/movers-in-dubai-shoo-movers-and-packers.jpg",
  imageAlt:
    "SHOO Movers and Packers crew loading boxes into a truck outside a Dubai villa",
} as const;

export const metadata = buildMetadata({
  ...page,
  title: { absolute: page.title },
});

const schema = pageSchema({
  path: page.path,
  title: page.title,
  description: page.description,
  pageType: "CollectionPage",
  image: page.image,
  imageAlt: page.imageAlt,
  crumbs: [["Blog", page.path]],
  webPageExtra: {
    // The posts this page lists, so the collection is machine-readable.
    hasPart: blogIndex.map((article) => ({
      "@type": "BlogPosting",
      "@id": `${pageUrl(article.href)}#article`,
      headline: article.title,
      url: pageUrl(article.href),
      datePublished: article.date,
      dateModified: article.updated,
      image: abs(article.image.src),
      author: { "@type": "Organization", name: article.author, url: SITE_URL },
    })),
  },
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={schema} />

      <section
        aria-labelledby="blog-hero-heading"
        className="bg-neutral px-4 py-12 sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-3xl text-center md:px-10">
          <h1 id="blog-hero-heading" className="text-3xl font-bold sm:text-4xl">
            Dubai Moving Guides
          </h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed sm:text-lg">
            <p>
              What we have learned from moving households across Dubai and the
              UAE since 2020, written down so you can plan your own move
              properly. No filler — the paperwork, the timings and the things
              that actually go wrong.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              action="link"
              href={BUSINESS.phoneHref}
              variant="dark"
              size="lg"
              icon={<Phone />}
            >
              Call {BUSINESS.phoneDisplay}
            </Button>
            <Button action="link" href="/faqs" variant="outline" size="lg">
              Read the FAQs
            </Button>
          </div>
        </div>
      </section>

      <BlogCards
        heading="Latest guides"
        description={
          <p>
            Three guides covering the questions customers ask us before a move:
            what to do and when, what your building will want from you, and how
            to prepare an apartment.
          </p>
        }
        posts={homeGuides}
      />
    </>
  );
}
