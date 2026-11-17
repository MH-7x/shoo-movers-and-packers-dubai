import type { ReactNode } from "react";

export type WhyChooseUsItem = {
  id: string;
  /** Rendered as an <h3>. */
  title: string;
  /** Any React content (plain text, a paragraph, inline links...). */
  description: ReactNode;
  /** Icon shown beside the title, e.g. <ShieldCheck />. */
  icon: ReactNode;
  /** Highlights the item (use for headline proof points such as moves completed or rating). */
  featured?: boolean;
};

export type WhyChooseUsProps = {
  /** Section title, rendered as an <h2>. */
  heading: string;
  /** Intro under the heading. Any React content. */
  description: ReactNode;
  items: WhyChooseUsItem[];
};
