import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, test } from "node:test";
import manifest from "@/app/manifest";
import robots from "@/app/robots";
import { isNavItemActive } from "@/components/layout/nav-items";
import { getProjectStyles } from "@/components/projects/project-styles";
import { siteConfig } from "@/data/config";
import { featuredProjects, projects } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";
import {
  filterAndSortProjects,
  getCategoryCounts,
} from "@/lib/project-filters";
import type { ProjectIndexItem } from "@/types/project";

const fixtureProjects: ProjectIndexItem[] = [
  {
    slug: "gamma-mobile",
    title: "Gamma Mobile",
    description: "Offline-first finance tracker",
    image: "/project/gamma/banner.webp",
    logo: "/project/gamma/logo.webp",
    tags: ["Flutter", "Supabase"],
    accentColor: "#112233",
  },
  {
    slug: "alpha-tool",
    title: "Alpha Tool",
    description: "Menu bar utility for macOS",
    image: "/project/alpha/banner.webp",
    logo: "/project/alpha/logo.SVG",
    tags: ["macOS", "Swift"],
    accentColor: { light: "#111111", dark: "#eeeeee" },
  },
  {
    slug: "beta-bot",
    title: "Beta Bot",
    description: "Discord automation helper",
    image: "/project/beta/banner.webp",
    logo: "/project/beta/logo.png",
    tags: ["UnknownTag"],
  },
];

describe("project-filters", () => {
  test("counts multi-category and uncategorized projects accurately", () => {
    const counts = getCategoryCounts(fixtureProjects);
    assert.deepEqual(counts, {
      All: 3,
      Mobile: 1,
      "Web & AI": 1,
      "Desktop & Tools": 1,
    });
  });

  test("filters by category and trimmed case-insensitive query across title, description, and tags", () => {
    assert.deepEqual(
      filterAndSortProjects(fixtureProjects, {
        category: "Mobile",
        query: "  FINANCE ",
        sortBy: "default",
      }).map((p) => p.slug),
      ["gamma-mobile"],
    );
    assert.deepEqual(
      filterAndSortProjects(fixtureProjects, {
        category: "All",
        query: "supabase",
        sortBy: "default",
      }).map((p) => p.slug),
      ["gamma-mobile"],
    );
    assert.deepEqual(
      filterAndSortProjects(fixtureProjects, {
        category: "Desktop & Tools",
        query: "flutter",
        sortBy: "default",
      }),
      [],
    );
  });

  test("sorts by title without mutating the source array", () => {
    const snapshot = fixtureProjects.map((p) => p.slug);
    const sorted = filterAndSortProjects(fixtureProjects, {
      category: "All",
      query: "",
      sortBy: "title",
    });
    assert.deepEqual(
      sorted.map((p) => p.slug),
      ["alpha-tool", "beta-bot", "gamma-mobile"],
    );
    assert.deepEqual(
      fixtureProjects.map((p) => p.slug),
      snapshot,
    );
  });
});

describe("getProjectStyles", () => {
  test("detects svg logos case-insensitively and handles string, object, and missing accents", () => {
    const stringAccent = getProjectStyles(fixtureProjects[0]);
    assert.equal(stringAccent.logoIsSvg, false);
    assert.equal(
      (stringAccent.accentStyle as Record<string, string>)["--project-accent"],
      "#112233",
    );
    assert.equal(
      (stringAccent.accentStyle as Record<string, string>)[
        "--project-accent-dark"
      ],
      "#112233",
    );
    assert.equal(
      (stringAccent.badgeStyle as Record<string, string>)["--accent-light-bg"],
      "#11223314",
    );

    const objectAccent = getProjectStyles(fixtureProjects[1]);
    assert.equal(objectAccent.logoIsSvg, true);
    assert.equal(
      (objectAccent.badgeStyle as Record<string, string>)["--accent-dark-bg"],
      "#eeeeee1f",
    );

    const noAccent = getProjectStyles(fixtureProjects[2]);
    assert.equal(noAccent.badgeStyle, undefined);
  });
});

describe("featuredProjects", () => {
  test("selects at most three unique projects present in projects", () => {
    assert.ok(featuredProjects.length >= 1 && featuredProjects.length <= 3);
    const allSlugs = new Set(projects.map((p) => p.slug));
    const seen = new Set<string>();
    for (const project of featuredProjects) {
      assert.ok(allSlugs.has(project.slug));
      assert.ok(!seen.has(project.slug));
      seen.add(project.slug);
    }
  });
});

describe("buildPageMetadata", () => {
  test("normalizes paths and omits explicit images so colocated OG routes stay active", () => {
    const meta = buildPageMetadata({
      title: "Projects",
      description: "Selected work",
      path: "projects",
    });
    assert.equal(meta.title, "Projects");
    assert.equal(meta.alternates?.canonical, "/projects");
    assert.equal(meta.openGraph?.url, `${siteConfig.url}/projects`);
    assert.equal(meta.openGraph?.title, "Projects | Paras Shenmare");
    assert.equal(meta.twitter?.title, "Projects | Paras Shenmare");
    assert.ok(!("images" in (meta.openGraph ?? {})));
    assert.ok(!("images" in (meta.twitter ?? {})));
  });

  test("supports root canonical URL, absolute titles, and article fields", () => {
    const home = buildPageMetadata({
      title: "Paras Shenmare",
      description: "Home",
      path: "/",
      absoluteTitle: true,
    });
    assert.deepEqual(home.title, { absolute: "Paras Shenmare" });
    assert.equal(home.openGraph?.url, siteConfig.url);
    assert.equal(home.openGraph?.title, "Paras Shenmare");

    const article = buildPageMetadata({
      title: "Deep Dive",
      description: "Notes",
      path: "/blog/deep-dive",
      ogTitle: "Custom OG",
      ogDescription: "Custom Desc",
      type: "article",
      publishedTime: "2026-05-01",
      authors: ["Paras Shenmare"],
      tags: ["Engineering"],
    });
    assert.equal(article.openGraph?.title, "Custom OG");
    assert.equal(article.openGraph?.description, "Custom Desc");
    assert.equal(
      (article.openGraph as { publishedTime?: string }).publishedTime,
      "2026-05-01",
    );
    assert.deepEqual((article.openGraph as { authors?: string[] }).authors, [
      "Paras Shenmare",
    ]);
    assert.deepEqual((article.openGraph as { tags?: string[] }).tags, [
      "Engineering",
    ]);
  });
});

describe("robots and manifest", () => {
  test("robots points to the canonical sitemap", () => {
    const config = robots();
    assert.equal(config.sitemap, `${siteConfig.url}/sitemap.xml`);
  });

  test("manifest references existing app icon metadata files", () => {
    const m = manifest();
    assert.equal(m.start_url, "/");
    assert.ok((m.icons?.length ?? 0) > 0);
    for (const icon of m.icons ?? []) {
      assert.ok(existsSync(`app${icon.src}`), `missing icon: app${icon.src}`);
    }
  });
});

describe("isNavItemActive", () => {
  test("matches root exactly and section prefixes cleanly", () => {
    assert.equal(isNavItemActive("/", "/"), true);
    assert.equal(isNavItemActive("/projects", "/"), false);
    assert.equal(isNavItemActive("/blog", "/blog"), true);
    assert.equal(isNavItemActive("/blog/my-post", "/blog"), true);
    assert.equal(isNavItemActive("/blogging", "/blog"), false);
  });
});
