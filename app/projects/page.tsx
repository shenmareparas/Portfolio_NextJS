import { Metadata } from "next";
import { ProjectsClient } from "@/components/projects/projects-client";
import { projectIndex } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description: `Explore ${projectIndex.length} mobile, desktop, and web projects built with Flutter, Kotlin, Swift, Next.js, and more.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectsClient projects={projectIndex} />;
}
