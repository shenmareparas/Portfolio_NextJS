import { PROJECT_GROUPS } from "@/types/project";
import type {
  ProjectCategory,
  ProjectIndexItem,
  ProjectSortOption,
} from "@/types/project";

export const PROJECT_CATEGORIES = ["All", ...PROJECT_GROUPS] as const;

export function getCategoryCounts(
  projects: readonly ProjectIndexItem[],
): Record<ProjectCategory, number> {
  const counts = { All: projects.length } as Record<ProjectCategory, number>;
  for (const group of PROJECT_GROUPS) {
    counts[group] = projects.filter((project) =>
      project.categories.includes(group),
    ).length;
  }
  return counts;
}

interface FilterOptions {
  category: ProjectCategory;
  query: string;
  sortBy: ProjectSortOption;
}

export function filterAndSortProjects(
  projects: readonly ProjectIndexItem[],
  { category, query, sortBy }: FilterOptions,
): ProjectIndexItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    if (category !== "All" && !project.categories.includes(category))
      return false;
    if (!normalizedQuery) return true;

    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.categories.some((group) =>
        group.toLowerCase().includes(normalizedQuery),
      ) ||
      project.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    );
  });

  if (sortBy === "title") {
    return filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  return filtered;
}
