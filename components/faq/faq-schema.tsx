import type { FaqItem } from "@/components/faq/types";
import { convertFaqsForSchema } from "@/lib/ConvertFaqsInRaw";
import { generateFAQSchema } from "@/lib/GenerateFaqSchema";

/** Renders FAQPage JSON-LD built from the same items the section displays. */
export function FaqSchema({ items }: { items: FaqItem[] }) {
  const json = generateFAQSchema(convertFaqsForSchema(items)).replace(
    /</g,
    "\\u003c",
  );

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
