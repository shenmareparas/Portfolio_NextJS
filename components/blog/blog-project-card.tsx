import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HapticSlot } from "@/components/ui/haptic-slot";
import type { Project } from "@/types/project";

interface BlogProjectCardProps {
  project: Project;
}

export function BlogProjectCard({ project }: BlogProjectCardProps) {
  const playStoreUrl = project.links.playStore;

  return (
    <aside
      aria-label={`Featured app: ${project.title}`}
      className="flex flex-col gap-5 border-b border-border/60 pb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
    >
      <div className="flex items-center gap-4 min-w-0">
        {project.logo && (
          <Image
            src={project.logo}
            alt={`${project.title} icon`}
            width={52}
            height={52}
            className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-border/60 sm:h-[52px] sm:w-[52px]"
          />
        )}
        <div className="min-w-0 space-y-0.5">
          <p className="truncate text-[15px] font-semibold tracking-tight text-foreground sm:text-base">
            {project.title}
          </p>
          <p className="truncate text-sm text-muted-foreground">
            {project.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0 sm:gap-5">
        <HapticSlot haptic="light">
          <Link
            href={`/projects/${project.slug}`}
            className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap"
          >
            Project
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </HapticSlot>

        {playStoreUrl && (
          <HapticSlot haptic="light">
            <a
              href={playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-85 whitespace-nowrap"
            >
              Google Play
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </HapticSlot>
        )}
      </div>
    </aside>
  );
}
