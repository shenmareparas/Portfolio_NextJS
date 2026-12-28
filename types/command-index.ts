import type { BlogPost } from "@/types/blog";
import type { Project } from "@/types/project";

export interface CommandIndex {
  projects: Pick<Project, "slug" | "title" | "description" | "tags" | "logo">[];
  posts: (Pick<
    BlogPost,
    "slug" | "title" | "description" | "tags" | "readingTime" | "draft"
  > & { colors?: string[] })[];
}
