"use client";

import { useState, useEffect, useRef } from "react";
import { ProjectSummary } from "@/types/project";
import { ProjectCard } from "@/components/projects/project-card";
import { useNavigation } from "@/components/providers/navigation-provider";
import { useCardGridNav } from "@/hooks/use-card-grid-nav";

export function ProjectsClient({ projects }: { projects: ProjectSummary[] }) {
  const { previousPath } = useNavigation();
  const hasMountedRef = useRef(false);
  const [isRestoring, setIsRestoring] = useState(
    () =>
      previousPath?.startsWith("/projects/") && previousPath !== "/projects",
  );

  const {
    hasHover,
    activeIndex,
    focusedIndex,
    isKeyboardNav,
    handleHover,
    handleMouseLeave,
    handleFocus,
    handleBlur,
  } = useCardGridNav();

  useEffect(() => {
    let restoreTimer: NodeJS.Timeout | null = null;
    let resetTimer: NodeJS.Timeout | null = null;
    let focusTimer: NodeJS.Timeout | null = null;

    // Handle scrolling back to the previous project
    if (isRestoring) {
      const slug = previousPath?.split(/[?#]/)[0].split("/").pop();
      if (slug) {
        // Use 0ms to run immediately after mount/paint but allow DOM to be ready
        restoreTimer = setTimeout(() => {
          const element = document.getElementById(slug);
          if (element) {
            element.scrollIntoView({
              behavior: "instant",
              block: "center",
            });
            // Only focus the card if user is actively navigating via keyboard
            if (isKeyboardNav) {
              const link = element.querySelector("a");
              if (link) {
                link.focus({ preventScroll: true });
              }
            }
          }
          setIsRestoring(false);
        }, 0);
      } else {
        resetTimer = setTimeout(() => setIsRestoring(false), 0);
      }
    } else if (!hasMountedRef.current && isKeyboardNav) {
      // If arriving via keyboard navigation on initial mount, prime focus on main-content
      // so the very next Tab traverses directly through the project cards
      focusTimer = setTimeout(() => {
        const hasOpenDialog =
          document.querySelector('[role="dialog"]') !== null ||
          document.querySelector('[aria-modal="true"]') !== null;
        if (hasOpenDialog) return;

        const main = document.getElementById("main-content");
        if (main && !main.contains(document.activeElement)) {
          main.focus({ preventScroll: true });
        }
      }, 50);
    }

    hasMountedRef.current = true;

    return () => {
      if (restoreTimer) clearTimeout(restoreTimer);
      if (resetTimer) clearTimeout(resetTimer);
      if (focusTimer) clearTimeout(focusTimer);
    };
  }, [previousPath, isRestoring, isKeyboardNav]);

  return (
    <div
      className={`container mx-auto py-12 px-4 space-y-8 pb-24 md:pb-12 transition-opacity duration-300 ${
        isRestoring ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight">Projects</h1>
        <p className="text-xl text-muted-foreground">
          Here are some of the projects I&apos;ve worked on.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            isDimmed={activeIndex !== null && activeIndex !== index}
            isFocused={focusedIndex === index}
            onHover={() => handleHover(index)}
            onMouseLeave={handleMouseLeave}
            onFocus={() => handleFocus(index)}
            onBlur={() => handleBlur(index)}
            disabled={!hasHover || isKeyboardNav}
            priority={index < 2}
          />
        ))}
      </div>
    </div>
  );
}
