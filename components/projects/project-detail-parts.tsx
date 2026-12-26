import { Github, Smartphone, Globe } from "lucide-react";
import { siGoogleplay } from "simple-icons/icons";
import { SimpleIconComponent } from "@/components/ui/simple-icon";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { HapticSlot } from "@/components/ui/haptic-slot";
import { ProjectNavLink } from "@/components/projects/project-nav-link";
import { Project } from "@/types/project";

export function ProjectLinks({ links }: { links?: Project["links"] }) {
  if (!links) return null;

  return (
    <div className="flex flex-wrap gap-4 underline-offset-4">
      {links.githubAdmin && (
        <Button asChild variant="outline" className="gap-2">
          <HapticSlot haptic="light">
            <a
              href={links.githubAdmin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" /> GitHub (Admin)
            </a>
          </HapticSlot>
        </Button>
      )}
      {links.github && (
        <Button asChild variant="outline" className="gap-2">
          <HapticSlot haptic="light">
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" />{" "}
              {links.githubAdmin ? "GitHub (User)" : "GitHub"}
            </a>
          </HapticSlot>
        </Button>
      )}
      {links.playStore && (
        <Button asChild className="gap-2">
          <HapticSlot haptic="medium">
            <a href={links.playStore} target="_blank" rel="noopener noreferrer">
              <SimpleIconComponent icon={siGoogleplay} className="h-4 w-4" />{" "}
              Play Store
            </a>
          </HapticSlot>
        </Button>
      )}
      {links.appStore && (
        <Button asChild className="gap-2">
          <HapticSlot haptic="medium">
            <a href={links.appStore} target="_blank" rel="noopener noreferrer">
              <Smartphone className="h-4 w-4" /> App Store
            </a>
          </HapticSlot>
        </Button>
      )}
      {links.demo && (
        <Button asChild className="gap-2">
          <HapticSlot haptic="medium">
            <a href={links.demo} target="_blank" rel="noopener noreferrer">
              <Globe className="h-4 w-4" /> Live Demo
            </a>
          </HapticSlot>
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
    <div className="w-full">
      <FadeIn delay={0.2}>
        <nav
          aria-label="Project navigation"
          className="flex flex-row justify-between items-start gap-4 pt-6 border-t border-border/40"
        >
          {prevProject ? (
            <ProjectNavLink
              href={`/projects/${prevProject.slug}`}
              direction="prev"
              label="Previous"
              title={prevProject.title}
            />
          ) : (
            <div className="flex-1" />
          )}

          <ProjectNavLink
            href={nextProject ? `/projects/${nextProject.slug}` : "/contact"}
            direction="next"
            label="Next"
            title={nextProject ? nextProject.title : "Get in touch"}
          />
        </nav>
      </FadeIn>
    </div>
  );
}
