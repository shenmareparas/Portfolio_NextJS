import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, test } from "node:test";
import {
  formatLanguageLabel,
  isShellLanguage,
  tokenizeCodeLines,
} from "@/components/blog/blog-code-highlight";
import { getCoverColors } from "@/components/blog/cover-colors";
import { publishedPosts, summarizePost, visiblePosts } from "@/data/posts";
import { estimateReadingTime } from "@/lib/blog-reading-time";
import type { BlogPostSummary, BlogSection } from "@/types/blog";

function makeSection(overrides: Partial<BlogSection> = {}): BlogSection {
  return {
    heading: "",
    paragraphs: [],
    ...overrides,
  };
}

describe("estimateReadingTime", () => {
  test("returns a minimum of 1 min read for empty content", () => {
    assert.equal(estimateReadingTime([]), "1 min read");
    assert.equal(estimateReadingTime([makeSection()]), "1 min read");
  });

  test("rounds up based on 200 words per minute", () => {
    const twoHundredWords = Array.from({ length: 200 }, () => "word").join(" ");
    assert.equal(
      estimateReadingTime([makeSection({ paragraphs: [twoHundredWords] })]),
      "1 min read",
    );

    const twoHundredOneWords = Array.from({ length: 201 }, () => "word").join(
      " ",
    );
    assert.equal(
      estimateReadingTime([makeSection({ paragraphs: [twoHundredOneWords] })]),
      "2 min read",
    );
  });

  test("counts heading, paragraphs, bullets, and image captions while stripping markdown syntax", () => {
    const heading = Array.from({ length: 50 }, () => "head").join(" ");
    const paragraph =
      "[Next.js docs](https://nextjs.org/docs/very/long/url/path) `code` **bold** # hash";
    const bullets = [Array.from({ length: 100 }, () => "item").join(" ")];
    const images = [
      {
        src: "/test.webp",
        alt: "ignored alt text",
        width: 800,
        height: 600,
        caption: Array.from({ length: 50 }, () => "cap").join(" "),
      },
    ];
    // 50 (heading) + 5 ("Next.js", "docs", "code", "bold", "hash") + 100 (bullets) + 50 (caption) = 205 words
    assert.equal(
      estimateReadingTime([
        makeSection({ heading, paragraphs: [paragraph], bullets, images }),
      ]),
      "2 min read",
    );
  });
});

describe("getCoverColors", () => {
  const baseSummary: BlogPostSummary = {
    slug: "test-post",
    title: "Test Post",
    description: "Description",
    publishedAt: "2026-01-01",
    readingTime: "2 min read",
    tags: ["Test"],
  };

  test("falls back to default palette when header colors are absent", () => {
    assert.deepEqual(getCoverColors(baseSummary), {
      primary: "#1e3fd8",
      lightTint: "#f6f8ff",
      soft: "#a5d8ff",
      vivid: "#38bdf8",
    });
  });

  test("uses custom colors and fills missing slots from defaults", () => {
    const custom: BlogPostSummary = {
      ...baseSummary,
      header: {
        colors: ["#111111", "#222222"],
      },
    };
    assert.deepEqual(getCoverColors(custom), {
      primary: "#111111",
      lightTint: "#222222",
      soft: "#a5d8ff",
      vivid: "#38bdf8",
    });
  });
});

