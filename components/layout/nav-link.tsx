"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentPropsWithoutRef, MouseEvent } from "react";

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
    // Navigating is a click on a link *inside* the mobile menu's popover, not
    // outside it, so the Popover API's light-dismiss never fires and the
    // popover (and the body-scroll lock tied to its `:popover-open` state)
    // stays open underneath the page we just navigated to. Close it
    // ourselves before the client-side navigation swaps the page out.
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      props.onClick?.(event);
      const popover = (event.currentTarget as HTMLElement).closest(
        "[popover]",
      );
      if (popover instanceof HTMLElement && popover.matches(":popover-open")) {
        popover.hidePopover();
      }
    },
  };

  return internal ? (
    <Link href={href} {...shared} />
  ) : (
    <a href={href} {...shared} />
  );
}
