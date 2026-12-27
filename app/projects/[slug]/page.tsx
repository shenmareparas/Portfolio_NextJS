import Image from "next/image";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/ui/back-button";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";
import {
  ProjectLinks,
  ProjectNavigation,
} from "@/components/projects/project-detail-parts";
import { projects as projectsData } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";
import { Project } from "@/types/project";

const CoverflowCarousel = dynamic(() =>
  import("@/components/ui/coverflow-carousel").then((m) => m.CoverflowCarousel),
);
const MasonryGallery = dynamic(() =>
  import("@/components/ui/masonry-gallery").then((m) => m.MasonryGallery),
);

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return buildPageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${slug}`,
    ogTitle: project.share?.title || `${project.title} | Paras Shenmare`,
    ogDescription: project.share?.description || project.description,
    type: "article",
    tags: project.tags,
  });
}

function ProjectMedia({ project }: { project: Project }) {
  if (project.galleryLayout === "vertical") {
    const images =
      project.gallery && project.gallery.length > 0
        ? project.gallery
        : project.image
          ? [project.image]
          : [];

    return <MasonryGallery images={images} title={project.title} />;
  }

  return (
    <CoverflowCarousel
      className="h-full xl:py-0 w-[calc(100%+2rem)] -mx-4 xl:w-full xl:mx-0"
      images={project.gallery || []}
    />
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const prevProject = projectsData[currentIndex - 1];
  const nextProject = projectsData[currentIndex + 1];

  const accentLight =
    typeof project.accentColor === "object"
      ? project.accentColor.light
      : project.accentColor;
  const accentDark =
    typeof project.accentColor === "object"
      ? project.accentColor.dark
      : project.accentColor;

  return (
    <div className="container mx-auto px-4 pt-8 pb-36 md:pb-12 xl:pt-0 xl:pb-0 xl:min-h-[calc(100dvh-6rem)] xl:flex xl:flex-col">
      <div className="grid gap-8 xl:grid-cols-2 xl:flex-1">
        {/* Content Column */}
        <div className="flex flex-col gap-6 xl:gap-3 xl:justify-between xl:pr-8 xl:sticky xl:top-24 xl:self-start xl:h-[calc(100dvh-7.5rem)]">
          {/* Back Button */}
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

          <FadeIn
            className="space-y-5 xl:my-auto xl:py-2 xl:space-y-3.5"
            delay={0.1}
          >
            <div className="flex items-center gap-4">
              <Image
                src={project.logo}
                alt={`${project.title} logo`}
                width={64}
                height={64}
                loading="lazy"
                className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-xl object-contain"
              />
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                {project.title}
              </h1>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="accented"
                  shape="pill"
                  style={
                    project.accentColor
                      ? ({
                          "--accent-light": accentLight,
                          "--accent-dark": accentDark,
                          "--accent-light-bg": `${accentLight}15`,
                          "--accent-dark-bg": `${accentDark}15`,
                        } as React.CSSProperties)
                      : undefined
                  }
                >
                  {tag}
                </Badge>
              ))}
            </div>

            <p className="text-base xl:text-[15px] 2xl:text-lg text-muted-foreground leading-relaxed xl:leading-normal">
              {project.fullDescription}
            </p>

            <div className="grid grid-cols-2 gap-4 py-3 xl:py-2.5 border-y border-border/40">
              <div>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">
                  Role
                </h3>
                <p className="mt-1 text-sm sm:text-base font-medium">
                  {project.role}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">
                  Timeline
                </h3>
                <p className="mt-1 text-sm sm:text-base font-medium">
                  {project.timeline}
                </p>
              </div>
            </div>

            <ProjectLinks links={project.links} />
          </FadeIn>

          {/* Desktop Project Navigation anchored to bottom of left column */}
          <div className="hidden xl:block pt-4 xl:pt-2">
            <ProjectNavigation
              prevProject={prevProject}
              nextProject={nextProject}
            />
          </div>
        </div>

        {/* Media Column */}
        <div className="w-full mx-auto xl:min-h-[calc(100dvh-8rem)] xl:flex xl:items-center xl:justify-center">
          <FadeIn className="pointer-events-auto w-full h-full" delay={0.1}>
            <ProjectMedia project={project} />
          </FadeIn>
        </div>
      </div>

      {/* Mobile/Tablet Project Navigation below media */}
      <div className="relative z-10 mt-10 xl:hidden">
        <ProjectNavigation
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </div>
    </div>
  );
}
