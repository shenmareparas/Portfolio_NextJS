"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { triggerMobileHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import type { BlogPostSummary } from "@/types/blog";

const DEFAULT_COLORS = ["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"] as const;

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

export const BLOG_LIST_COLUMNS =
  "grid-cols-[40px_minmax(0,1fr)_auto] md:grid-cols-[44px_minmax(0,1.6fr)_minmax(0,0.9fr)_124px_auto]";

function formatDate(isoDate: string): string {
  return DATE_FORMATTER.format(new Date(`${isoDate}T00:00:00Z`));
}

function getSwatchColors(post: BlogPostSummary) {
  const colors = post.header?.colors;
  const primary = colors?.[0] ?? DEFAULT_COLORS[0];
  const lightTint = colors?.[1] ?? DEFAULT_COLORS[1];
  const soft = colors?.[2] ?? DEFAULT_COLORS[2];
  const vivid = colors?.[3] ?? DEFAULT_COLORS[3];
  return { primary, lightTint, soft, vivid };
}

interface BlogListRowProps {
  post: BlogPostSummary;
}

export function BlogListRow({ post }: BlogListRowProps) {
  const { primary, lightTint, soft, vivid } = getSwatchColors(post);
  const visibleTags = post.tags.slice(0, 2);
  const overflowCount = Math.max(0, post.tags.length - 2);
  const formattedDate = formatDate(post.publishedAt);

  const rowStyle = {
    "--blog-accent": primary,
    "--blog-accent-dark": vivid,
  } as React.CSSProperties;

  const badgeStyle = {
    "--accent-light": primary,
    "--accent-dark": vivid,
    "--accent-light-bg": `${primary}14`,
    "--accent-dark-bg": `${vivid}1f`,
  } as React.CSSProperties;

  const lightSwatchStyle = {
    backgroundImage: `radial-gradient(ellipse 90% 80% at 15% 15%, ${vivid}88, transparent 62%), radial-gradient(ellipse 80% 75% at 85% 85%, ${primary}aa, transparent 64%), linear-gradient(135deg, ${lightTint} 0%, ${soft}55 100%)`,
  } as React.CSSProperties;

  const darkSwatchStyle = {
    backgroundImage: `radial-gradient(ellipse 90% 80% at 15% 15%, ${vivid}66, transparent 62%), radial-gradient(ellipse 80% 75% at 85% 85%, ${primary}aa, transparent 64%), linear-gradient(135deg, #0b0d12 0%, ${primary}48 100%)`,
  } as React.CSSProperties;

  return (
    <article style={rowStyle} className="group relative">
      {/* Flush left accent bar on hover/focus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[3px] bg-[var(--blog-accent)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-[var(--blog-accent-dark)]"
      />

      <Link
        href={`/blog/${post.slug}`}
        onClick={() => triggerMobileHaptic("light")}
        className={cn(
          "grid items-center gap-3.5 px-2 py-4 transition-colors duration-200 hover:bg-foreground/[0.03] focus-visible:bg-foreground/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--blog-accent)] dark:hover:bg-foreground/[0.04] dark:focus-visible:bg-foreground/[0.04] dark:focus-visible:ring-[var(--blog-accent-dark)] sm:gap-5 sm:px-3",
          BLOG_LIST_COLUMNS,
        )}
      >
        {/* Gradient cover swatch tile */}
        <div
          aria-hidden="true"
          className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-border/60 md:h-11 md:w-11"
        >
          <div
            className="absolute inset-0 dark:hidden"
            style={lightSwatchStyle}
          />
          <div
            className="absolute inset-0 hidden dark:block"
            style={darkSwatchStyle}
          />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.16)_1px,transparent_1px)] [background-size:8px_8px] opacity-35 dark:bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] dark:opacity-30" />
        </div>

        {/* Title & summary */}
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2">
            <h2 className="truncate font-heading text-[0.95rem] font-semibold leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-[var(--blog-accent)] group-focus-within:text-[var(--blog-accent)] dark:group-hover:text-[var(--blog-accent-dark)] dark:group-focus-within:text-[var(--blog-accent-dark)]">
              {post.title}
            </h2>
            {post.draft && (
              <Badge
                variant="outline"
                shape="pill"
                className="shrink-0 text-[11px]"
              >
                Draft
              </Badge>
            )}
          </div>
          <p className="truncate text-sm leading-snug text-muted-foreground">
            {post.description}
          </p>
          <p className="truncate text-xs font-medium text-muted-foreground md:hidden">
            <time dateTime={post.publishedAt}>{formattedDate}</time>
            <span aria-hidden="true"> · </span>
            <span>{post.readingTime}</span>
          </p>
        </div>

        {/* Topic pills (single-line, uniform row height) */}
        <div className="hidden min-w-0 flex-nowrap items-center gap-1.5 overflow-hidden md:flex">
          {visibleTags.map((tag) => (
            <Badge
              key={tag}
              variant="accented"
              shape="pill"
              className="shrink-0 whitespace-nowrap"
              style={badgeStyle}
            >
              {tag}
            </Badge>
          ))}
          {overflowCount > 0 && (
            <Badge
              variant="outline"
              shape="pill"
              className="shrink-0 whitespace-nowrap tabular-nums text-muted-foreground"
            >
              +{overflowCount}
            </Badge>
          )}
        </div>

        {/* Date & reading time (desktop) */}
        <div className="hidden flex-col items-end gap-0.5 text-right md:flex">
          <time
            dateTime={post.publishedAt}
            className="whitespace-nowrap text-xs font-medium tabular-nums text-foreground/90"
          >
            {formattedDate}
          </time>
          <span className="whitespace-nowrap text-xs text-muted-foreground">
            {post.readingTime}
          </span>
        </div>

        {/* Arrow */}
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--blog-accent)] group-focus-within:-translate-y-0.5 group-focus-within:translate-x-0.5 group-focus-within:text-[var(--blog-accent)] dark:group-hover:text-[var(--blog-accent-dark)] dark:group-focus-within:text-[var(--blog-accent-dark)]"
        />
      </Link>
    </article>
  );
}
