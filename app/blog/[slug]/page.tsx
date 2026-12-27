import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { BlogCodeBlock } from "@/components/blog/blog-code-block";
import { renderBlogInlineText } from "@/components/blog/blog-inline-text";
import { BlogPostHeader } from "@/components/blog/blog-post-header";
import { BlogProjectCard } from "@/components/blog/blog-project-card";
import { BlogReadingProgress } from "@/components/blog/blog-reading-progress";
import { BlogToc } from "@/components/blog/blog-toc";
import { ChessAnalyticsChart } from "@/components/blog/chess-charts";
import { ProjectNavLink } from "@/components/projects/project-nav-link";
import { posts } from "@/data/posts";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";

function slugifyHeading(heading: string): string {
  return heading
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const MasonryGallery = dynamic(() =>
  import("@/components/ui/masonry-gallery").then((m) => m.MasonryGallery),
);

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function getVisiblePosts() {
  return process.env.NODE_ENV === "production"
    ? posts.filter((post) => !post.draft)
    : posts;
}

export async function generateStaticParams() {
  return getVisiblePosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getVisiblePosts().find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    authors: [profile.fullName],
    tags: post.tags,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const visiblePosts = getVisiblePosts();
  const currentIndex = visiblePosts.findIndex((p) => p.slug === slug);
  const post = visiblePosts[currentIndex];

  if (!post) {
    notFound();
  }

  const prevPost = visiblePosts[currentIndex - 1];
  const nextPost = visiblePosts[currentIndex + 1];
  const featuredProject = post.featuredProjectSlug
    ? projects.find((project) => project.slug === post.featuredProjectSlug)
    : undefined;
  const sectionsWithIds = post.sections.map((section) => ({
    ...section,
    id: slugifyHeading(section.heading),
  }));
  const tocItems = sectionsWithIds.map(({ id, heading }) => ({ id, heading }));

  const accentLight = post.header?.colors?.[0];
  const accentDark = post.header?.colors?.[3] ?? accentLight;
  const articleStyle = accentLight
    ? ({
        "--blog-accent-light": accentLight,
        "--blog-accent-dark": accentDark,
      } as CSSProperties)
    : undefined;

  return (
    <article className="blog-article w-full pb-16" style={articleStyle}>
      <BlogReadingProgress />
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

      <div
        id="blog-article-content"
        className="container mx-auto max-w-6xl px-4 pt-12 scroll-mt-10 sm:scroll-mt-12 lg:scroll-mt-14"
      >
        <div className="xl:grid xl:grid-cols-[1fr_minmax(0,48rem)_1fr] xl:gap-10">
          <div className="hidden xl:block" aria-hidden="true" />
          <div className="mx-auto w-full max-w-3xl space-y-10">
            {featuredProject && <BlogProjectCard project={featuredProject} />}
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
              {sectionsWithIds.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 space-y-3"
                >
                  <h2 className="text-2xl font-semibold tracking-tight">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base leading-7 text-muted-foreground"
                    >
                      {renderBlogInlineText(paragraph)}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="leading-7">
                          {renderBlogInlineText(bullet)}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.callout &&
                    (section.callout.tone === "quote" ? (
                      <blockquote className="my-2 border-l-2 border-[var(--blog-accent,var(--foreground))] pl-5 py-1 space-y-1">
                        {section.callout.label && (
                          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--blog-accent,var(--muted-foreground))] not-italic">
                            {section.callout.label}
                          </p>
                        )}
                        <p className="text-lg leading-relaxed text-foreground">
                          {renderBlogInlineText(section.callout.text)}
                        </p>
                      </blockquote>
                    ) : (
                      <aside
                        aria-label={section.callout.label ?? "Note"}
                        className="my-2 rounded-xl border border-border/60 border-l-2 border-l-[var(--blog-accent,var(--foreground))] bg-[color-mix(in_srgb,var(--blog-accent,var(--muted))_7%,transparent)] p-4 sm:p-5 space-y-1.5"
                      >
                        {section.callout.label && (
                          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--blog-accent,var(--foreground))]">
                            {section.callout.label}
                          </p>
                        )}
                        <p className="text-sm sm:text-base leading-7 text-foreground/90">
                          {renderBlogInlineText(section.callout.text)}
                        </p>
                      </aside>
                    ))}
                  {section.codeBlocks && section.codeBlocks.length > 0 && (
                    <div className="space-y-4 pt-1">
                      {section.codeBlocks.map((block) => (
                        <BlogCodeBlock
                          key={
                            block.filename ?? `${block.language}-${block.code}`
                          }
                          {...block}
                        />
                      ))}
                    </div>
                  )}
                  {section.charts && section.charts.length > 0 && (
                    <div className="space-y-4 pt-2">
                      {section.charts.map((chartId) => (
                        <ChessAnalyticsChart key={chartId} id={chartId} />
                      ))}
                    </div>
                  )}
                  {section.images && section.images.length > 0 && (
                    <div className="space-y-8 pt-3">
                      {section.images.map((image) => (
                        <figure key={image.alt} className="space-y-3">
                          <MasonryGallery
                            images={[image.src]}
                            title={section.heading}
                            itemMeta={[
                              {
                                alt: image.alt,
                                title: image.caption,
                              },
                            ]}
                            captions="none"
                            className="h-auto xl:overflow-visible xl:px-0 xl:py-0"
                          />
                          {image.caption && (
                            <figcaption className="text-center text-sm leading-relaxed text-muted-foreground">
                              {image.caption}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {(prevPost || nextPost) && (
              <nav
                aria-label="Post navigation"
                className="flex flex-row justify-between items-start gap-4 pt-6 border-t border-border/40"
              >
                {prevPost ? (
                  <ProjectNavLink
                    href={`/blog/${prevPost.slug}`}
                    direction="prev"
                    label="Previous"
                    title={prevPost.title}
                    truncate={false}
                  />
                ) : (
                  <div className="flex-1" />
                )}

                {nextPost ? (
                  <ProjectNavLink
                    href={`/blog/${nextPost.slug}`}
                    direction="next"
                    label="Next"
                    title={nextPost.title}
                    truncate={false}
                  />
                ) : (
                  <div className="flex-1" />
                )}
              </nav>
            )}
          </div>
          <aside className="hidden xl:block">
            <BlogToc items={tocItems} />
          </aside>
        </div>
      </div>
    </article>
  );
}
