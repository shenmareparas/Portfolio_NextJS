import { Metadata } from "next";
import { ProjectsClient } from "@/components/projects/projects-client";
import { projects } from "@/data/projects";
import { ProjectSummary } from "@/types/project";

export const metadata: Metadata = {
  title: "Projects",
  description: "Here are some of the projects I've worked on.",
  alternates: {
    canonical: "/projects",
  },
};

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
