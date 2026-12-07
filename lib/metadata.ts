import type { Metadata } from "next";
import { pageUrl } from "./schema";
import { siteConfig } from "./site";

type Args = {
  title: NonNullable<Metadata["title"]>;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
};

/**
 * Every OG image in public/ is 1200x900 (4:3).
 *
 * Declaring the dimensions saves social platforms a round trip to measure the
 * file before they can lay the card out. Change these if the source images
 * change ratio.
 */
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 900;

export function buildMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
}: Args): Metadata {
  return {
    title,
    description,
    alternates: { canonical: pageUrl(path) },
    openGraph: {
      // en-AE, matching <html lang> in app/layout.tsx and BUSINESS.language.
      locale: "en_AE",
      // These are pages, not articles. A blog post overrides this to "article"
      // in app/blog/[slug]/page.tsx, where it is actually true.
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: path,
      images: [
        {
          url: image,
          alt: imageAlt,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
        },
      ],
      countryName: "United Arab Emirates",
      phoneNumbers: [siteConfig.phone],
    },
  };
}
