import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BlogPostHeader } from "@/components/blog/blog-post-header";
import { posts } from "@/data/posts";
import { siteConfig } from "@/data/config";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const postUrl = `${siteConfig.url}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Paras Shenmare`,
      description: post.description,
      url: postUrl,
      siteName: siteConfig.title,
      type: "article",
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Paras Shenmare`,
      description: post.description,
      creator: siteConfig.metadata.twitter.creator,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const currentIndex = posts.findIndex((p) => p.slug === slug);
  const post = posts[currentIndex];

  if (!post) {
    notFound();
  }

  const prevPost = posts[currentIndex - 1];
  const nextPost = posts[currentIndex + 1];

  return (
    <article className="w-full pb-24 md:pb-16">
      <BlogPostHeader
        post={{
          slug: post.slug,
          title: post.title,
          description: post.description,
          publishedAt: post.publishedAt,
          readingTime: post.readingTime,
          tags: post.tags,
          draft: post.draft,
          header: post.header,
        }}
      />

      <div className="container mx-auto max-w-3xl px-4 pt-12 space-y-10">
        {post.draft && post.brief && (
          <aside
            aria-label="Draft brief"
            className="rounded-xl border border-border/60 bg-muted/30 p-5 sm:p-6 space-y-4"
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Post Brief (Draft)
            </h2>
            <dl className="grid gap-4 text-sm sm:text-base">
              <div>
                <dt className="font-semibold text-foreground">Angle</dt>
                <dd className="mt-0.5 text-muted-foreground">
                  {post.brief.angle}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Cover</dt>
                <dd className="mt-0.5 text-muted-foreground leading-relaxed">
                  {post.brief.cover}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Visuals</dt>
                <dd className="mt-0.5 text-muted-foreground">
                  {post.brief.visuals}
                </dd>
              </div>
            </dl>
          </aside>
        )}

        <div className="space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-7 text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="leading-7">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {(prevPost || nextPost) && (
          <nav
            aria-label="Post navigation"
            className="grid gap-4 sm:grid-cols-2 border-t border-border/40 pt-8"
          >
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="group flex flex-col gap-1 rounded-xl border border-border/60 p-4 transition-colors hover:border-primary/40 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background no-underline"
              >
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </span>
                <span className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {prevPost.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextPost && (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group flex flex-col items-end gap-1 rounded-xl border border-border/60 p-4 text-right transition-colors hover:border-primary/40 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background no-underline"
              >
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  Next
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {nextPost.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </article>
  );
}
