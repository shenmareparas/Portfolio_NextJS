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
import type { ProjectCategory, ProjectIndexItem } from "@/types/project";

const fixtureProjects: ProjectIndexItem[] = [
  {
    slug: "gamma-mobile",
    categories: ["Mobile"],
    title: "Gamma Mobile",
    description: "Offline-first finance tracker",
    image: "/project/gamma/banner.webp",
    logo: "/project/gamma/logo.webp",
    tags: ["Flutter", "Supabase"],
    accentColor: "#112233",
  },
  {
    slug: "alpha-tool",
    categories: ["Desktop"],
    title: "Alpha Tool",
    description: "Menu bar utility for macOS",
    image: "/project/alpha/banner.webp",
    logo: "/project/alpha/logo.SVG",
    tags: ["macOS", "Swift"],
    accentColor: { light: "#111111", dark: "#eeeeee" },
  },
  {
    slug: "beta-bot",
    categories: ["Bots & Automation"],
    title: "Beta Bot",
    description: "Discord automation helper",
    image: "/project/beta/banner.webp",
    logo: "/project/beta/logo.png",
    tags: ["UnknownTag"],
  },
];

describe("project-filters", () => {
  test("filters by the product even when its technology tags suggest another platform", () => {
    assert.equal(getCategoryCounts(fixtureProjects).Web, 0);
    const slugs = (category: ProjectCategory) =>
      filterAndSortProjects(projects, {
        category,
        query: "",
        sortBy: "default",
      })
        .map((project) => project.slug)
        .sort();

    assert.deepEqual(slugs("Mobile"), [
      "apple-vision-pro-ui",
      "calculator",
      "chess",
      "cropshop",
      "eshop",
      "expense-tracker",
      "job-app-login",
      "music-player",
      "pathwise",
      "s-rocks-music",
      "stopwatch",
      "vitb-mess",
      "yodoc",
    ]);
    assert.deepEqual(slugs("Web"), [
      "ai-legal-advisor",
      "ask-for-date",
      "codelens-ai",
      "flutter-portfolio",
      "neumorphic-portfolio",
      "nextjs-portfolio",
      "play-store-ai-review",
      "vitb-mess",
    ]);
    assert.deepEqual(slugs("Desktop"), [
      "insync",
      "live-wallpaper-engine-for-macos",
      "quickshare-mac",
    ]);
    assert.deepEqual(slugs("Bots & Automation"), [
      "nexu5-discord-music-bot",
      "orbshacker",
    ]);
    assert.deepEqual(slugs("AI Features"), [
      "ai-legal-advisor",
      "chess",
      "codelens-ai",
      "play-store-ai-review",
    ]);
    assert.deepEqual(slugs("UI Implementation"), [
      "apple-vision-pro-ui",
      "job-app-login",
      "s-rocks-music",
    ]);
  });

  test("searches category names within the selected platform", () => {
    const matches = filterAndSortProjects(projects, {
      category: "Mobile",
      query: "  AI FEATURES ",
      sortBy: "default",
    });
    assert.deepEqual(
      matches.map((project) => project.slug),
      ["chess"],
    );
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
        category: "Desktop",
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
  test("keeps the homepage selection in display order", () => {
    assert.deepEqual(featuredProjects.map((project) => project.slug), [
      "play-store-ai-review",
      "insync",
      "quickshare-mac",
    ]);
  });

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

  test("manifest references existing WebP icons", () => {
    const m = manifest();
    assert.equal(m.start_url, "/");
    assert.ok((m.icons?.length ?? 0) > 0);
    for (const icon of m.icons ?? []) {
      assert.equal(icon.type, "image/webp");
      assert.ok(existsSync(`public${icon.src}`), `missing icon: ${icon.src}`);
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
