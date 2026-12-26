import { BlogPost } from "@/types/blog";

export const posts: BlogPost[] = [
  {
    slug: "building-and-launching-my-chess-app",
    title: "Building & Launching My Chess App: From Idea to Real Users",
    description:
      "The story behind my chess app, key tech stack and design choices, and what surprised me in the first 30 days after launch.",
    publishedAt: "2026-12-27",
    readingTime: "5 min read",
    tags: ["Chess App", "Mobile", "Launch"],
    draft: true,
    header: {
      shape: "horizon",
      colors: ["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"],
      variation: 0,
    },
    brief: {
      angle: "Origin story + launch lessons.",
      cover:
        "Why you built it, tech stack choices, key design decisions, and what surprised you in the first 30 days.",
      visuals: "Early prototype screenshot vs. final app UI.",
    },
    sections: [
      {
        heading: "Why I built it",
        paragraphs: [
          "Write the short story of what sparked the idea and what gap or frustration you wanted to solve.",
        ],
      },
      {
        heading: "Tech stack & key decisions",
        paragraphs: [
          "Outline the architecture, libraries, and UI choices that helped you ship cleanly and stay fast.",
        ],
        bullets: [
          "Core framework and state management",
          "Board rendering, move validation, and animations",
          "Visual design choices for mobile ergonomics",
        ],
      },
      {
        heading: "What the first 30 days looked like",
        paragraphs: [
          "Share early user feedback, unexpected bugs, and the first milestones that showed people were enjoying it.",
        ],
      },
    ],
  },
  {
    slug: "chess-app-analytics-deep-dive",
    title: "Chess App Analytics Deep Dive: What the Numbers Actually Taught Me",
    description:
      "A transparent look at downloads, retention, active users, top regions, and monetization lessons from my chess app.",
    publishedAt: "2026-12-27",
    readingTime: "6 min read",
    tags: ["Analytics", "Growth", "Indie Dev"],
    draft: true,
    header: {
      shape: "pinch",
      colors: ["#0f766e", "#f0fdfa", "#5eead4", "#14b8a6"],
      variation: 1,
    },
    brief: {
      angle: "Data-driven breakdown (high engagement).",
      cover:
        "Downloads, active users, retention, top regions, and which features got used vs. ignored. Include monetization lessons and revenue milestones/ranges if you're comfortable sharing.",
      visuals: "2–3 clean analytics charts with short takeaways under each.",
    },
    sections: [
      {
        heading: "Key metrics at a glance",
        paragraphs: [
          "Summarize downloads, active users, retention, and top countries with clean charts or screenshots.",
        ],
        bullets: [
          "Total installs and monthly active users",
          "Day 1 / Day 7 / Day 30 retention",
          "Top traffic sources and regions",
        ],
      },
      {
        heading: "What worked vs. what got ignored",
        paragraphs: [
          "Highlight the features players came back for and the ones that barely moved the needle.",
        ],
      },
      {
        heading: "Monetization & earnings lessons",
        paragraphs: [
          "Share revenue milestones or ranges, what worked with ads/IAP/subscriptions, and what you would change next time.",
        ],
      },
    ],
  },
  {
    slug: "year-in-review-2026",
    title: "My Year in Review (2026): Apps Shipped, Milestones & Lessons",
    description:
      "A look back at the apps I shipped, milestones achieved, mistakes made, and what I am building next in 2027.",
    publishedAt: "2026-12-27",
    readingTime: "4 min read",
    tags: ["Year in Review", "Milestones", "Reflection"],
    draft: true,
    header: {
      shape: "rise",
      colors: ["#b45309", "#fffbeb", "#fcd34d", "#f59e0b"],
      variation: 2,
    },
    brief: {
      angle: "Achievements with honesty and reflection.",
      cover:
        "Biggest wins, things that didn't go as planned, skills you leveled up, and goals for 2027.",
      visuals: "A simple timeline or highlight cards.",
    },
    sections: [
      {
        heading: "Biggest wins",
        paragraphs: [
          "List the releases, milestones, and achievements you are most proud of this year with brief context.",
        ],
      },
      {
        heading: "What didn't go as planned",
        paragraphs: [
          "Share 1–2 honest misses or delays and what they taught you about scoping and consistency.",
        ],
      },
      {
        heading: "Looking ahead to 2027",
        paragraphs: [
          "Outline the skills, projects, and experiments you want to focus on next.",
        ],
      },
    ],
  },
  {
    slug: "fast-accessible-nextjs-portfolio",
    title: "How I Built a Fast, Accessible Next.js Portfolio",
    description:
      "Practical engineering lessons from optimizing this site: eliminating forced reflows, compositor-only animations, lazy-loading, and WCAG AA contrast.",
    publishedAt: "2026-12-27",
    readingTime: "6 min read",
    tags: ["Next.js", "Performance", "Accessibility"],
    draft: true,
    header: {
      shape: "eclipse",
      colors: ["#4338ca", "#eef2ff", "#a5b4fc", "#6366f1"],
      variation: 3,
    },
    brief: {
      angle: "Engineering craft (great for recruiters & SEO).",
      cover:
        "Real optimizations you did here — eliminating forced reflows, compositor-only animations, lazy-loading heavy UI, WCAG AA contrast, and clean architecture.",
      visuals: "Lighthouse score screenshot + 1–2 short code snippets.",
    },
    sections: [
      {
        heading: "Eliminating forced reflows",
        paragraphs: [
          "Explain how deferring initial DOM measurements to ResizeObserver and avoiding redundant style writes eliminated mount-time reflows.",
        ],
      },
      {
        heading: "Animations & bundle discipline",
        paragraphs: [
          "Walk through LazyMotion strict mode, compositor-only transforms, and lazy-loading heavy visual UI via next/dynamic.",
        ],
      },
      {
        heading: "Accessibility & contrast details",
        paragraphs: [
          "Cover WCAG AA color contrast, keyboard navigation ergonomics, and semantic markup across light and dark themes.",
        ],
      },
    ],
  },
  {
    slug: "small-ux-details-for-native-mobile-feel",
    title: "3 Small UX Details That Make Mobile Apps Feel Native",
    description:
      "Tactile haptics, smooth micro-animations, and thoughtful edge-case handling that elevate mobile interfaces.",
    publishedAt: "2026-12-27",
    readingTime: "4 min read",
    tags: ["UX", "Mobile", "Design"],
    draft: true,
    header: {
      shape: "horizon",
      colors: ["#be185d", "#fdf2f8", "#f9a8d4", "#ec4899"],
      variation: 4,
    },
    brief: {
      angle: "Quick, visual, easy-to-share post.",
      cover:
        "Tactile haptics, smooth micro-animations, and thoughtful edge-case handling (empty states, gestures, loading feel) from your iOS/Android work.",
      visuals: "Short screen recordings or before/after GIFs.",
    },
    sections: [
      {
        heading: "1. Subtle, intentional haptics",
        paragraphs: [
          "Show where light, medium, and selection haptics reinforce user actions without feeling noisy.",
        ],
      },
      {
        heading: "2. Micro-animations that respect motion preferences",
        paragraphs: [
          "Explain how fast, physics-based transitions feel responsive while honoring reduced-motion settings.",
        ],
      },
      {
        heading: "3. Polished edge cases",
        paragraphs: [
          "Cover empty states, touch feedback, and safe-area handling that make an app feel thoughtfully finished.",
        ],
      },
    ],
  },
];
