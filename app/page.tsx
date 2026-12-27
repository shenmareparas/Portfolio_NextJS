import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HapticSlot } from "@/components/ui/haptic-slot";
import { ArrowRight, FileText } from "lucide-react";
import { ScrollHint } from "@/components/ui/scroll-hint";
import { Metadata } from "next";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/config";
import { buildPageMetadata } from "@/lib/metadata";

import { FeaturedProjects } from "@/components/home/featured-projects";
import { projects } from "@/data/projects";
import { TechStackLoop } from "@/components/home/tech-stack-loop";

import { Testimonials } from "@/components/home/testimonials";
import { testimonials } from "@/data/testimonials";

import { Expertise } from "@/components/home/expertise";
import { GitHubActivity } from "@/components/home/github-activity/github-activity";
import { ProjectIndexItem } from "@/types/project";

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

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const featuredProjects: ProjectIndexItem[] = (
    featured.length > 0 ? featured : projects.slice(0, 3)
  ).map(
    ({ slug, title, description, tags, links, image, logo, accentColor }) => ({
      slug,
      title,
      description,
      tags,
      links,
      image,
      logo,
      accentColor,
    }),
  );

  return (
    <div className="flex flex-1 flex-col items-center w-full max-w-full overflow-x-clip">
      <section className="space-y-6 pb-20 pt-6 md:pb-12 md:pt-10 lg:py-24 [@media(max-height:750px)]:py-8 min-h-[calc(100svh-5rem)] sm:min-h-[calc(100svh-5.5rem)] lg:min-h-[calc(100svh-6rem)] flex flex-col justify-center relative w-full">
        <div className="container mx-auto px-4 flex max-w-[64rem] flex-col items-center gap-6 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Hi, I&apos;m <span className="text-primary">{profile.name}</span>
          </h1>
          <h2 className="font-heading text-2xl sm:text-2xl md:text-3xl text-primary">
            Software Developer
          </h2>
          <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            {profile.description}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto gap-2">
              <HapticSlot haptic="medium">
                <Link href="/projects">
                  View Projects <ArrowRight className="h-4 w-4" />
                </Link>
              </HapticSlot>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto gap-2"
            >
              <HapticSlot haptic="light">
                <a
                  href={profile.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View My CV <FileText className="h-4 w-4" />
                </a>
              </HapticSlot>
            </Button>
          </div>
        </div>

        {/* Scroll Hint */}
        <div className="absolute inset-x-0 bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] md:bottom-6 flex justify-center [@media(max-height:500px)]:hidden md:[@media(max-height:750px)]:hidden">
          <ScrollHint
            label="Scroll"
            targetId="tech-stack"
            ariaLabel="Scroll to content"
          />
        </div>
      </section>

      {/* Technologies / Tools Logo Loop */}
      <TechStackLoop />

      {/* Featured Projects */}
      <FeaturedProjects projects={featuredProjects} />

      {/* Expertise Section */}
      <Expertise />

      {/* GitHub Contribution Activity */}
      <GitHubActivity />

      {/* Testimonials Section */}
      <Testimonials testimonials={testimonials} />
    </div>
  );
}