describe("blog-code-highlight", () => {
  test("formats known language labels and uppercases unknown ones", () => {
    assert.equal(formatLanguageLabel("ts"), "TypeScript");
    assert.equal(formatLanguageLabel(" TSX "), "TSX");
    assert.equal(formatLanguageLabel("bash"), "Bash");
    assert.equal(formatLanguageLabel("rust"), "RUST");
  });

  test("identifies shell languages case-insensitively", () => {
    assert.equal(isShellLanguage("sh"), true);
    assert.equal(isShellLanguage("Bash"), true);
    assert.equal(isShellLanguage(" ZSH "), true);
    assert.equal(isShellLanguage("terminal"), true);
    assert.equal(isShellLanguage("typescript"), false);
  });

  test("tokenizes TypeScript code into expected token kinds", () => {
    const lines = tokenizeCodeLines(
      `// note\nconst ok = true;\nconst n = 42;\nrun("hi");\n<Card />`,
      "ts",
    );
    assert.equal(lines.length, 5);
    assert.equal(lines[0][0].kind, "comment");
    assert.ok(
      lines[1].some((t) => t.kind === "keyword" && t.value === "const"),
    );
    assert.ok(lines[1].some((t) => t.kind === "boolean" && t.value === "true"));
    assert.ok(lines[2].some((t) => t.kind === "number" && t.value === "42"));
    assert.ok(lines[3].some((t) => t.kind === "function" && t.value === "run"));
    assert.ok(lines[3].some((t) => t.kind === "string" && t.value === '"hi"'));
    assert.ok(lines[4].some((t) => t.kind === "tag" && t.value === "<Card"));
  });

  test("preserves comment and template-string kinds across multiple lines", () => {
    const lines = tokenizeCodeLines("/* line 1\nline 2 */", "ts");
    assert.equal(lines.length, 2);
    assert.equal(lines[0][0].kind, "comment");
    assert.equal(lines[1][0].kind, "comment");

    const template = tokenizeCodeLines("const s = `a\nb`;", "js");
    assert.equal(template.length, 2);
    assert.ok(template[0].some((t) => t.kind === "string"));
    assert.ok(template[1].some((t) => t.kind === "string"));
  });

  test("tokenizes shell commands, prompts, flags, variables, and operators", () => {
    const lines = tokenizeCodeLines(
      "$ bun test --watch && echo $HOME # done",
      "bash",
    );
    assert.equal(lines.length, 1);
    const tokens = lines[0];
    assert.ok(tokens.some((t) => t.kind === "prompt" && t.value === "$ "));
    assert.ok(tokens.some((t) => t.kind === "function" && t.value === "bun"));
    assert.ok(tokens.some((t) => t.kind === "flag" && t.value === "--watch"));
    assert.ok(tokens.some((t) => t.kind === "keyword" && t.value === "&&"));
    assert.ok(tokens.some((t) => t.kind === "function" && t.value === "echo"));
    assert.ok(tokens.some((t) => t.kind === "boolean" && t.value === "$HOME"));
    assert.ok(tokens.some((t) => t.kind === "comment" && t.value === "# done"));
  });

  test("handles empty input cleanly", () => {
    assert.deepEqual(tokenizeCodeLines("", "ts"), [[]]);
  });
});

describe("blog data integrity", () => {
  test("all visible posts have unique slugs, valid ISO dates, and existing images", () => {
    const slugs = new Set<string>();
    for (const post of visiblePosts) {
      assert.ok(!slugs.has(post.slug), `duplicate slug: ${post.slug}`);
      slugs.add(post.slug);
      assert.match(post.publishedAt, /^\d{4}-\d{2}-\d{2}$/, post.slug);
      assert.ok(post.sections.length > 0, `${post.slug} has no sections`);

      const summary = summarizePost(post);
      assert.ok(!("sections" in summary));
      assert.ok(!("brief" in summary));

      for (const section of post.sections) {
        for (const img of section.images ?? []) {
          const srcs =
            typeof img.src === "string"
              ? [img.src]
              : [img.src.light, img.src.dark];
          for (const src of srcs) {
            assert.ok(existsSync(`public${src}`), `missing blog image: ${src}`);
          }
        }
      }
    }
  });

  test("publishedPosts is a subset of visiblePosts with no drafts", () => {
    const visibleSlugs = new Set(visiblePosts.map((p) => p.slug));
    for (const post of publishedPosts) {
      assert.ok(visibleSlugs.has(post.slug));
      assert.ok(!post.draft);
    }
  });
});
