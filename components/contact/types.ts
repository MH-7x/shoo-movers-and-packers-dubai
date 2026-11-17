import type { ReactNode } from "react";

export type ContactProps = {
  /** Section title, rendered as an <h2>. */
  heading: string;
  /** Intro copy. Any React content. */
  description: ReactNode;
  /** Text before the phone number, e.g. "Call or WhatsApp:". */
  phoneLabel: string;
  /** Label of the WhatsApp quote button, e.g. "Get a Free Moving Quote". */
  buttonLabel: string;
  /** Phone number to show and dial. Defaults to siteConfig.phone. */
  phone?: string;
  /** Section background. Defaults to "dark" (#262626). */
  theme?: "dark" | "white";
};
