import type { Metadata } from "next";
import { siteConfig } from "@/data/config";

export interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  tags?: string[];
  absoluteTitle?: boolean;
}

/**
 * Builds consistent route metadata without overriding colocated
 * `opengraph-image.tsx` / `twitter-image.tsx` files.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  type = "website",
  publishedTime,
  authors,
  tags,
  absoluteTitle = false,
}: BuildPageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl =
    normalizedPath === "/"
      ? siteConfig.url
      : `${siteConfig.url}${normalizedPath}`;
  const resolvedOgTitle =
    ogTitle ?? (absoluteTitle ? title : `${title} | Paras Shenmare`);
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type,
      locale: siteConfig.metadata.openGraph.locale,
      siteName: siteConfig.metadata.openGraph.siteName,
      url: canonicalUrl,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && authors ? { authors } : {}),
      ...(type === "article" && tags ? { tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      creator: siteConfig.metadata.twitter.creator,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
    },
  };
}
