import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HapticSlot } from "@/components/ui/haptic-slot";
import { ArrowRight, FileText } from "lucide-react";
import { Metadata } from "next";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/config";
import { buildPageMetadata } from "@/lib/metadata";

import { FeaturedProjects } from "@/components/home/featured-projects";
import { featuredProjects, projectIndex } from "@/data/projects";
import { TechStackLoop } from "@/components/home/tech-stack-loop";

import { Testimonials } from "@/components/home/testimonials";
import { testimonials } from "@/data/testimonials";

import { Expertise } from "@/components/home/expertise";
import { GitHubActivity } from "@/components/home/github-activity/github-activity";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: profile.fullName,
    description: siteConfig.description,
    path: "/",
    ogTitle: siteConfig.title,
    absoluteTitle: true,
  }),
  verification: {
    google: "BL8qYWOaDd-2ODnXJxJU1Zr0LjTdtjPBvde1lJnhje0",
  },
};

const reviewProjects: Record<string, string> = {
  "VIT Bhopal Mess": "vitb-mess",
  Chess: "chess",
  YoDoc: "yodoc",
};

const reviews = testimonials.flatMap((review) => {
  const app = projectIndex.find(
    ({ slug }) => slug === reviewProjects[review.project],
  );
  return app ? [{ ...review, slug: app.slug, logo: app.logo }] : [];
});

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center w-full max-w-full overflow-x-clip">
      <section className="mx-auto w-full max-w-6xl px-5 py-16 text-center md:py-24">
        <div>
          <p className="font-mono text-xs uppercase tracking-[.18em] text-muted-foreground">
            {profile.title}
          </p>
          <h1 className="mt-5 text-[clamp(3.5rem,9vw,7.5rem)] font-bold leading-none tracking-[-.07em] text-balance">
            {profile.fullName}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground md:text-xl">
            I build fast, accessible web, mobile, and desktop apps.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full px-3 min-[360px]:px-5"
            >
              <HapticSlot haptic="medium">
                <Link href="/projects">
                  View projects <ArrowRight />
                </Link>
              </HapticSlot>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-full px-3 min-[360px]:px-5"
            >
              <HapticSlot haptic="light">
                <a
                  href={profile.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText /> Resume
                </a>
              </HapticSlot>
            </Button>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <TechStackLoop />

      {/* Featured Projects */}
      <FeaturedProjects projects={featuredProjects} />

      {/* Expertise Section */}
      <Expertise />

      {/* GitHub Contribution Activity */}
      <GitHubActivity />

      {/* Testimonials Section */}
      <Testimonials testimonials={reviews} />
    </div>
  );
}
