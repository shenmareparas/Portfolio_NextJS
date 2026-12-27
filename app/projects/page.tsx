import { Metadata } from "next";
import { ProjectsClient } from "@/components/projects/projects-client";
import { projects } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";
import { ProjectSummary } from "@/types/project";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description: `Explore ${projects.length} mobile, desktop, and web projects built with Flutter, Kotlin, Swift, Next.js, and more.`,
  path: "/projects",
});

export default function ProjectsPage() {
  const projectSummaries: ProjectSummary[] = projects.map(
    ({ slug, title, description, tags, image, accentColor }) => ({
      slug,
      title,
      description,
      tags,
      image,
      accentColor,
    }),
  );

  return <ProjectsClient projects={projectSummaries} />;
}
