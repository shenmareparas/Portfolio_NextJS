"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { BackButton } from "@/components/ui/back-button";
import { Badge } from "@/components/ui/badge";
import type { BlogPostSummary } from "@/types/blog";

const GradientASCII = dynamic(
  () => import("@/components/ui/gradient-ascii/gradient-ascii"),
  { ssr: false },
);

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

interface BlogPostHeaderProps {
  post: BlogPostSummary;
}

export function BlogPostHeader({ post }: BlogPostHeaderProps) {
  const mounted = useMounted();
  const { resolvedTheme } = useTheme();
  const isLight = mounted && resolvedTheme === "light";

  return (
    <header className="relative w-full min-h-svh flex flex-col justify-between overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <GradientASCII
          shape={post.header?.shape ?? "horizon"}
          colors={post.header?.colors}
          characters={post.header?.characters}
          variation={post.header?.variation ?? 0}
          lightMode={isLight}
          cellSize={18}
          density={0.8}
          glyphOpacity={isLight ? 0.75 : 0.85}
          gradientOpacity={isLight ? 0.75 : 0.9}
          glow={0.2}
          grain={0.08}
          intro={true}
          mouseInteraction={true}
          clickEffect="wave"
        />
      </div>

      {/* Smooth bottom fade into page background + contrast scrim for WCAG AA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background"
      />

      <div className="relative z-10 container mx-auto max-w-3xl px-4 pt-24">
        <BackButton
          href="/blog"
          className="group inline-flex w-fit items-center gap-2 rounded-md py-1 text-sm font-medium text-foreground/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <span className="underline-offset-4 group-hover:underline">
            Back to Blog
          </span>
        </BackButton>
      </div>

      <div className="relative z-10 container mx-auto max-w-3xl px-4 py-12 flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2 text-sm text-foreground/85">
          <time dateTime={post.publishedAt}>
            {formatDate(post.publishedAt)}
          </time>
          <span aria-hidden="true">•</span>
          <span>{post.readingTime}</span>
          {post.draft && (
            <Badge
              variant="outline"
              shape="pill"
              className="bg-background/75 backdrop-blur-sm"
            >
              Draft outline
            </Badge>
          )}
        </div>

        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-foreground">
          {post.title}
        </h1>

        <p className="max-w-2xl text-lg sm:text-xl text-foreground/85 leading-relaxed">
          {post.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {post.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              shape="pill"
              className="bg-secondary/85 backdrop-blur-sm"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative z-10 flex justify-center pb-[calc(5rem+env(safe-area-inset-bottom,0px))] md:pb-6 text-muted-foreground/80"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </div>
    </header>
  );
}
