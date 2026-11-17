import { ArrowRight, CalendarDays, UserRound } from "lucide-react";
import Link from "next/link";

import type { BlogPost } from "@/components/blog/types";
import { cn } from "@/lib/utils";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

const iconBadge =
  "grid size-5 shrink-0 place-items-center rounded-full  text-secondary [&>svg]:size-3.5";

/** Date and publisher, each with an icon: "[calendar] November 14, 2026   [user] Mashal Huraira". */
export function BlogMeta({
  date,
  author,
  className,
}: Pick<BlogPost, "date" | "author"> & { className?: string }) {
  return (
    <ul role="list" className={cn("flex flex-wrap gap-x-4 gap-y-2 text-sm", className)}>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className={iconBadge}>
          <CalendarDays />
        </span>
        <span className="sr-only">Published on</span>
        <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className={iconBadge}>
          <UserRound />
        </span>
        <span className="sr-only">Published by</span>
        {author}
      </li>
    </ul>
  );
}

/** Link to the post. Its ::after covers the nearest `relative` ancestor, so the whole card is clickable. */
export function BlogLink({
  href,
  label = "Read more",
  className,
}: {
  href: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 text-sm font-semibold underline decoration-primary decoration-2 underline-offset-4 after:absolute after:inset-0",
        className,
      )}
    >
      {label}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}
