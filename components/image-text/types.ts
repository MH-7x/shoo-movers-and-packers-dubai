import type { ReactNode } from "react";

export type ImageTextProps = {
  /** Section title, rendered as an <h2>. */
  heading: string;
  /** Body copy. Any React content (paragraphs, links...). */
  description: ReactNode;
  /** Shown as a square. */
  image?: { src: string; alt: string };
  /** Used instead of `image`, e.g. an image placeholder. Fills a square box. */
  media?: ReactNode;
  /** Optional row of links under the copy, e.g. one per emirate. */
  links?: { label: string; href: string }[];
};
