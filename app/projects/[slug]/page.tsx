import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/motion/fade-in";
import { ProjectNavigation } from "@/components/projects/project-detail-parts";
import { ProjectDetailSidebar } from "@/components/projects/project-detail-sidebar";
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

    return (
      <MasonryGallery
        images={images}
        title={project.title}
        itemMeta={project.galleryMeta}
        captions="below"
      />
    );
  }

  return (
    <CoverflowCarousel
      className="h-full xl:py-0 w-[calc(100%+2rem)] -mx-4 xl:w-full xl:mx-0"
      images={project.gallery || []}
      itemMeta={project.galleryMeta}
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

  return (
    <div className="container mx-auto px-4 pt-8 pb-36 md:pb-12 xl:pt-0 xl:pb-0 xl:min-h-[calc(100dvh-6rem)] xl:flex xl:flex-col">
      <div className="grid gap-8 xl:grid-cols-2 xl:flex-1">
        <ProjectDetailSidebar
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />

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
