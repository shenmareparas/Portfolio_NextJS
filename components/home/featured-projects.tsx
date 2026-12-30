"use client";

import { ProjectIndexItem } from "@/types/project";
import { ProjectShowcaseCard } from "@/components/projects/project-showcase-card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { triggerMobileHaptic } from "@/lib/haptics";

export function FeaturedProjects({
  projects,
}: {
  projects: ProjectIndexItem[];
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 md:px-10 md:py-16">
      <div className="mb-8 flex items-center justify-between gap-3">
        <h2 className="text-2xl min-[380px]:text-3xl font-bold tracking-tighter sm:text-4xl">
          Selected work
        </h2>
        <Link
          className="group inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 text-sm font-medium no-underline"
          href="/projects"
          onClick={() => triggerMobileHaptic("medium")}
        >
          All projects{" "}
          <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3 md:gap-4 lg:gap-6">
        {projects.map((project, index) => (
          <ProjectShowcaseCard
            key={project.slug}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
