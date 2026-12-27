"use client";

import { ArrowDownWideNarrow, LayoutGrid, List, Search, X } from "lucide-react";
import { PROJECT_CATEGORIES } from "@/lib/project-filters";
import { triggerMobileHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import type {
  ProjectCategory,
  ProjectSortOption,
  ProjectViewMode,
} from "@/types/project";

interface ProjectsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: ProjectSortOption;
  onSortChange: (value: ProjectSortOption) => void;
  viewMode: ProjectViewMode;
  onViewModeChange: (value: ProjectViewMode) => void;
  selectedCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  categoryCounts: Record<ProjectCategory, number>;
}

export function ProjectsToolbar({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}: ProjectsToolbarProps) {
  return (
    <div className="space-y-5">
      {/* Search, sort & view mode row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search projects or tech..."
            aria-label="Search projects"
            className="h-10 w-full rounded-xl border border-border/70 bg-background pl-9 pr-9 text-base sm:text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => {
                triggerMobileHaptic("selection");
                onSearchChange("");
              }}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-2.5 sm:justify-end">
          <div className="flex items-center gap-2">
            <ArrowDownWideNarrow
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-muted-foreground"
            />
            <label htmlFor="projects-sort" className="sr-only">
              Sort projects
            </label>
            <select
              id="projects-sort"
              value={sortBy}
              onChange={(event) => {
                triggerMobileHaptic("selection");
                onSortChange(event.target.value as ProjectSortOption);
              }}
              className="h-10 rounded-xl border border-border/70 bg-background px-3 text-base sm:text-sm font-medium text-foreground transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <option value="default">Default order</option>
              <option value="title">Title A–Z</option>
            </select>
          </div>

          <div
            role="group"
            aria-label="Project layout view"
            className="inline-flex h-10 items-center rounded-xl border border-border/70 bg-muted/40 p-1"
          >
            <button
              type="button"
              aria-pressed={viewMode === "grid"}
              aria-label="Grid view"
              onClick={() => {
                triggerMobileHaptic("selection");
                onViewModeChange("grid");
              }}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                viewMode === "grid"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Grid</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "list"}
              aria-label="List view"
              onClick={() => {
                triggerMobileHaptic("selection");
                onViewModeChange("list");
              }}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                viewMode === "list"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">List</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category filter pills */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          const count = categoryCounts[category];

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                triggerMobileHaptic("selection");
                onSelectCategory(category);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isActive
                  ? "border-foreground bg-foreground text-background"
                  : "border-border/70 bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground",
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  "tabular-nums text-[11px]",
                  isActive ? "text-background/75" : "text-muted-foreground",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
