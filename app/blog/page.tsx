import { Metadata } from "next";
import { BlogIndexClient } from "@/components/blog/blog-index-client";
import { posts } from "@/data/posts";
import { buildPageMetadata } from "@/lib/metadata";
import type { BlogPostSummary } from "@/types/blog";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog",
  description:
    "Notes on building mobile apps, chess app analytics, engineering craft, and milestones.",
  path: "/blog",
});

export default function BlogPage() {
  const visiblePosts: BlogPostSummary[] = (
    process.env.NODE_ENV === "production"
      ? posts.filter((post) => !post.draft)
      : posts
  )
    .toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map(
      ({
        slug,
        title,
        description,
        publishedAt,
        readingTime,
        tags,
        draft,
        featuredProjectSlug,
        header,
        brief,
      }) => ({
        slug,
        title,
        description,
        publishedAt,
        readingTime,
        tags,
        draft,
        featuredProjectSlug,
        header,
        brief,
      }),
    );

  return <BlogIndexClient posts={visiblePosts} />;
}
