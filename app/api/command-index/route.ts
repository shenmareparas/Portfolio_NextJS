import { visiblePosts } from "@/data/posts";
import { projects } from "@/data/projects";
import type { CommandIndex } from "@/types/command-index";

export const dynamic = "force-static";

export function GET() {
  const index: CommandIndex = {
    projects: projects.map(({ slug, title, description, tags, logo }) => ({
      slug,
      title,
      description,
      tags,
      logo,
    })),
    posts: visiblePosts.map(
      ({ slug, title, description, tags, readingTime, draft, header }) => ({
        slug,
        title,
        description,
        tags,
        readingTime,
        draft,
        colors: header?.colors,
      }),
    ),
  };
  return Response.json(index);
}
