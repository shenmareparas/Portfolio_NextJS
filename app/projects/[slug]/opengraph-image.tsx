import {
  createOgResponse,
  OG_CONTENT_TYPE,
  OG_SIZE,
} from "@/components/og/og-card";
import { ProjectOgCard } from "@/components/og/og-layouts";
import { projects } from "@/data/projects";

export const alt = "Project by Paras Shenmare";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug) ?? projects[0];
  return createOgResponse(await ProjectOgCard({ project }));
}
