import type { GradientASCIIShape } from "@/components/ui/gradient-ascii/gradient-ascii-shaders";
import type { GalleryItem } from "@/types/project";

export interface BlogHeaderConfig {
  shape?: GradientASCIIShape;
  colors?: string[];
  characters?: string;
  variation?: number;
}

export interface BlogCodeBlock {
  code: string;
  language: string;
  filename?: string;
  caption?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
}

export interface BlogImage {
  src: GalleryItem;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export type BlogChartId =
  | "chess-acquisitions"
  | "chess-active-users"
  | "chess-retention"
  | "chess-ratings";

export interface BlogCallout {
  label?: string;
  text: string;
  tone?: "note" | "quote";
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: BlogCallout;
  codeBlocks?: BlogCodeBlock[];
  images?: BlogImage[];
  charts?: BlogChartId[];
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
  featuredProjectSlug?: string;
  header?: BlogHeaderConfig;
  brief?: BlogPostBrief;
  sections: BlogSection[];
}

export type BlogPostSummary = Omit<BlogPost, "sections">;
