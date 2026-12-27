import {
  createOgResponse,
  OG_CONTENT_TYPE,
  OG_SIZE,
} from "@/components/og/og-card";
import { BlogPostOgCard } from "@/components/og/og-layouts";
import { posts } from "@/data/posts";

export const alt = "Blog Post by Paras Shenmare";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

function getVisiblePosts() {
  return process.env.NODE_ENV === "production"
    ? posts.filter((post) => !post.draft)
    : posts;
}

export function generateStaticParams() {
  return getVisiblePosts().map((post) => ({
    slug: post.slug,
  }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const visiblePosts = getVisiblePosts();
  const post = visiblePosts.find((p) => p.slug === slug) ?? visiblePosts[0];
  return createOgResponse(await BlogPostOgCard({ post }));
}
