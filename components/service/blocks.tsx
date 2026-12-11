/* Layout pieces for service pages. They hold no copy: every page writes its own
   text and passes it in. */
import { Check, type LucideIcon } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const h2Styles =
  "text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl";
export const h3Styles = "text-lg font-bold sm:text-xl";

const tones = {
  white: "",
  neutral: "bg-neutral",
  dark: "bg-dark text-white/75",
  yellow: "bg-primary text-secondary",
};

type Tone = keyof typeof tones;

type SectionProps = {
  id: string;
  heading: string;
  /** Copy under the heading. */
  intro?: ReactNode;
  tone?: Tone;
  children?: ReactNode;
};

/** Full-width section: heading and intro on top, content underneath. */
export function Band({
  id,
  heading,
  intro,
  tone = "white",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("px-4 py-14 sm:px-6 lg:py-24", tones[tone])}
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="max-w-3xl">
          <h2
            id={`${id}-heading`}
            className={cn(h2Styles, tone === "dark" && "text-white")}
          >
            {heading}
          </h2>
          {intro && (
            <div className="mt-5 space-y-3 text-base leading-relaxed sm:text-lg">
              {intro}
            </div>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}

/** Two columns: the heading column stays pinned left, details scroll right. */
export function SplitRow({
  id,
  heading,
  intro,
  aside,
  tone = "white",
  children,
}: SectionProps & {
  /** Image or button shown under the intro. */
  aside?: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("px-4 py-14 sm:px-6 lg:py-24", tones[tone])}
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id={`${id}-heading`}
            className={cn(h2Styles, tone === "dark" && "text-white")}
          >
            {heading}
          </h2>
          {intro && (
            <div className="mt-5 space-y-3 text-base leading-relaxed">
              {intro}
            </div>
          )}
          {aside && <div className="mt-8">{aside}</div>}
        </header>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function IconChip({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full bg-primary text-secondary",
        className,
      )}
    >
      <Icon className="size-5" />
    </span>
  );
}

/** A list card with an image or an icon above its heading. */
export function Card({
  heading,
  icon,
  media,
  className,
  children,
}: {
  heading: string;
  icon?: LucideIcon;
  media?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <li className={cn("rounded-card p-6", className)}>
      {media && <div className="mb-6">{media}</div>}
      {icon && <IconChip icon={icon} className="mb-5" />}
      <h3 className={h3Styles}>{heading}</h3>
      <div className="mt-2 space-y-3 leading-relaxed">{children}</div>
    </li>
  );
}

/** A list item with the icon beside the text. */
export function IconRow({
  heading,
  icon,
  className,
  children,
}: {
  heading: string;
  icon: LucideIcon;
  className?: string;
  children: ReactNode;
}) {
  return (
    <li className={cn("flex gap-4 sm:gap-5", className)}>
      <IconChip icon={icon} />
      <div>
        <h3 className={h3Styles}>{heading}</h3>
        <div className="mt-2 space-y-3 leading-relaxed">{children}</div>
      </div>
    </li>
  );
}

/** Text block with a yellow rule on the left. `dark` is for dark sections. */
export function AccentBlock({
  heading,
  dark = false,
  children,
}: {
  heading: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="border-l-4 border-primary pl-5 sm:pl-6">
      <h3 className={cn(h3Styles, dark && "text-white")}>{heading}</h3>
      <div className="mt-2 space-y-3 leading-relaxed">{children}</div>
    </div>
  );
}

/** One line of a check list. */
export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 leading-relaxed">
      <Check
        aria-hidden="true"
        className="mt-0.5 size-6 shrink-0 rounded-full bg-primary p-1 text-secondary"
      />
      <span>{children}</span>
    </li>
  );
}

/** Yellow call-to-action bar with an optional button. */
export function CtaBar({
  action,
  children,
}: {
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <aside className="flex flex-col gap-4 rounded-card bg-primary p-6 text-secondary sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <p className="text-lg font-bold">{children}</p>
      {action}
    </aside>
  );
}

export function PhoneLink({ className }: { className?: string }) {
  return (
    <a
      href={BUSINESS.phoneHref}
      className={cn(
        "font-bold whitespace-nowrap underline decoration-2 underline-offset-4",
        className,
      )}
    >
      {BUSINESS.phoneDisplay}
    </a>
  );
}

/** Two-column data table row: row header plus value. */
export function TableRow({
  label,
  value,
  dark = false,
}: {
  label: string;
  value: string;
  dark?: boolean;
}) {
  return (
    <tr
      className={cn(
        "border-t align-top",
        dark ? "border-white/15" : "border-secondary/15",
      )}
    >
      <th
        scope="row"
        className={cn("py-4 pr-4 font-semibold", dark && "text-white")}
      >
        {label}
      </th>
      <td className="py-4 leading-relaxed">{value}</td>
    </tr>
  );
}

/** Move type and price row. */
export function PriceRow({ label, price }: { label: string; price: string }) {
  return (
    <tr className="border-t border-secondary/15">
      <th scope="row" className="py-4 pr-4 font-semibold sm:text-lg">
        {label}
      </th>
      <td className="py-4 text-right text-base font-bold whitespace-nowrap text-secondary sm:text-xl">
        {price}
      </td>
    </tr>
  );
}

/** Multi-column data table. The first cell of each row is its row header. */
export function DataTable({
  labelledBy,
  headers,
  rows,
}: {
  /** Id of the heading that names the table. */
  labelledBy: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="overflow-x-auto rounded-card bg-white px-4 py-3 text-body ring-1 ring-secondary/10 sm:px-8 sm:py-5">
      <table
        aria-labelledby={labelledBy}
        className="w-full text-left text-sm sm:text-base"
      >
        <thead>
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="py-3 pr-3 align-bottom font-bold text-secondary last:pr-0"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...cells]) => (
            <tr key={label} className="border-t border-secondary/15 align-top">
              <th scope="row" className="py-4 pr-3 font-semibold text-secondary">
                {label}
              </th>
              {cells.map((cell, i) => (
                <td key={i} className="py-4 pr-3 leading-relaxed last:pr-0">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
