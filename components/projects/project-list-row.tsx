"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getProjectAccentColors, isSvgAsset } from "@/lib/project-filters";
import { triggerMobileHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import type { ProjectIndexItem } from "@/types/project";

export const PROJECT_LIST_COLUMNS =
  "grid-cols-[40px_minmax(0,1fr)_auto] md:grid-cols-[44px_minmax(0,1.6fr)_minmax(0,1fr)_auto]";

interface ProjectListRowProps {
  project: ProjectIndexItem;
}

export function ProjectListRow({ project }: ProjectListRowProps) {
  const { light: accentLight, dark: accentDark } = getProjectAccentColors(
    project.accentColor,
  );
  const logoIsSvg = isSvgAsset(project.logo);
  const visibleTags = project.tags.slice(0, 3);
  const overflowCount = Math.max(0, project.tags.length - 3);

  const rowStyle = {
    "--project-accent": accentLight,
    "--project-accent-dark": accentDark,
  } as React.CSSProperties;

  const badgeStyle = project.accentColor
    ? ({
        "--accent-light": accentLight,
        "--accent-dark": accentDark,
        "--accent-light-bg": `${accentLight}14`,
        "--accent-dark-bg": `${accentDark}1f`,
      } as React.CSSProperties)
    : undefined;

  return (
    <article id={project.slug} style={rowStyle} className="group relative">
      {/* Flush left accent bar on hover/focus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[3px] bg-[var(--project-accent)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-[var(--project-accent-dark)]"
      />

      <Link
        href={`/projects/${project.slug}`}
        onClick={() => triggerMobileHaptic("light")}
        className={cn(
          "grid items-center gap-3.5 px-2 py-4 transition-colors duration-200 hover:bg-foreground/[0.03] focus-visible:bg-foreground/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--project-accent)] dark:hover:bg-foreground/[0.04] dark:focus-visible:bg-foreground/[0.04] dark:focus-visible:ring-[var(--project-accent-dark)] sm:gap-5 sm:px-3",
          PROJECT_LIST_COLUMNS,
        )}
      >
        {/* Logo tile */}
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-border/60 bg-background md:h-11 md:w-11">
          <Image
            src={project.logo}
            alt=""
            aria-hidden="true"
            fill
            sizes="44px"
            className={logoIsSvg ? "object-contain p-1.5" : "object-cover"}
          />
        </div>

        {/* Title & summary */}
        <div className="min-w-0 space-y-0.5">
          <h2 className="truncate font-heading text-[0.95rem] font-semibold leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-[var(--project-accent)] group-focus-within:text-[var(--project-accent)] dark:group-hover:text-[var(--project-accent-dark)] dark:group-focus-within:text-[var(--project-accent-dark)]">
            {project.title}
          </h2>
          <p className="truncate text-sm leading-snug text-muted-foreground">
            {project.description}
          </p>
        </div>

        {/* Stack pills (single-line, uniform row height) */}
        <div className="hidden min-w-0 flex-nowrap items-center gap-1.5 overflow-hidden md:flex">
          {visibleTags.map((tag) => (
            <Badge
              key={tag}
              variant="accented"
              shape="pill"
              className="shrink-0 whitespace-nowrap"
              style={badgeStyle}
            >
              {tag}
            </Badge>
          ))}
          {overflowCount > 0 && (
            <Badge
              variant="outline"
              shape="pill"
              className="shrink-0 whitespace-nowrap tabular-nums text-muted-foreground"
            >
              +{overflowCount}
            </Badge>
          )}
        </div>

        {/* Arrow */}
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--project-accent)] group-focus-within:-translate-y-0.5 group-focus-within:translate-x-0.5 group-focus-within:text-[var(--project-accent)] dark:group-hover:text-[var(--project-accent-dark)] dark:group-focus-within:text-[var(--project-accent-dark)]"
        />
      </Link>
    </article>
  );
}
