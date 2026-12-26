import type { GradientASCIIShape } from "@/components/ui/gradient-ascii/gradient-ascii-shaders";

export interface BlogHeaderConfig {
  shape?: GradientASCIIShape;
  colors?: string[];
  characters?: string;
  variation?: number;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPostBrief {
  angle: string;
  cover: string;
  visuals: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  draft?: boolean;
  header?: BlogHeaderConfig;
  brief?: BlogPostBrief;
  sections: BlogSection[];
}

export type BlogPostSummary = Omit<BlogPost, "sections">;
