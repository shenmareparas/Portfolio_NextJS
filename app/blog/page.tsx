import Link from "next/link";
import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on building mobile apps, chess app analytics, engineering craft, and milestones.",
  alternates: {
    canonical: "/blog",
  },
};

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export default function BlogPage() {
  const visiblePosts =
    process.env.NODE_ENV === "production"
      ? posts.filter((post) => !post.draft)
      : posts;

  return (
    <div className="container mx-auto max-w-3xl py-12 md:py-16 px-4 space-y-10">
      <header className="space-y-2 border-b border-border/60 pb-8">
        <h1 className="font-heading text-4xl font-bold tracking-tight">Blog</h1>
        <p className="text-lg text-muted-foreground">
          Writing on mobile apps, analytics, milestones, and engineering craft.
        </p>
      </header>

      <ul className="divide-y divide-border/60">
        {visiblePosts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group grid gap-3 py-7 transition-colors sm:grid-cols-[7.5rem_1fr_auto] sm:items-start sm:gap-6 rounded-xl -mx-3 px-3 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background no-underline"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground sm:flex-col sm:items-start sm:gap-1 sm:pt-1.5 font-mono">
                <time dateTime={post.publishedAt}>
                  {formatDate(post.publishedAt)}
                </time>
                <span aria-hidden="true" className="sm:hidden">
                  •
                </span>
                <span>{post.readingTime}</span>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {post.title}
                  </h2>
                  {post.draft && (
                    <Badge variant="outline" shape="pill">
                      Draft
                    </Badge>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {post.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" shape="pill">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <ArrowUpRight
                className="hidden sm:block h-4 w-4 shrink-0 mt-1.5 text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
