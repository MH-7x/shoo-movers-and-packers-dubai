import type { ReactNode } from "react";

export type PricingRow = {
  id: string;
  /** First column, e.g. the move type. Rendered as a row header. */
  label: string;
  /** Second column, e.g. "AED 600-1,100". */
  price: string;
};

export type PricingProps = {
  /** Section title, rendered as an <h2>. */
  heading: string;
  /** Intro shown before the table. Any React content. */
  description: ReactNode;
  table: {
    /** Column headings: [label column, price column]. */
    headers: [string, string];
    rows: PricingRow[];
  };
  /** Footnote under the table. */
  note?: ReactNode;
  /** Text shown after the table. Any React content. */
  body?: ReactNode;
  /** Closing call to action, e.g. a paragraph with a phone link. */
  cta?: ReactNode;
};
