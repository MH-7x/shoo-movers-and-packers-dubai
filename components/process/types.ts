import type { ReactNode } from "react";

export type ProcessStep = {
  id: string;
  /** Rendered as an <h3>. The step number is added by the component. */
  title: string;
  /** Any React content (plain text, a paragraph, inline links...). */
  description: ReactNode;
  /** Optional icon, e.g. a two-tone SVG from process-icons. */
  icon?: ReactNode;
};

export type ProcessProps = {
  /** Section title, rendered as an <h2>. */
  heading: string;
  /** Intro under the heading. Any React content. */
  description: ReactNode;
  steps: ProcessStep[];
  /** Closing call to action, e.g. a paragraph with a phone link. */
  cta?: ReactNode;
  /** Hide the number badge when the step titles already carry their number. */
  hideBadge?: boolean;
};
