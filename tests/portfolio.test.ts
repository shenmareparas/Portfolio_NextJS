import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { GET } from "@/app/api/command-index/route";
import sitemap from "@/app/sitemap";
import { publishedPosts, summarizePost, visiblePosts } from "@/data/posts";
import { featuredProjects, projectIndex, projects } from "@/data/projects";
import { formatCalendarDate } from "@/lib/calendar-date";
import {
  filterAndSortProjects,
  getCategoryCounts,
  PROJECT_CATEGORIES,
} from "@/lib/project-filters";
import {
  carouselReducer,
  shouldAutoAdvance,
  type CarouselState,
} from "@/components/ui/coverflow-carousel/carousel-reducer";
import type { CommandIndex } from "@/types/command-index";

test("search only contains visible posts and compact project summaries", async () => {
  const index: CommandIndex = await GET().json();
  const expected =
    process.env.NODE_ENV === "production" ? publishedPosts : visiblePosts;
  assert.deepEqual(
    index.posts.map((post) => post.slug),
    expected.map((post) => post.slug),
  );
  assert.deepEqual(
    index.projects.map((project) => project.slug),
    projects.map((project) => project.slug),
  );
  for (const post of [...index.posts, ...visiblePosts.map(summarizePost)]) {
    assert.ok(!("sections" in post || "brief" in post));
  }
  for (const project of [
    ...index.projects,
    ...projectIndex,
    ...featuredProjects,
  ]) {
    assert.ok(
      !(
        "links" in project ||
        "gallery" in project ||
        "fullDescription" in project
      ),
    );
  }
});

test("the sitemap only advertises published posts", () => {
  const paths = sitemap()
    .map((entry) => new URL(entry.url).pathname)
    .filter((path) => path.startsWith("/blog/"));
  assert.deepEqual(
    paths,
    publishedPosts.map((post) => `/blog/${post.slug}`),
  );
  assert.ok(publishedPosts.every((post) => !post.draft));
});

test("category totals agree with filtering and sorting preserves source order", () => {
  const original = projectIndex.map((project) => project.slug);
  const counts = getCategoryCounts(projectIndex);
  for (const category of PROJECT_CATEGORIES) {
    const matches = filterAndSortProjects(projectIndex, {
      category,
      query: " ",
      sortBy: "title",
    });
    assert.equal(matches.length, counts[category]);
    assert.ok(
      matches.every(
        (project, i) =>
          i === 0 || matches[i - 1].title.localeCompare(project.title) <= 0,
      ),
    );
  }
  assert.deepEqual(
    projectIndex.map((project) => project.slug),
    original,
  );
});

test("dynamic preview logos and project media exist with matching metadata", () => {
  for (const project of projects) {
    const images = (project.gallery ?? []).flatMap((image) =>
      typeof image === "string" ? [image] : [image.light, image.dark],
    );
    for (const src of [project.image, project.logo, ...images]) {
      assert.ok(
        src.endsWith(".webp") || (src === project.logo && src.endsWith(".svg")),
        src,
      );
      assert.ok(existsSync(`public${src}`), src);
    }
    assert.ok(existsSync(`assets/og/logos/${project.slug}.webp`), project.slug);
    assert.equal(
      project.gallery?.length,
      project.galleryMeta?.length,
      project.slug,
    );
  }
});

test("publication dates stay on the same calendar day across time zones", () => {
  assert.equal(formatCalendarDate("2026-01-01"), "Jan 1, 2026");
  assert.equal(formatCalendarDate("2024-02-29", "long"), "February 29, 2024");
});

test("carousel pause reasons are independent and swipe wraps at the first slide", () => {
  const initial: CarouselState = {
    active: 0,
    isHovered: false,
    hasFocus: true,
    isHidden: false,
    isUserPaused: false,
    isDragging: true,
    dragOffset: -0.8,
    forcedTheme: null,
    interactionPause: false,
  };
  const hovered = carouselReducer(initial, {
    type: "SET_PAUSED",
    reason: "isHovered",
    payload: true,
  });
  const resumed = carouselReducer(hovered, {
    type: "SET_PAUSED",
    reason: "isHovered",
    payload: false,
  });
  assert.equal(resumed.hasFocus, true);
  const snapped = carouselReducer(resumed, {
    type: "SNAP_SLIDE",
    delta: -1,
    total: 4,
  });
  assert.equal(snapped.active, 3);
  assert.equal(snapped.isDragging, false);
  assert.equal(snapped.dragOffset, 0);
  assert.equal(shouldAutoAdvance(snapped, 4, false), false);
  const ready = carouselReducer(snapped, {
    type: "SET_PAUSED",
    reason: "hasFocus",
    payload: false,
  });
  assert.equal(shouldAutoAdvance(ready, 4, false), true);
  assert.equal(shouldAutoAdvance(ready, 1, false), false);
  assert.equal(shouldAutoAdvance(ready, 4, true), false);
  const paused = carouselReducer(ready, { type: "TOGGLE_USER_PAUSED" });
  assert.equal(shouldAutoAdvance(paused, 4, false), false);
});
