import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Site logo, always links to "/". Use variant="white" on dark backgrounds.
 * The image's alt text is the link's accessible name (and what search engines
 * read), so it is descriptive rather than empty.
 */
export function Logo({
  variant = "default",
  className,
  eager = false,
}: {
  variant?: "default" | "white";
  className?: string;
  /**
   * Above-the-fold usage (the header, on every page): load it first.
   *
   * Next.js 16 deprecated `priority` on next/image in favour of
   * `loading="eager"` + `fetchPriority="high"`, which is what this toggles.
   */
  eager?: boolean;
}) {
  // Intrinsic sizes of the two SVG files (2064x615 and 2168x642).
  const white = variant === "white";
  return (
    <Link href="/" className={cn("inline-block rounded-sm", className)}>
      <Image
        src={
          white
            ? "/shoo-movers-and-packers-logo-white.svg"
            : "/shoo-movers-and-packers-logo.svg"
        }
        alt={`${siteConfig.name} – home`}
        width={white ? 2168 : 2064}
        height={white ? 642 : 615}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        sizes="(min-width: 1024px) 186px, 144px"
        className="h-auto w-full"
      />
    </Link>
  );
}
