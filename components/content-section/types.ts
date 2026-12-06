import type { ReactNode } from "react";

export type ContentSectionItem = {
  id: string;
  /** Rendered as an <h3>. */
  title: string;
  /** Any React content (plain text, a paragraph, inline links...). */
  description: ReactNode;
  /** Optional icon shown beside the title, e.g. <Check />. */
  icon?: ReactNode;
};

export type ContentSectionProps = {
  /** Section title, rendered as an <h2>. */
  heading: string;
  /** Intro under the heading. Any React content. */
  description: ReactNode;
  /** Optional header image, always shown at 4:3. */
  image?: { src: string; alt: string };
  /** Which side the image sits on at desktop width. Defaults to "right". */
  imagePosition?: "left" | "right";
  /** Background of the intro panel. Defaults to "primary" (yellow). */
  headerColor?: "primary" | "white";
  /** Any node (e.g. an image placeholder) shown like `image`, at 4:3 width. */
  media?: ReactNode;
  items: ContentSectionItem[];
  /** Optional extra content shown under the cards (paragraphs, links...). */
  footer?: ReactNode;
};
