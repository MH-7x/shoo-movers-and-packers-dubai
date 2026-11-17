import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

/**
 * Link for site navigation. Internal routes ("/about") use next/link so they
 * get client-side navigation and prefetching; everything else ("#", mailto:,
 * external URLs) stays a plain anchor. Works in server and client components.
 */
export function NavLink({
  href,
  ...props
}: Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string }) {
  const internal = href.startsWith("/") && !href.startsWith("//");
  return internal ? <Link href={href} {...props} /> : <a href={href} {...props} />;
}
