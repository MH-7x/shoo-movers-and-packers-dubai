import type { BlogPost } from "@/components/blog/types";
import { blogCards } from "@/lib/blog-posts";

/**
 * Card data for the blog sections.
 *
 * Derived from `blogArticles` in lib/blog-posts.tsx — the one place a post is
 * defined — so a card can never advertise a post that has no route. Add a post
 * there and it appears here, on the home page and in the sitemap.
 */
export const homeGuides: BlogPost[] = blogCards;

/** Newest posts first. */
export function getLatestPosts(limit = 4): BlogPost[] {
  return blogCards.slice(0, limit);
}
