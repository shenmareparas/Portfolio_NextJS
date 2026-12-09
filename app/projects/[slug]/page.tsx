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
const VerticalGallery = dynamic(() =>
  import("@/components/ui/vertical-gallery").then((m) => m.VerticalGallery),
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

    return <VerticalGallery images={images} title={project.title} />;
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
    <div className="container mx-auto py-12 px-4 space-y-12 pb-24 md:pb-12">
      {/* Back Button */}
      <FadeIn>
        <BackButton
          href="/projects"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
        </BackButton>
      </FadeIn>

      <div className="grid gap-8 xl:grid-cols-2">
        {/* Content Column */}
        <FadeIn className="space-y-6" delay={0.1}>
          <Image
            src={project.logo}
            alt={`${project.title} logo`}
            width={80}
            height={80}
            loading="lazy"
            className="mb-4 rounded-2xl w-20 h-20 object-contain"
          />
          <h1 className="text-4xl font-bold tracking-tight">{project.title}</h1>
          <div className="flex flex-wrap gap-2">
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
          <p className="text-xl text-muted-foreground leading-relaxed">
            {project.fullDescription}
          </p>

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-border/40">
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                Role
              </h3>
              <p className="mt-1 font-medium">{project.role}</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                Timeline
              </h3>
              <p className="mt-1 font-medium">{project.timeline}</p>
            </div>
          </div>

          <ProjectLinks links={project.links} />
        </FadeIn>

        {/* Media Column */}
        <div className="w-full mx-auto xl:fixed xl:top-16 xl:right-0 xl:h-[calc(100vh-8rem)] xl:w-1/2 xl:flex xl:items-center xl:justify-center pointer-events-none xl:pointer-events-auto">
          <FadeIn className="pointer-events-auto w-full h-full" delay={0.1}>
            <ProjectMedia project={project} />
          </FadeIn>
        </div>
      </div>

      {/* Project Navigation */}
      <ProjectNavigation prevProject={prevProject} nextProject={nextProject} />
    </div>
  );
}
