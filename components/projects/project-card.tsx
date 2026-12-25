"use client";

import Link from "next/link";
import Image from "next/image";
import { m } from "framer-motion";
import { useNavigation } from "@/components/providers/navigation-provider";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { triggerMobileHaptic } from "@/lib/haptics";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { ProjectSummary } from "@/types/project";

interface ProjectCardProps {
  project: ProjectSummary;
  index: number;
  isDimmed?: boolean;
  isFocused?: boolean;
  onHover?: () => void;
  onMouseLeave?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  disabled?: boolean;
  priority?: boolean;
}

function getShouldAnimateCard(previousPath: string | null): boolean {
  if (previousPath === null) return false;
  return !(
    previousPath.startsWith("/projects/") && previousPath !== "/projects"
  );
}

function getAccentColors(accentColor: ProjectSummary["accentColor"]): {
  light?: string;
  dark?: string;
} {
  if (!accentColor) return {};
  if (typeof accentColor === "object") {
    return { light: accentColor.light, dark: accentColor.dark };
  }
  return { light: accentColor, dark: accentColor };
}

export function ProjectCard({
  project,
  index,
  isDimmed,
  isFocused,
  onHover,
  onMouseLeave,
  onFocus,
  onBlur,
  disabled,
  priority,
}: ProjectCardProps) {
  const { previousPath } = useNavigation();
  const shouldAnimate = getShouldAnimateCard(previousPath);
  const { light: accentLight, dark: accentDark } = getAccentColors(
    project.accentColor,
  );
  const badgeStyle = project.accentColor
    ? ({
        "--accent-light": accentLight,
        "--accent-dark": accentDark,
        "--accent-light-bg": `${accentLight}15`,
        "--accent-dark-bg": `${accentDark}20`,
      } as React.CSSProperties)
    : undefined;

  return (
    <m.div
      initial={shouldAnimate ? { opacity: 0, y: 20 } : false}
      animate={{
        opacity: isDimmed ? 0.7 : 1,
        y: isFocused ? -8 : 0,
        scale: isFocused ? 1.02 : 1,
      }}
      onMouseEnter={onHover}
      onMouseLeave={onMouseLeave ?? onBlur}
      transition={{
        duration: 0.4,
        delay: shouldAnimate ? index * 0.1 : 0,
        opacity: { duration: 0.2 },
        scale: { duration: 0.2 },
        y: { duration: 0.2 },
      }}
      whileHover={
        !disabled
          ? {
              y: -8,
              scale: 1.02,
              transition: { duration: 0.2 },
            }
          : undefined
      }
      className={`h-full ${!disabled ? "group" : ""}`}
      id={project.slug}
    >
      <Card
        className={`relative flex h-full flex-col overflow-hidden border-border/40 transition-shadow duration-300 ${
          !disabled
            ? "hover:shadow-lg dark:hover:shadow-2xl group-focus-within:shadow-lg dark:group-focus-within:shadow-2xl"
            : ""
        }`}
        style={
          {
            "--project-accent": accentLight,
            "--project-accent-dark": accentDark,
          } as React.CSSProperties
        }
      >
        {/* Dynamic Border Glow */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none z-20">
          <div className="absolute inset-0 border-2 border-[var(--project-accent)] dark:border-[var(--project-accent-dark)] rounded-xl opacity-50" />
          <div className="absolute inset-0 bg-[var(--project-accent)] dark:bg-[var(--project-accent-dark)] opacity-[0.03]" />
        </div>

        <Link
          href={`/projects/${project.slug}`}
          onClick={() => triggerMobileHaptic("light")}
          onFocus={onFocus}
          onBlur={onBlur}
          className="absolute inset-0 z-10 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--project-accent)] dark:focus-visible:ring-[var(--project-accent-dark)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="sr-only">View {project.title}</span>
        </Link>

        <div className="relative aspect-video w-full overflow-hidden bg-muted">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus-within:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Image Overlay which lightens on hover */}
          <div className="absolute inset-0 bg-black/10 transition-colors duration-300" />
        </div>

        <CardHeader>
          <CardTitle className="flex items-center justify-between gap-2">
            <span className="truncate text-lg group-hover:text-[var(--project-accent)] group-focus-within:text-[var(--project-accent)] dark:group-hover:text-[var(--project-accent-dark)] dark:group-focus-within:text-[var(--project-accent-dark)] transition-colors duration-300">
              {project.title}
            </span>
            <ArrowUpRight className="h-5 w-5 translate-y-2 opacity-0 transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 text-[var(--project-accent)] dark:text-[var(--project-accent-dark)]" />
          </CardTitle>
          <CardDescription className="line-clamp-2 text-muted-foreground">
            {project.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1 flex items-end pb-6">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="accented"
                shape="pill"
                className="transition-colors duration-300"
                style={badgeStyle}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </m.div>
  );
}
