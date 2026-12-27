import type {
  Project,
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

export function getProjectAccentColors(
  accentColor: ProjectIndexItem["accentColor"],
): {
  light?: string;
  dark?: string;
} {
  if (!accentColor) return {};
  if (typeof accentColor === "object") {
    return { light: accentColor.light, dark: accentColor.dark };
  }
  return { light: accentColor, dark: accentColor };
}

export function getProjectCategories(
  project: ProjectIndexItem,
): ProjectCategory[] {
  const categories: ProjectCategory[] = ["All"];

  if (project.tags.some((tag) => MOBILE_TAGS.has(tag))) {
    categories.push("Mobile");
  }
  if (project.tags.some((tag) => WEB_AI_TAGS.has(tag))) {
    categories.push("Web & AI");
  }
  if (project.tags.some((tag) => DESKTOP_TOOLS_TAGS.has(tag))) {
    categories.push("Desktop & Tools");
  }

  return categories;
}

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
    const categories = getProjectCategories(project);
    for (const category of categories) {
      if (category !== "All") {
        counts[category] += 1;
      }
    }
  }

  return counts;
}

export function hasProjectCategory(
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
    return filtered.toSorted((a, b) => a.title.localeCompare(b.title));
  }

  return filtered;
}

export function getPrimaryLinkLabel(links: Project["links"]): string | null {
  if (links.playStore) return "Play Store";
  if (links.appStore) return "App Store";
  if (links.demo) return "Live Demo";
  if (links.github || links.githubAdmin) return "Open Source";
  return null;
}

export function isSvgAsset(src: string): boolean {
  return src.toLowerCase().endsWith(".svg");
}
