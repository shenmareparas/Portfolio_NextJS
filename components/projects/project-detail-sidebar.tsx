import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { BackButton } from "@/components/ui/back-button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";
import {
  ProjectLinks,
  ProjectNavigation,
} from "@/components/projects/project-detail-parts";
import { getProjectAccentColors, isSvgAsset } from "@/lib/project-filters";
import type { Project } from "@/types/project";

interface ProjectDetailSidebarProps {
  project: Project;
  prevProject?: Project;
  nextProject?: Project;
}

export function ProjectDetailSidebar({
  project,
  prevProject,
  nextProject,
}: ProjectDetailSidebarProps) {
  const { light: accentLight, dark: accentDark } = getProjectAccentColors(
    project.accentColor,
  );
  const logoIsSvg = isSvgAsset(project.logo);

  const badgeStyle = project.accentColor
    ? ({
        "--accent-light": accentLight,
        "--accent-dark": accentDark,
        "--accent-light-bg": `${accentLight}14`,
        "--accent-dark-bg": `${accentDark}1f`,
      } as React.CSSProperties)
    : undefined;

  return (
    <div className="flex flex-col gap-6 xl:sticky xl:top-24 xl:h-[calc(100dvh-7.5rem)] xl:justify-between xl:gap-4 xl:self-start xl:pr-10">
      {/* Back link */}
      <FadeIn>
        <BackButton
          href="/projects"
          className="group inline-flex w-fit items-center gap-2 rounded-md py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <span className="underline-offset-4 group-hover:underline">
            Back to Projects
          </span>
        </BackButton>
      </FadeIn>

      {/* Main content block fitted without internal scroll */}
      <FadeIn
        className="space-y-6 md:flex md:flex-col md:items-center md:text-center xl:my-auto xl:items-start xl:space-y-5 xl:text-left 2xl:space-y-6"
        delay={0.08}
      >
        <div className="flex items-center gap-4 sm:gap-5 md:flex-col md:gap-4 xl:flex-row xl:gap-5">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border/60 bg-background shadow-sm sm:h-16 sm:w-16">
            <Image
              src={project.logo}
              alt={`${project.title} logo`}
              fill
              sizes="64px"
              className={logoIsSvg ? "object-contain p-2.5" : "object-cover"}
            />
          </div>
          <h1 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl xl:text-[2.5rem] 2xl:text-[2.75rem]">
            {project.title}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2 md:justify-center xl:justify-start">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="accented" shape="pill" style={badgeStyle}>
              {tag}
            </Badge>
          ))}
        </div>

        <p className="max-w-[54ch] text-base leading-relaxed text-muted-foreground md:max-w-[62ch] xl:max-w-[54ch] xl:text-[1.05rem] 2xl:text-[1.125rem]">
          {project.fullDescription}
        </p>

        <div className="pt-1 md:flex md:justify-center xl:justify-start">
          <ProjectLinks links={project.links} />
        </div>
      </FadeIn>

      {/* Compact desktop prev/next rail */}
      <div className="hidden xl:block">
        <ProjectNavigation
          prevProject={prevProject}
          nextProject={nextProject}
          compact
        />
      </div>
    </div>
  );
}
