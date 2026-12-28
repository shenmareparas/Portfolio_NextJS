import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HapticSlot } from "@/components/ui/haptic-slot";
import type { BlogFeaturedLink } from "@/types/blog";
import type { Project } from "@/types/project";

interface BlogProjectCardProps {
  project?: Project;
  featuredLink?: BlogFeaturedLink;
}

export function BlogProjectCard({
  project,
  featuredLink,
}: BlogProjectCardProps) {
  const card = project
    ? {
        title: project.title,
        description: project.description,
        icon: project.logo,
        secondaryHref: `/projects/${project.slug}`,
        secondaryLabel: "Project",
        href: project.links.playStore,
        ctaLabel: "Google Play",
      }
    : featuredLink;

  if (!card) return null;

  return (
    <aside
      aria-label={`Featured project: ${card.title}`}
      className="flex flex-col gap-5 border-b border-border/60 pb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
    >
      <div className="flex items-center gap-4 min-w-0">
        {card.icon && (
          <Image
            src={card.icon}
            alt={`${card.title} icon`}
            width={52}
            height={52}
            className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-border/60 sm:h-[52px] sm:w-[52px]"
          />
        )}
        <div className="min-w-0 space-y-0.5">
          <p className="truncate text-[15px] font-semibold tracking-tight text-foreground sm:text-base">
            {card.title}
          </p>
          <p className="truncate text-sm text-muted-foreground">
            {card.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0 sm:gap-5">
        {card.secondaryHref && card.secondaryLabel && (
          <HapticSlot haptic="light">
            <Link
              href={card.secondaryHref}
              className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap"
            >
              {card.secondaryLabel}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </HapticSlot>
        )}

        {card.href && (
          <HapticSlot haptic="light">
            <a
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-85 whitespace-nowrap"
            >
              {card.ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </HapticSlot>
        )}
      </div>
    </aside>
  );
}
