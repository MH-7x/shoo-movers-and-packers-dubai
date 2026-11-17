import type { ReactNode } from "react";

export type FaqItem = {
  id: string;
  /** Plain text. Rendered as an <h3> and used as the question in the FAQ schema. */
  question: string;
  /** Any React content (paragraphs, links, lists). Its text is used as the answer in the FAQ schema. */
  answer: ReactNode;
};

export type FaqProps = {
  /** Section title, rendered as an <h2>. */
  heading: string;
  /** Intro under the heading. Any React content. */
  description?: ReactNode;
  items: FaqItem[];
};
