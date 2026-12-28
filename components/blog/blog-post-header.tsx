"use client";

import { useHydrated } from "@/hooks/use-hydrated";
import { formatCalendarDate } from "@/lib/calendar-date";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { m } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { ScrollHint } from "@/components/ui/scroll-hint";
import { BackButton } from "@/components/ui/back-button";
import { Badge } from "@/components/ui/badge";
import { BlogCopyLink } from "@/components/blog/blog-copy-link";
import { useNavigation } from "@/components/providers/navigation-provider";
import type { BlogPostSummary } from "@/types/blog";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const GradientASCII = dynamic(
  () => import("@/components/ui/gradient-ascii/gradient-ascii"),
  { ssr: false },
);

function BlogHeroBackground({
  header,
  shouldAnimate,
}: {
  header: BlogPostSummary["header"];
  shouldAnimate: boolean;
}) {
  const { resolvedTheme } = useTheme();
  const isLight = useHydrated() && resolvedTheme === "light";
  return (
    <>
      <m.div
        initial={shouldAnimate ? { opacity: 0, scale: 1.03 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          shouldAnimate ? { duration: 0.4, ease: HERO_EASE } : { duration: 0 }
        }
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <GradientASCII
          shape={header?.shape ?? "horizon"}
          colors={header?.colors}
          characters={header?.characters}
          variation={header?.variation ?? 0}
          lightMode={isLight}
          cellSize={18}
          density={0.8}
          glyphOpacity={isLight ? 0.58 : 0.85}
          gradientOpacity={isLight ? 0.55 : 0.9}
          glow={isLight ? 0.08 : 0.2}
          grain={isLight ? 0.03 : 0.08}
          flicker={0.2}
          scale={1.8}
          speed={1.5}
          intro={true}
          mouseInteraction={true}
          clickEffect="wave"
        />
      </m.div>
      {/* Smooth bottom fade into page background + contrast scrim for WCAG AA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/35 via-background/20 to-background dark:from-background/50 dark:via-background/30 dark:to-background"
      />
    </>
  );
}

interface BlogPostHeaderProps {
  post: BlogPostSummary;
}

export function BlogPostHeader({ post }: BlogPostHeaderProps) {
  const { previousPath } = useNavigation();
  // Keep initial SSR load visible immediately for LCP; animate smoothly on client navigation
  const shouldAnimate = previousPath !== null;

  return (
    <header className="relative w-full min-h-svh flex flex-col justify-between overflow-hidden bg-background">
      <BlogHeroBackground header={post.header} shouldAnimate={shouldAnimate} />
      <div aria-hidden="true" className="pt-24" />

      <div className="relative z-10 container mx-auto max-w-3xl px-4 py-12 flex flex-col gap-5">
        <m.div
          initial={shouldAnimate ? { opacity: 0, x: -8 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={
            shouldAnimate
              ? { duration: 0.45, delay: 0.05, ease: HERO_EASE }
              : { duration: 0 }
          }
        >
          <BackButton
            href="/blog"
            className="group inline-flex w-fit items-center gap-2 rounded-md py-1 text-sm font-medium text-foreground/90 dark:drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span className="underline-offset-4 group-hover:underline">
              Back to Blog
            </span>
          </BackButton>
        </m.div>

        <m.div
          initial={shouldAnimate ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldAnimate
              ? { duration: 0.45, delay: 0.08, ease: HERO_EASE }
              : { duration: 0 }
          }
          className="flex flex-wrap items-center gap-2 text-sm text-foreground/85"
        >
          <time dateTime={post.publishedAt}>
            {formatCalendarDate(post.publishedAt, "long")}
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
        </m.div>

        <m.h1
          initial={shouldAnimate ? { opacity: 0, y: 16 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldAnimate
              ? { duration: 0.55, delay: 0.14, ease: HERO_EASE }
              : { duration: 0 }
          }
          className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-foreground"
        >
          {post.title}
        </m.h1>

        <m.p
          initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldAnimate
              ? { duration: 0.5, delay: 0.22, ease: HERO_EASE }
              : { duration: 0 }
          }
          className="max-w-2xl text-lg sm:text-xl text-foreground/85 leading-relaxed"
        >
          {post.description}
        </m.p>

        <m.div
          initial={shouldAnimate ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldAnimate
              ? { duration: 0.45, delay: 0.28, ease: HERO_EASE }
              : { duration: 0 }
          }
          className="flex flex-wrap items-center justify-between gap-3 pt-1"
        >
          <div className="flex flex-wrap gap-1.5">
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
          <BlogCopyLink path={`/blog/${post.slug}`} />
        </m.div>
      </div>

      <m.div
        initial={shouldAnimate ? { opacity: 0, y: -6 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldAnimate
            ? { duration: 0.5, delay: 0.36, ease: HERO_EASE }
            : { duration: 0 }
        }
        className="relative z-10 flex justify-center pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] md:pb-6"
      >
        <ScrollHint
          label="Scroll"
          targetId="blog-article-content"
          ariaLabel="Scroll to article"
        />
      </m.div>
    </header>
  );
}
