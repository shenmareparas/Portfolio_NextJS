export type GalleryItem = string | { light: string; dark: string };

export interface GalleryItemMeta {
  alt: string;
  title?: string;
}

interface ProjectShareInfo {
  title?: string;
  description?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  license: string | null;
  featured?: boolean;
  categories: [ProjectGroup, ...ProjectGroup[]];
  tags: string[];
  links: {
    github?: string;
    demo?: string;
    video?: string;
    playStore?: string;
    appStore?: string;
    githubAdmin?: string;
  };
  image: string;
  logo: string;
  accentColor?: string | { light: string; dark: string };
  gallery?: GalleryItem[];
  galleryMeta?: GalleryItemMeta[];
  galleryLayout?: "carousel" | "vertical";
  share?: ProjectShareInfo;
}

export const PROJECT_GROUPS = [
  "Mobile",
  "Web",
  "Desktop",
  "Bots & Automation",
  "AI Features",
  "UI Implementation",
] as const;

export type ProjectGroup = (typeof PROJECT_GROUPS)[number];
export type ProjectCategory = "All" | ProjectGroup;

export type ProjectSortOption = "default" | "title";

export type ProjectViewMode = "grid" | "list";

export type ProjectIndexItem = Pick<
  Project,
  | "slug"
  | "title"
  | "description"
  | "categories"
  | "tags"
  | "image"
  | "logo"
  | "accentColor"
>;
