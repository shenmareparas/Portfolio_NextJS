"use client";

import { ProjectIndexItem } from "@/types/project";
import { ProjectShowcaseCard } from "@/components/projects/project-showcase-card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { triggerMobileHaptic } from "@/lib/haptics";

export function FeaturedProjects({
  projects,
}: {
  projects: ProjectIndexItem[];
}) {
  return (
    <section className="container mx-auto px-4 py-12 md:py-24 lg:py-32">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Featured Projects
        </h2>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Here&apos;s a curated selection showcasing my expertise
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectShowcaseCard
            key={project.slug}
            project={project}
            index={index}
          />
        ))}
      </div>
      <div className="flex justify-center mt-12">
        <Button asChild variant="outline" size="lg" className="gap-2">
          <Link href="/projects" onClick={() => triggerMobileHaptic("medium")}>
            View All Projects <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
