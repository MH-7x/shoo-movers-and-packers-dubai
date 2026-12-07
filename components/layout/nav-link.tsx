"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Link for site navigation. Internal routes ("/about") use next/link so they
 * get client-side navigation and prefetching; everything else (mailto:,
 * external URLs) stays a plain anchor.
 *
 * It is a Client Component only so that it can read the current route and mark
 * it: without `aria-current` nothing tells a screen-reader user, or anyone
 * else, which of two dozen nav links is the page they are already on.
 * `{...props}` is spread BEFORE href and aria-current so a caller cannot
 * accidentally override either.
 */
export function NavLink({
  href,
  className,
  activeClassName = "text-secondary",
  ...props
}: Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  /** Extra classes applied when this link points at the current page. */
  activeClassName?: string;
}) {
  const pathname = usePathname();
  const internal = href.startsWith("/") && !href.startsWith("//");

  // Exact match only: a "Movers in Dubai" link must not light up on
  // "/movers-in-dubai-something-else", and "/" would otherwise match every page.
  const current = internal && pathname === href;

  const shared = {
    ...props,
    className: cn(className, current && activeClassName),
    ...(current ? { "aria-current": "page" as const } : {}),
  };

  return internal ? (
    <Link href={href} {...shared} />
  ) : (
    <a href={href} {...shared} />
  );
}
