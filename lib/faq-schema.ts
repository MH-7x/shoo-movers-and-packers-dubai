import { isValidElement, type ReactNode } from "react";

import type { FaqItem } from "@/components/faq/types";
import type { FAQ } from "@/lib/schema";

/**
 * Plain text of a ReactNode answer. Walks `children` only (never renders or
 * calls components), so links, lists and fragments reduce to their text.
 */
function nodeToText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") {
    return "";
  }
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(nodeToText).join(" ");
  }
  if (isValidElement<{ children?: ReactNode; className?: string }>(node)) {
    // Screen-reader-only hints such as "(opens in a new tab)" are not answer text.
    if (node.props.className?.split(/\s+/).includes("sr-only")) return "";
    return nodeToText(node.props.children);
  }
  return "";
}

/** Reuses the visible FAQ items as the source for FAQPage markup. */
export function faqsForSchema(items: readonly FaqItem[]): FAQ[] {
  return items.map((item) => [
    item.question.replace(/\s+/g, " ").trim(),
    nodeToText(item.answer)
      .replace(/\s+/g, " ")
      .replace(/\s+([.,;:!?)])/g, "$1")
      .replace(/\(\s+/g, "(")
      .trim(),
  ]);
}
