import Link from "next/link";
import { ArrowLeft, ArrowRight, Github, Smartphone, Globe } from "lucide-react";
import { siGoogleplay } from "simple-icons/icons";
import { SimpleIconComponent } from "@/components/ui/simple-icon";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { Project } from "@/types/project";

export function ProjectLinks({ links }: { links?: Project["links"] }) {
  if (!links) return null;

  return (
    <div className="flex flex-wrap gap-4 underline-offset-4">
      {links.githubAdmin && (
        <Button asChild variant="outline" className="gap-2">
          <a href={links.githubAdmin} target="_blank" rel="noopener noreferrer">
            <Github className="h-4 w-4" /> GitHub (Admin)
          </a>
        </Button>
      )}
      {links.github && (
        <Button asChild variant="outline" className="gap-2">
          <a href={links.github} target="_blank" rel="noopener noreferrer">
            <Github className="h-4 w-4" />{" "}
            {links.githubAdmin ? "GitHub (User)" : "GitHub"}
          </a>
        </Button>
      )}
      {links.playStore && (
        <Button asChild className="gap-2">
          <a href={links.playStore} target="_blank" rel="noopener noreferrer">
            <SimpleIconComponent icon={siGoogleplay} className="h-4 w-4" /> Play
            Store
          </a>
        </Button>
      )}
      {links.appStore && (
        <Button asChild className="gap-2">
          <a href={links.appStore} target="_blank" rel="noopener noreferrer">
            <Smartphone className="h-4 w-4" /> App Store
          </a>
        </Button>
      )}
      {links.demo && (
        <Button asChild className="gap-2">
          <a href={links.demo} target="_blank" rel="noopener noreferrer">
            <Globe className="h-4 w-4" /> Live Demo
          </a>
        </Button>
      )}
    </div>
  );
}

export function ProjectNavigation({
  prevProject,
  nextProject,
}: {
  prevProject?: Project;
  nextProject?: Project;
}) {
  return (
    <div className="xl:w-1/2">
      <FadeIn delay={0.2}>
        <div className="flex flex-row justify-between items-start gap-4 pt-12 border-t border-border/40">
          {prevProject ? (
            <Button
              asChild
              variant="ghost"
              className="group h-auto p-0 hover:bg-transparent flex-1 justify-start max-w-[45%]"
            >
              <Link
                href={`/projects/${prevProject.slug}`}
                className="flex flex-col items-start gap-2"
              >
                <span className="text-[10px] sm:text-xs text-muted-foreground flex items-center gap-2 uppercase tracking-wider font-semibold whitespace-nowrap">
                  <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
                  Previous
                </span>
                <span className="text-base sm:text-xl font-bold group-hover:text-primary transition-colors line-clamp-1">
                  {prevProject.title}
                </span>
              </Link>
            </Button>
          ) : (
            <div className="flex-1" />
          )}

          <Button
            asChild
            variant="ghost"
            className="group h-auto p-0 hover:bg-transparent flex-1 justify-end max-w-[45%]"
          >
            <Link
              href={nextProject ? `/projects/${nextProject.slug}` : "/contact"}
              className="flex flex-col items-end gap-2"
            >
              <span className="text-[10px] sm:text-xs text-muted-foreground flex items-center gap-2 uppercase tracking-wider font-semibold whitespace-nowrap">
                Next
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="text-base sm:text-xl font-bold group-hover:text-primary transition-colors text-right line-clamp-1">
                {nextProject ? nextProject.title : "Get in touch"}
              </span>
            </Link>
          </Button>
        </div>
      </FadeIn>
    </div>
  );
}
