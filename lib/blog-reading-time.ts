import type { BlogSection } from "@/types/blog";

const WORDS_PER_MINUTE = 200;

function countWords(text: string): number {
  const cleaned = text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*#]/g, " ")
    .trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

/**
 * Estimates reading time using the standard 200 words-per-minute baseline.
 */
export function estimateReadingTime(sections: BlogSection[]): string {
  let words = 0;

  for (const section of sections) {
    words += countWords(section.heading);
    for (const p of section.paragraphs) words += countWords(p);
    for (const b of section.bullets ?? []) words += countWords(b);
    for (const img of section.images ?? []) {
      if (img.caption) words += countWords(img.caption);
    }
  }

  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}
