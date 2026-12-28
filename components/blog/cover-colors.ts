import type { BlogPostSummary } from "@/types/blog";
const DEFAULT_COLORS = ["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"] as const;

export function getCoverColors(post: BlogPostSummary) {
  const colors = post.header?.colors;
  const primary = colors?.[0] ?? DEFAULT_COLORS[0];
  const lightTint = colors?.[1] ?? DEFAULT_COLORS[1];
  const soft = colors?.[2] ?? DEFAULT_COLORS[2];
  const vivid = colors?.[3] ?? DEFAULT_COLORS[3];
  return { primary, lightTint, soft, vivid };
}
