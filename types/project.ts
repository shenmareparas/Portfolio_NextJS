export type GalleryItem = string | { light: string; dark: string };

export interface GalleryItemMeta {
  alt: string;
  title?: string;
}

export interface ProjectShareInfo {
  title?: string;
  description?: string;
  image?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  featured?: boolean;
  tags: string[];
  links: {
    github?: string;
    demo?: string;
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

export type ProjectSummary = Pick<
  Project,
  "slug" | "title" | "description" | "tags" | "image" | "accentColor"
>;

export type ProjectCategory = "All" | "Mobile" | "Web & AI" | "Desktop & Tools";

export type ProjectSortOption = "default" | "title";

export type ProjectViewMode = "grid" | "list";

export type ProjectIndexItem = Pick<
  Project,
  | "slug"
  | "title"
  | "description"
  | "tags"
  | "links"
  | "image"
  | "logo"
  | "accentColor"
>;
