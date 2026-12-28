import type {
  ProjectCategory,
  ProjectIndexItem,
  ProjectSortOption,
} from "@/types/project";

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "All",
  "Mobile",
  "Web & AI",
  "Desktop & Tools",
] as const;

const MOBILE_TAGS = new Set([
  "Android",
  "iOS",
  "Flutter",
  "Kotlin",
  "Jetpack Compose",
]);

const WEB_AI_TAGS = new Set([
  "Next.js",
  "Web",
  "Gemini AI",
  "Google Play API",
  "Supabase",
  "Firebase",
]);

const DESKTOP_TOOLS_TAGS = new Set([
  "macOS",
  "Swift",
  "Node.js",
  "Bun",
  "discord.js",
  "FFmpeg",
]);

export function getCategoryCounts(
  projects: readonly ProjectIndexItem[],
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    All: projects.length,
    Mobile: 0,
    "Web & AI": 0,
    "Desktop & Tools": 0,
  };

  for (const project of projects) {
    for (const category of PROJECT_CATEGORIES) {
      if (category !== "All" && hasProjectCategory(project, category)) {
        counts[category] += 1;
      }
    }
  }

  return counts;
}

function hasProjectCategory(
  project: ProjectIndexItem,
  category: ProjectCategory,
): boolean {
  if (category === "All") return true;
  if (category === "Mobile") {
    return project.tags.some((tag) => MOBILE_TAGS.has(tag));
  }
  if (category === "Web & AI") {
    return project.tags.some((tag) => WEB_AI_TAGS.has(tag));
  }
  return project.tags.some((tag) => DESKTOP_TOOLS_TAGS.has(tag));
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
    if (!hasProjectCategory(project, category)) return false;
    if (!normalizedQuery) return true;

    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    );
  });

  if (sortBy === "title") {
    return filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  return filtered;
}
