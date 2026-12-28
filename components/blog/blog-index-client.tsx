"use client";

import { useMemo, useState } from "react";
import { ArrowDownWideNarrow, LayoutGrid, List, Search, X } from "lucide-react";
import { BlogCard } from "@/components/blog/blog-card";
import {
  BLOG_LIST_COLUMNS,
  BlogListRow,
} from "@/components/blog/blog-list-row";
import { Button } from "@/components/ui/button";
import { triggerMobileHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import type { BlogPostSummary } from "@/types/blog";

type SortOption = "newest" | "oldest" | "shortest";
type BlogViewMode = "grid" | "list";

interface BlogIndexClientProps {
  posts: BlogPostSummary[];
}

function parseReadingMinutes(readingTime: string): number {
  const match = readingTime.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : Number.MAX_SAFE_INTEGER;
}

function BlogGrid({
  posts,
  showFeatured,
}: BlogIndexClientProps & { showFeatured: boolean }) {
  const featuredPost = showFeatured ? posts[0] : null;
  const gridPosts = featuredPost ? posts.slice(1) : posts;
  return (
    <div className="space-y-8">
      {featuredPost && (
        <section aria-label="Featured post">
          <BlogCard post={featuredPost} variant="featured" index={0} />
        </section>
      )}

      {gridPosts.length > 0 && (
        <section
          aria-label={featuredPost ? "More posts" : "Filtered posts"}
          className="grid gap-6 md:grid-cols-2"
        >
          {gridPosts.map((post, index) => (
            <BlogCard
              key={post.slug}
              post={post}
              index={featuredPost ? index + 1 : index}
            />
          ))}
        </section>
      )}
    </div>
  );
}

export function BlogIndexClient({ posts }: BlogIndexClientProps) {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [viewMode, setViewMode] = useState<BlogViewMode>("grid");

  const tagEntries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries()).sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    );
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const matches = posts.filter((post) => {
      const matchesTag =
        selectedTag === "All" || post.tags.includes(selectedTag);
      if (!matchesTag) return false;
      if (!normalizedQuery) return true;

      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.description.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });

    return matches.sort((a, b) => {
      if (sortBy === "oldest") {
        return a.publishedAt.localeCompare(b.publishedAt);
      }
      if (sortBy === "shortest") {
        return (
          parseReadingMinutes(a.readingTime) -
          parseReadingMinutes(b.readingTime)
        );
      }
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [posts, selectedTag, searchQuery, sortBy]);

  const hasActiveFilter =
    selectedTag !== "All" ||
    searchQuery.trim().length > 0 ||
    sortBy !== "newest";
  function handleSelectTag(tag: string) {
    triggerMobileHaptic("selection");
    setSelectedTag(tag);
  }

  function handleResetFilters() {
    triggerMobileHaptic("selection");
    setSelectedTag("All");
    setSearchQuery("");
    setSortBy("newest");
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 md:py-16 space-y-10">
      <header className="space-y-6 border-b border-border/60 pb-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
              Blog
            </h1>
            <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
              Writing on mobile apps, analytics, milestones, and engineering
              craft.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <p className="text-sm text-muted-foreground">
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
              {selectedTag !== "All" ? ` in ${selectedTag}` : ""}
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Search & sort toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="h-10 w-full rounded-xl border border-border/70 bg-background pl-9 pr-9 text-base sm:text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  triggerMobileHaptic("selection");
                  setSearchQuery("");
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2.5 sm:justify-end">
            <div className="flex items-center gap-2">
              <ArrowDownWideNarrow
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-muted-foreground"
              />
              <label htmlFor="blog-sort" className="sr-only">
                Sort articles
              </label>
              <select
                id="blog-sort"
                value={sortBy}
                onChange={(event) => {
                  triggerMobileHaptic("selection");
                  setSortBy(event.target.value as SortOption);
                }}
                className="h-10 rounded-xl border border-border/70 bg-background px-3 text-base sm:text-sm font-medium text-foreground transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="shortest">Shortest read</option>
              </select>
            </div>

            <div
              role="group"
              aria-label="Blog layout view"
              className="inline-flex h-10 items-center rounded-xl border border-border/70 bg-muted/40 p-1"
            >
              <button
                type="button"
                aria-pressed={viewMode === "grid"}
                aria-label="Grid view"
                onClick={() => {
                  triggerMobileHaptic("selection");
                  setViewMode("grid");
                }}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  viewMode === "grid"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "list"}
                aria-label="List view"
                onClick={() => {
                  triggerMobileHaptic("selection");
                  setViewMode("list");
                }}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  viewMode === "list"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">List</span>
              </button>
            </div>
          </div>
        </div>

        {/* Topic filter pills with counts */}
        {tagEntries.length > 0 && (
          <div
            role="group"
            aria-label="Filter posts by topic"
            className="flex flex-wrap items-center gap-2"
          >
            {[["All", posts.length] as const, ...tagEntries].map(
              ([tag, count]) => {
                const isActive = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectTag(tag)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border/70 bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                    )}
                  >
                    <span>{tag}</span>
                    <span
                      className={cn(
                        "tabular-nums text-[11px]",
                        isActive
                          ? "text-background/75"
                          : "text-muted-foreground/80",
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              },
            )}
          </div>
        )}
      </header>

      {filteredPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border/70 px-6 py-16 text-center">
          <p className="text-sm text-muted-foreground">
            No articles match your current filters.
          </p>
          <Button variant="outline" size="sm" onClick={handleResetFilters}>
            Reset filters
          </Button>
        </div>
      ) : viewMode === "list" ? (
        <section aria-label="Blog articles list">
          <div
            aria-hidden="true"
            className={cn(
              "hidden items-center gap-5 border-b border-border/60 px-3 pb-3 text-xs font-medium text-muted-foreground md:grid",
              BLOG_LIST_COLUMNS,
            )}
          >
            <span />
            <span>Article</span>
            <span>Topics</span>
            <span className="text-right">Published</span>
            <span className="w-4" />
          </div>
          <div className="divide-y divide-border/40 border-b border-border/40">
            {filteredPosts.map((post) => (
              <BlogListRow key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : (
        <BlogGrid posts={filteredPosts} showFeatured={!hasActiveFilter} />
      )}
    </div>
  );
}
