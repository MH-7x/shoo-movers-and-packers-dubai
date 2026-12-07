import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/constants";
import { abs } from "@/lib/schema";

/**
 * Robots policy. Everything is public, so the only job here is to point
 * crawlers at the sitemap and keep Next's internals out of the index.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/_next/", "/api/"],
      },
    ],
    sitemap: abs("/sitemap.xml"),
    host: SITE_URL,
  };
}
