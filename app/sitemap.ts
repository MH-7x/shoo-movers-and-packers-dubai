import type { MetadataRoute } from "next";

import { blogIndex } from "@/lib/blog-posts";
import { abs, pageUrl } from "@/lib/schema";

type Entry = MetadataRoute.Sitemap[number];

/**
 * One row per page, each with its OWN `lastMod` and main `image`.
 *
 * `lastMod` is a plain hardcoded date (YYYY-MM-DD) per page, not computed:
 * update the one line for the page you changed when you change it. There is
 * no shared "site-wide" date to bump instead.
 */
const PAGES: {
  path: string;
  image: string;
  lastMod: string;
  changeFrequency: Entry["changeFrequency"];
  priority: number;
}[] = [
  {
    path: "/",
    image: "/shoo-movers-and-packers-in-dubai-truck.jpg",
    lastMod: "2026-12-11",
    changeFrequency: "weekly",
    priority: 1,
  },

  // Services
  {
    path: "/local-movers-in-dubai",
    image: "/local-movers-in-dubai-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/house-movers-in-dubai",
    image: "/house-movers-in-dubai-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/furniture-movers-in-dubai",
    image: "/furniture-movers-in-dubai-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/office-movers-in-dubai",
    image: "/office-movers-in-dubai-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/apartment-movers-in-dubai",
    image: "/apartment-movers-in-dubai-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/villa-movers-in-dubai",
    image: "/villa-movers-in-dubai-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/furniture-storage-in-dubai",
    image: "/furniture-storage-in-dubai-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/affordable-movers-in-dubai",
    image: "/early-morning-apartment-loading-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.9,
  },

  // Locations
  {
    path: "/movers-and-packers-in-abu-dhabi",
    image: "/movers-and-packers-in-abu-dhabi-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-ajman",
    image: "/movers-in-ajman-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-al-ain",
    image: "/movers-in-al-ain-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-fujairah",
    image: "/movers-in-fujairah-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-ras-al-khaimah",
    image: "/movers-in-ras-al-khaimah-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-sharjah",
    image: "/movers-in-sharjah-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-umm-al-quwain",
    image: "/shoo-crew-with-covered-truck-shoo-movers-and-packers.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.8,
  },

  // Company
  {
    path: "/about-us",
    image: "/about-shoo-movers-and-packers-team.webp",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/contact-us",
    image: "/shoo-movers-and-packers-in-dubai-truck.jpg",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/faqs",
    image: "/shoo-movers-and-packers-in-dubai-truck.jpg",
    lastMod: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.6,
  },

  // Blog index
  {
    path: "/blog",
    image: "/movers-in-dubai-shoo-movers-and-packers.jpg",
    lastMod: "2026-12-11",
    changeFrequency: "weekly",
    priority: 0.6,
  },

  // Legal
  {
    path: "/privacy-policy",
    image: "/shoo-movers-and-packers-in-dubai-truck.jpg",
    lastMod: "2026-12-11",
    changeFrequency: "yearly",
    priority: 0.2,
  },
  {
    path: "/terms-and-conditions",
    image: "/shoo-movers-and-packers-in-dubai-truck.jpg",
    lastMod: "2026-12-11",
    changeFrequency: "yearly",
    priority: 0.2,
  },
];

/**
 * Generated from lib/sitemap.ts does not apply here: PAGES above is the full,
 * hardcoded list for every static page. Blog posts are the one dynamic set,
 * pulled from lib/blog-posts.tsx (the same data that builds /blog/[slug]) so a
 * new post is never missed; each post keeps its own `updated` date rather than
 * one of the dates above.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: Entry[] = PAGES.map(
    ({ path, image, lastMod, changeFrequency, priority }) => ({
      url: pageUrl(path),
      lastModified: lastMod,
      changeFrequency,
      priority,
      images: [abs(image)],
    }),
  );

  const postEntries: Entry[] = blogIndex.map((article) => ({
    url: pageUrl(article.href),
    lastModified: article.updated,
    changeFrequency: "yearly",
    priority: 0.5,
    images: [abs(article.image.src)],
  }));

  return [...staticEntries, ...postEntries];
}
