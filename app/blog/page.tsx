import { Metadata } from "next";
import { BlogIndexClient } from "@/components/blog/blog-index-client";
import { visiblePosts, summarizePost } from "@/data/posts";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog",
  description:
    "Notes on building mobile apps, chess app analytics, engineering craft, and milestones.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogIndexClient posts={visiblePosts.map(summarizePost)} />;
}
