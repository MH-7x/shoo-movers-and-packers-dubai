/* Presentational section layouts for the location pages. They hold no copy:
   every page file writes its own text and passes it in as section-level props. */
import type { ReactNode } from "react";

import { QuoteForm } from "@/components/quote/quote-form";
import { cn } from "@/lib/utils";

export const h2Class =
  "text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl";
export const h3Class = "text-lg font-bold sm:text-xl";

export type SectionTone = "white" | "neutral";

const sectionBase = "px-4 py-14 sm:px-6 lg:py-24";
const toneClass = (tone: SectionTone) => (tone === "neutral" ? "bg-neutral" : "");

type Item = { title: string; children: ReactNode };

/** Hero: H1 and copy beside a wide image slot, buttons, then the trust list. */
export function LocationHero({
  heading,
  actions,
  media,
  trustLabel,
  trust,
  children,
}: {
  heading: string;
  /** Copy under the H1. */
  children: ReactNode;
  actions?: ReactNode;
  /** The image slot. */
  media: ReactNode;
  /** Accessible name of the trust list. */
  trustLabel: string;
  trust: { icon: ReactNode; text: ReactNode }[];
}) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-neutral px-4 py-12 sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1
              id="hero-heading"
              className="text-3xl font-bold sm:text-4xl"
            >
              {heading}
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed sm:text-lg">
              {children}
            </div>
            {actions && <div className="mt-8">{actions}</div>}
          </div>

          <div className="relative py-6">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-3/5 rounded-card bg-primary"
            />
            <div className="relative">{media}</div>
          </div>
        </div>

        <ul
          aria-label={trustLabel}
          className="mt-10 grid gap-3 rounded-card bg-white p-5 text-base font-semibold text-secondary sm:grid-cols-2 sm:p-6 lg:mt-14 lg:grid-cols-4"
        >
          {trust.map((t, i) => (
            <li key={i} className="flex items-center gap-3 leading-snug">
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-secondary [&>svg]:size-[1.125rem]"
              >
                {t.icon}
              </span>
              <span>{t.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Text-only section: heading on the left, copy on the right. */
export function ProseSection({
  id,
  heading,
  tone = "white",
  children,
}: {
  id: string;
  heading: string;
  tone?: SectionTone;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(sectionBase, toneClass(tone))}
    >
      <div className="mx-auto grid max-w-7xl gap-8 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <h2
          id={`${id}-heading`}
          className={cn(h2Class, "lg:sticky lg:top-28 lg:self-start")}
        >
          {heading}
        </h2>
        <div className="space-y-4 text-base sm:text-lg">{children}</div>
      </div>
    </section>
  );
}

/** Heading and lead copy on top, then a table, list or buttons full width. */
export function FlatSection({
  id,
  heading,
  lead,
  tone = "white",
  children,
}: {
  id: string;
  heading: string;
  lead?: ReactNode;
  tone?: SectionTone;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(sectionBase, toneClass(tone))}
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="max-w-3xl">
          <h2 id={`${id}-heading`} className={h2Class}>
            {heading}
          </h2>
          {lead && (
            <div className="mt-5 space-y-4 text-base sm:text-lg">{lead}</div>
          )}
        </header>
        <div className="mt-8 max-w-5xl space-y-4 text-base sm:text-lg lg:mt-10">
          {children}
        </div>
      </div>
    </section>
  );
}

function ItemCard({ item, tone }: { item: Item; tone: SectionTone }) {
  return (
    <li
      className={cn(
        "rounded-card border border-secondary/15 p-6 sm:p-8",
        tone === "neutral" ? "bg-white" : "bg-neutral/60",
      )}
    >
      <h3 className={h3Class}>{item.title}</h3>
      <div className="mt-3 space-y-4">{item.children}</div>
    </li>
  );
}

/** Heading and intro on top, items as a grid of bordered cards. */
export function CardsSection({
  id,
  heading,
  intro,
  tone = "white",
  items,
  footer,
}: {
  id: string;
  heading: string;
  intro?: ReactNode;
  tone?: SectionTone;
  items: Item[];
  footer?: ReactNode;
}) {
  const cols =
    items.length % 3 === 0 || items.length >= 5
      ? "md:grid-cols-2 lg:grid-cols-3"
      : "md:grid-cols-2";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(sectionBase, toneClass(tone))}
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="max-w-3xl">
          <h2 id={`${id}-heading`} className={h2Class}>
            {heading}
          </h2>
          {intro && (
            <div className="mt-5 space-y-4 text-base sm:text-lg">{intro}</div>
          )}
        </header>
        <ul className={cn("mt-10 grid gap-4 lg:gap-6", cols)}>
          {items.map((it) => (
            <ItemCard key={it.title} item={it} tone={tone} />
          ))}
        </ul>
        {footer && <div className="mt-10">{footer}</div>}
      </div>
    </section>
  );
}

/** Sticky heading column (with an optional image slot) beside stacked bordered items. */
export function SplitSection({
  id,
  heading,
  intro,
  media,
  tone = "white",
  items,
  footer,
}: {
  id: string;
  heading: string;
  intro?: ReactNode;
  media?: ReactNode;
  tone?: SectionTone;
  items: Item[];
  footer?: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(sectionBase, toneClass(tone))}
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-heading`} className={h2Class}>
            {heading}
          </h2>
          {intro && <div className="mt-5 space-y-4 text-base">{intro}</div>}
          {media && <div className="mt-8">{media}</div>}
        </header>
        <div>
          <ul className="grid gap-4">
            {items.map((it) => (
              <ItemCard key={it.title} item={it} tone={tone} />
            ))}
          </ul>
          {footer && <div className="mt-8">{footer}</div>}
        </div>
      </div>
    </section>
  );
}

/** Numbered cards on a light background. */
export function FeatureGrid({
  id,
  heading,
  intro,
  tone = "white",
  items,
}: {
  id: string;
  heading: string;
  intro?: ReactNode;
  tone?: SectionTone;
  items: Item[];
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(sectionBase, toneClass(tone))}
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="max-w-3xl">
          <h2 id={`${id}-heading`} className={h2Class}>
            {heading}
          </h2>
          {intro && (
            <div className="mt-5 space-y-4 text-base sm:text-lg">{intro}</div>
          )}
        </header>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {items.map((it, i) => (
            <li
              key={it.title}
              className="rounded-card border border-secondary/15 bg-white p-6 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="mb-4 grid size-10 place-items-center rounded-full bg-primary text-sm font-bold text-secondary"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={h3Class}>{it.title}</h3>
              <div className="mt-2 space-y-4">{it.children}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Closing section: copy and buttons on the left, the existing quote form on the right. */
export function FinalCta({
  id = "quote",
  heading,
  buttonLabel,
  light = false,
  children,
}: {
  id?: string;
  heading: string;
  /** Submit label of the quote form. */
  buttonLabel?: string;
  /** Neutral background instead of dark. */
  light?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "px-4 py-14 sm:px-6 lg:py-24",
        light ? "bg-neutral" : "bg-dark text-white/80",
      )}
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <div>
          <h2
            id={`${id}-heading`}
            className={cn(h2Class, "mb-6", !light && "text-white")}
          >
            {heading}
          </h2>
          <div className="space-y-4 text-base sm:text-lg">{children}</div>
        </div>
        <div
          id={`${id}-form`}
          className="rounded-card bg-white p-6 text-body sm:p-8"
        >
          <QuoteForm
            underline
            buttonLabel={buttonLabel}
            className="grid w-full grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2"
          />
        </div>
      </div>
    </section>
  );
}
