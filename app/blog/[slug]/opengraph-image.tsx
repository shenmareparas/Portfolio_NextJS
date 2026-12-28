import { createOgResponse, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-response";
import { BlogPostOgCard } from "@/components/og/og-layouts";
import { visiblePosts } from "@/data/posts";

export const alt = "Blog Post by Paras Shenmare";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return visiblePosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = visiblePosts.find((p) => p.slug === slug) ?? visiblePosts[0];
  return createOgResponse(await BlogPostOgCard({ post }));
}
