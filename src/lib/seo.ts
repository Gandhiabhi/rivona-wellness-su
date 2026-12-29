import type { Metadata } from "next";
import { SITE_CONFIG } from "./site";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/lobby-corridor.jpg",
}: SeoOptions): Metadata {
  const canonicalUrl = `${SITE_CONFIG.url}${path === "/" ? "" : path}`;
  const ogImage = image.startsWith("http") ? image : `${SITE_CONFIG.url}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1600,
          height: 1066,
          alt: `${SITE_CONFIG.brandName} â€” ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
