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
      locale: "en_US",
      type: "article",
      siteName: siteConfig.name,
      title,
      description,
      url: path,
      images: [{ url: image, alt: imageAlt }],
      countryName: "United Arab Emirates",
      phoneNumbers: [siteConfig.phone],
    },
  };
}
