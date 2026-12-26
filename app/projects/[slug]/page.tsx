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
import { siteConfig } from "@/data/config";
import { projects as projectsData } from "@/data/projects";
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

  const shareTitle =
    project.share?.title || `${project.title} | Paras Shenmare`;
  const shareDescription = project.share?.description || project.description;
  const rawImage = project.share?.image || project.image;
  const shareImage = rawImage.startsWith("http")
    ? rawImage
    : `${siteConfig.url}${rawImage}`;
  const projectUrl = `${siteConfig.url}/projects/${slug}`;

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      url: projectUrl,
      siteName: siteConfig.title,
      type: "article",
      images: [
        {
          url: shareImage,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      creator: siteConfig.metadata.twitter.creator,
      images: [shareImage],
    },
  };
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
    <div className="container mx-auto px-4 pt-8 pb-36 md:pb-12 xl:py-8 xl:min-h-[calc(100dvh-4rem)] xl:flex xl:flex-col">
      <div className="grid gap-8 xl:grid-cols-2 xl:flex-1">
        {/* Content Column */}
        <div className="flex flex-col gap-6 xl:gap-4 xl:justify-between xl:pr-8">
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

          <FadeIn className="space-y-5 xl:my-auto xl:py-4" delay={0.1}>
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

            <p className="text-base xl:text-[15.5px] 2xl:text-lg text-muted-foreground leading-relaxed">
              {project.fullDescription}
            </p>

            <div className="grid grid-cols-2 gap-4 py-3 border-y border-border/40">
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
          <div className="hidden xl:block pt-4">
            <ProjectNavigation
              prevProject={prevProject}
              nextProject={nextProject}
            />
          </div>
        </div>

        {/* Media Column */}
        <div className="w-full mx-auto xl:fixed xl:top-16 xl:right-0 xl:h-[calc(100dvh-4rem)] xl:w-1/2 xl:flex xl:items-center xl:justify-center pointer-events-none xl:pointer-events-auto">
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
