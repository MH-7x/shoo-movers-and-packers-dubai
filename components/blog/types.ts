import type { ReactNode } from "react";

/** One blog post as it comes from the CMS (or from static data on the home page). */
export type BlogPost = {
  id: string;
  /** Rendered as an <h3>. */
  title: string;
  /** Short description. */
  excerpt: string;
  image: { src: string; alt: string };
  category: string;
  /** ISO date, e.g. "2026-11-14". Shown as "November 14, 2026". */
  date: string;
  /** Publisher / author name. */
  author: string;
  /** Link to the full post. */
  href: string;
  /** Link text. Defaults to "Read more". */
  linkLabel?: string;
};

export type BlogGridProps = {
  /** Section title, rendered as an <h2>. */
  heading: string;
  /** Intro under the heading. Any React content. */
  description?: ReactNode;
  /** Optional button in the header, e.g. { label: "Our Blogs", href: "/blog" }. */
  cta?: { label: string; href: string };
  posts: BlogPost[];
};
