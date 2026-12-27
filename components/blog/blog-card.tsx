"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useNavigation } from "@/components/providers/navigation-provider";
import { triggerMobileHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import type { BlogPostSummary } from "@/types/blog";

const DEFAULT_COLORS = ["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"] as const;

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

function getCoverColors(post: BlogPostSummary) {
  const colors = post.header?.colors;
  const primary = colors?.[0] ?? DEFAULT_COLORS[0];
  const lightTint = colors?.[1] ?? DEFAULT_COLORS[1];
  const soft = colors?.[2] ?? DEFAULT_COLORS[2];
  const vivid = colors?.[3] ?? DEFAULT_COLORS[3];
  return { primary, lightTint, soft, vivid };
}

interface BlogCardProps {
  post: BlogPostSummary;
  variant?: "featured" | "default";
  index?: number;
}

export function BlogCard({
  post,
  variant = "default",
  index = 0,
}: BlogCardProps) {
  const { previousPath } = useNavigation();
  const shouldAnimate = previousPath !== null;
  const isFeatured = variant === "featured";
  const { primary, lightTint, soft, vivid } = getCoverColors(post);

  const cardStyle = {
    "--blog-accent": primary,
    "--blog-accent-dark": vivid,
  } as React.CSSProperties;

  const badgeStyle = {
    "--accent-light": primary,
    "--accent-dark": vivid,
    "--accent-light-bg": `${primary}14`,
    "--accent-dark-bg": `${vivid}1f`,
  } as React.CSSProperties;

  const coverStyle = {
    backgroundImage: `radial-gradient(ellipse 85% 75% at 15% 15%, ${vivid}66, transparent 60%), radial-gradient(ellipse 75% 70% at 88% 85%, ${primary}75, transparent 62%), radial-gradient(ellipse 55% 55% at 55% 45%, ${soft}55, transparent 70%), linear-gradient(135deg, ${lightTint} 0%, ${soft}40 100%)`,
  } as React.CSSProperties;

  const darkCoverStyle = {
    backgroundImage: `radial-gradient(ellipse 85% 75% at 15% 15%, ${vivid}4a, transparent 60%), radial-gradient(ellipse 75% 70% at 88% 85%, ${primary}88, transparent 64%), radial-gradient(ellipse 55% 55% at 55% 45%, ${soft}2e, transparent 70%), linear-gradient(135deg, #0b0d12 0%, ${primary}38 100%)`,
  } as React.CSSProperties;

  return (
    <m.article
      initial={shouldAnimate ? { opacity: 0, y: 18 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldAnimate ? 0.4 : 0,
        delay: shouldAnimate ? Math.min(index * 0.07, 0.28) : 0,
      }}
      className="group h-full"
    >
      <Card
        style={cardStyle}
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-xl border-border/50 bg-card shadow-sm transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-2xl group-focus-within:shadow-lg dark:group-focus-within:shadow-2xl",
          isFeatured && "md:grid md:grid-cols-[1.25fr_1fr]",
        )}
      >
        {/* Accent border glow on hover/focus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
        >
          <div className="absolute inset-0 rounded-xl border-2 border-[var(--blog-accent)] opacity-45 dark:border-[var(--blog-accent-dark)]" />
          <div className="absolute inset-0 rounded-xl bg-[var(--blog-accent)] opacity-[0.025] dark:bg-[var(--blog-accent-dark)]" />
        </div>

        <Link
          href={`/blog/${post.slug}`}
          onClick={() => triggerMobileHaptic("light")}
          className="absolute inset-0 z-10 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blog-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:focus-visible:ring-[var(--blog-accent-dark)]"
        >
          <span className="sr-only">Read {post.title}</span>
        </Link>

        {/* Gradient poster cover with main title inside */}
        <div
          className={cn(
            "relative flex flex-col justify-between overflow-hidden border-b border-border/40 p-5 sm:p-6",
            isFeatured
              ? "min-h-[15rem] md:min-h-[20rem] md:border-b-0 md:border-r md:p-7 lg:p-8"
              : "min-h-[13.5rem]",
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-transform duration-500 group-hover:scale-105 group-focus-within:scale-105 dark:hidden"
            style={coverStyle}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden transition-transform duration-500 group-hover:scale-105 group-focus-within:scale-105 dark:block"
            style={darkCoverStyle}
          />
          {/* Subtle dot grid texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.14)_1px,transparent_1px)] [background-size:14px_14px] opacity-35 dark:bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] dark:opacity-30"
          />
          {/* Contrast scrim for readable title typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/35 to-background/10 dark:from-background/85 dark:via-background/40 dark:to-transparent"
          />

          <div className="relative flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isFeatured && (
                <Badge
                  variant="secondary"
                  shape="pill"
                  className="bg-background/85 text-foreground backdrop-blur-sm"
                >
                  Latest
                </Badge>
              )}
              {post.draft && (
                <Badge
                  variant="outline"
                  shape="pill"
                  className="bg-background/85 text-foreground backdrop-blur-sm"
                >
                  Draft
                </Badge>
              )}
            </div>
            <span className="rounded-full bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground/85 backdrop-blur-sm">
              {post.readingTime}
            </span>
          </div>

          <h2
            className={cn(
              "relative pt-8 font-heading font-bold tracking-tight text-foreground transition-colors duration-250 group-hover:text-[var(--blog-accent)] group-focus-within:text-[var(--blog-accent)] dark:group-hover:text-[var(--blog-accent-dark)] dark:group-focus-within:text-[var(--blog-accent-dark)]",
              isFeatured
                ? "text-2xl sm:text-[1.85rem] leading-[1.2]"
                : "text-xl sm:text-[1.35rem] leading-snug",
            )}
          >
            {post.title}
          </h2>
        </div>

        {/* Supporting metadata, summary & tags */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6",
            isFeatured && "md:p-7 lg:p-8",
          )}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <time
                dateTime={post.publishedAt}
                className="text-xs font-medium text-muted-foreground"
              >
                {formatDate(post.publishedAt)}
              </time>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 translate-y-1 text-muted-foreground opacity-0 transition-[transform,opacity,color] duration-250 group-hover:translate-y-0 group-hover:opacity-100 group-hover:text-[var(--blog-accent)] group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:text-[var(--blog-accent)] dark:group-hover:text-[var(--blog-accent-dark)] dark:group-focus-within:text-[var(--blog-accent-dark)]"
              />
            </div>

            <p
              className={cn(
                "text-sm leading-relaxed text-muted-foreground",
                isFeatured ? "line-clamp-4 sm:text-[0.95rem]" : "line-clamp-3",
              )}
            >
              {post.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {post.tags.map((tag) => (
              <Badge
                key={tag}
                variant="accented"
                shape="pill"
                style={badgeStyle}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </m.article>
  );
}
