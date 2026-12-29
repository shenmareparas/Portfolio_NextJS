"use client";

import { useEffect, useMemo } from "react";
import { useProjectFilters } from "@/components/providers/index-filters";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  PROJECT_LIST_COLUMNS,
  ProjectListRow,
} from "@/components/projects/project-list-row";
import { ProjectShowcaseCard } from "@/components/projects/project-showcase-card";
import { ProjectsToolbar } from "@/components/projects/projects-toolbar";
import { getGlobalKeyboardNav } from "@/lib/keyboard-navigation";
import {
  filterAndSortProjects,
  getCategoryCounts,
} from "@/lib/project-filters";
import { triggerMobileHaptic } from "@/lib/haptics";
import { COPY_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ProjectIndexItem } from "@/types/project";

export function ProjectsClient({ projects }: { projects: ProjectIndexItem[] }) {
  const reduce = Boolean(useReducedMotion());
  const {
    category: selectedCategory,
    setCategory: setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    resetFilters,
  } = useProjectFilters();

  const categoryCounts = useMemo(() => getCategoryCounts(projects), [projects]);

  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(projects, {
        category: selectedCategory,
        query: searchQuery,
        sortBy,
      }),
    [projects, selectedCategory, searchQuery, sortBy],
  );

  const hasActiveFilter =
    selectedCategory !== "All" ||
    searchQuery.trim().length > 0 ||
    sortBy !== "default";

  useEffect(() => {
    if (!getGlobalKeyboardNav()) return;

    const focusTimer = setTimeout(() => {
      if (document.querySelector('[role="dialog"], [aria-modal="true"]')) return;

      const main = document.getElementById("main-content");
      if (main && !main.contains(document.activeElement)) {
        main.focus({ preventScroll: true });
      }
    }, 50);

    return () => clearTimeout(focusTimer);
  }, []);

  function handleResetFilters() {
    triggerMobileHaptic("selection");
    resetFilters();
  }

  return (
    <div className="container mx-auto max-w-7xl space-y-10 px-4 py-12 md:py-16">
      <header className="space-y-6 border-b border-border/60 pb-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
              Projects
            </h1>
            <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
              Mobile apps, desktop tools, and web products built with Flutter,
              Swift, Kotlin, and Next.js.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <p className="text-sm text-muted-foreground">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "project" : "projects"}
              {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-md text-xs font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <ProjectsToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          categoryCounts={categoryCounts}
        />
      </header>

      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border/70 px-6 py-16 text-center">
          <p className="text-sm text-muted-foreground">
            No projects match your current filters.
          </p>
          <Button variant="outline" size="sm" onClick={handleResetFilters}>
            Reset filters
          </Button>
        </div>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          {viewMode === "list" ? (
            <m.section
              key="list"
              aria-label="Projects list"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduce ? 0 : 0.22, ease: COPY_EASE }}
            >
              <div
                aria-hidden="true"
                className={cn(
                  "hidden items-center gap-5 border-b border-border/60 px-3 pb-3 text-xs font-medium text-muted-foreground md:grid",
                  PROJECT_LIST_COLUMNS,
                )}
              >
                <span />
                <span>Project</span>
                <span>Stack</span>
                <span className="w-4" />
              </div>
              <div className="divide-y divide-border/40 border-b border-border/40">
                {filteredProjects.map((project) => (
                  <ProjectListRow key={project.slug} project={project} />
                ))}
              </div>
            </m.section>
          ) : (
            <m.section
              key="grid"
              aria-label="Projects grid"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduce ? 0 : 0.22, ease: COPY_EASE }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project, index) => (
                <ProjectShowcaseCard
                  key={project.slug}
                  project={project}
                  index={index}
                  preload={index < 2}
                />
              ))}
            </m.section>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
