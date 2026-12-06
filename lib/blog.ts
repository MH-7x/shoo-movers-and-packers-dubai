import type { BlogPost } from "@/components/blog/types";

/**
 * Static guides shown on the home page. Copy is exactly as supplied; the category,
 * date, author are placeholders until the real posts exist.
 */
export const homeGuides: BlogPost[] = [
  {
    id: "dubai-moving-checklist",
    title: "Dubai Moving Checklist",
    excerpt:
      "From booking movers and packing belongings to preparing the new property, our Dubai moving checklist covers the key tasks to organize before, during and after your move.",
    image: {
      src: "/movers-in-dubai-shoo-movers-and-packers.jpg",
      alt: "SHOO Movers and Packers crew loading boxes into a truck outside a Dubai villa",
    },
    category: "Moving Guides",
    date: "2026-11-14",
    author: "Mashal Huraira",
    href: "/blog/dubai-moving-checklist",
    linkLabel: "Read the Dubai Moving Checklist",
  },
  {
    id: "building-noc-moving-permit-guide",
    title: "Building NOC and Moving Permit Guide",
    excerpt:
      "Some Dubai buildings require advance approval before movers can enter or use service lifts. Our Dubai moving NOC and permit guide explains what to check with building management and when to arrange access.",
    image: {
      src: "/shoo-movers-and-packers-in-dubai-truck.jpg",
      alt: "SHOO Movers and Packers moving truck parked at sunset in Dubai",
    },
    category: "Moving Guides",
    date: "2026-11-10",
    author: "Mashal Huraira",
    href: "/blog/building-noc-and-moving-permit-guide",
    linkLabel: "Learn About NOCs and Moving Permits",
  },
  {
    id: "apartment-move-preparation",
    title: "How to Prepare for an Apartment Move",
    excerpt:
      "Apartment moves can involve lift reservations, building access and tighter loading arrangements. Read our apartment moving checklist for Dubai to prepare the property and belongings before the moving team arrives.",
    image: {
      src: "/shoo-movers-and-packers-truck-cutout.webp",
      alt: "SHOO Movers and Packers truck",
    },
    category: "Moving Guides",
    date: "2026-11-06",
    author: "Mashal Huraira",
    href: "/blog/how-to-prepare-for-an-apartment-move",
    linkLabel: "View the Apartment Moving Checklist",
  },
];

/**
 * Latest posts for every page except the home page.
 * TODO: replace the body with a CMS request and map each entry to a BlogPost
 * (image, category, date, author, title, excerpt, href). Until then it returns static data.
 */
export async function getLatestPosts(limit = 4): Promise<BlogPost[]> {
  return homeGuides.slice(0, limit);
}
