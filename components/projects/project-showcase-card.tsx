"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useNavigation } from "@/components/providers/navigation-provider";
import { getProjectAccentColors, isSvgAsset } from "@/lib/project-filters";
import { triggerMobileHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import type { ProjectIndexItem } from "@/types/project";

const MAX_VISIBLE_TAGS = 4;

interface ProjectShowcaseCardProps {
  project: ProjectIndexItem;
  index: number;
  disabled?: boolean;
  priority?: boolean;
}

function getShouldAnimateCard(previousPath: string | null): boolean {
  if (previousPath === null) return false;
  return !(
    previousPath.startsWith("/projects/") && previousPath !== "/projects"
  );
}

export function ProjectShowcaseCard({
  project,
  index,
  disabled = false,
  priority = false,
}: ProjectShowcaseCardProps) {
  const { previousPath } = useNavigation();
  const shouldAnimate = getShouldAnimateCard(previousPath);
  const { light: accentLight, dark: accentDark } = getProjectAccentColors(
    project.accentColor,
  );
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS);
  const overflowCount = Math.max(0, project.tags.length - MAX_VISIBLE_TAGS);
  const logoIsSvg = isSvgAsset(project.logo);

  const cardStyle = {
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
    <m.article
      id={project.slug}
      initial={shouldAnimate ? { opacity: 0, y: 18 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: shouldAnimate ? Math.min(index * 0.05, 0.25) : 0,
        y: { duration: 0.2 },
      }}
      whileHover={
        !disabled
          ? {
              y: -4,
              transition: { duration: 0.2 },
            }
          : undefined
      }
      className={cn("h-full", !disabled && "group")}
    >
      <Card
        style={cardStyle}
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-xl border-border/50 bg-card shadow-sm transition-shadow duration-300",
          !disabled &&
            "hover:shadow-lg dark:hover:shadow-2xl group-focus-within:shadow-lg dark:group-focus-within:shadow-2xl",
        )}
      >
        {/* Dynamic accent border glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
        >
          <div className="absolute inset-0 rounded-xl border-2 border-[var(--project-accent)] opacity-45 dark:border-[var(--project-accent-dark)]" />
        </div>

        <Link
          href={`/projects/${project.slug}`}
          onClick={() => triggerMobileHaptic("light")}
          className="absolute inset-0 z-10 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--project-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:focus-visible:ring-[var(--project-accent-dark)]"
        >
          <span className="sr-only">View {project.title}</span>
        </Link>

        {/* Flexible cover visual */}
        <div className="relative min-h-[13rem] overflow-hidden bg-muted sm:min-h-[14rem]">
          <Image
            src={project.image}
            alt={`${project.title} — ${project.description}`}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={cn(
              "object-cover transition-transform duration-500",
              !disabled && "group-hover:scale-105 group-focus-within:scale-105",
            )}
          />

          {/* Subtle gradient scrim for logo badge contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
          />

          {/* Floating app logo tile */}
          <div className="pointer-events-none absolute bottom-3.5 left-3.5 sm:bottom-4 sm:left-4">
            <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-white/25 bg-background/90 shadow-md backdrop-blur-sm">
              <Image
                src={project.logo}
                alt=""
                aria-hidden="true"
                fill
                sizes="40px"
                className={logoIsSvg ? "object-contain p-1.5" : "object-cover"}
              />
            </div>
          </div>
        </div>

        {/* Supporting details */}
        <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-heading text-lg font-bold leading-snug tracking-tight text-foreground transition-colors duration-250 group-hover:text-[var(--project-accent)] group-focus-within:text-[var(--project-accent)] dark:group-hover:text-[var(--project-accent-dark)] dark:group-focus-within:text-[var(--project-accent-dark)]">
                {project.title}
              </h2>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 h-4 w-4 shrink-0 translate-y-1 text-muted-foreground opacity-0 transition-[transform,opacity,color] duration-250 group-hover:translate-y-0 group-hover:opacity-100 group-hover:text-[var(--project-accent)] group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:text-[var(--project-accent)] dark:group-hover:text-[var(--project-accent-dark)] dark:group-focus-within:text-[var(--project-accent-dark)]"
              />
            </div>

            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {visibleTags.map((tag) => (
              <Badge
                key={tag}
                variant="accented"
                shape="pill"
                style={badgeStyle}
              >
                {tag}
              </Badge>
            ))}
            {overflowCount > 0 && (
              <Badge
                variant="outline"
                shape="pill"
                className="tabular-nums text-muted-foreground"
              >
                +{overflowCount}
              </Badge>
            )}
          </div>
        </div>
      </Card>
    </m.article>
  );
}
