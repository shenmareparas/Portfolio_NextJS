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
      shape: "horizon",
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
      shape: "horizon",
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
      "What I actually changed to get 100/100 across Lighthouse on mobile and desktop without stripping out the fun parts.",
    publishedAt: "2026-12-27",
    readingTime: "5 min read",
    tags: ["Next.js", "Performance", "Accessibility"],
    draft: true,
    header: {
      shape: "horizon",
      colors: ["#4338ca", "#eef2ff", "#a5b4fc", "#6366f1"],
      variation: 3,
    },
    sections: [
      {
        heading: "Why it matters",
        paragraphs: [
          "Most people who open a portfolio are skimming between tabs, often on their phone. If they have to wait for text to show up, watch the layout jump around, or squint at faint gray labels, they leave before they even see your projects.",
          "When I built this site, I didn't want a bare-bones white page just to chase a score. I still wanted a 3D badge on the About page, animated backgrounds, a live GitHub graph, and smooth page transitions. I just wanted all of it to feel instant and stay easy to use whether you're on a phone, a trackpad, or a keyboard.",
        ],
      },
      {
        heading: "Instant first load",
        paragraphs: [
          "Early on, I had a fade-in animation wrapped around every page that started at zero opacity. It felt great when clicking from Home to Projects, so I didn't notice the problem at first. On a fresh load, though, it hid my name and intro until JavaScript finished waking up.",
          "Fixing it was simpler than I expected. The very first screen now shows up immediately, and the fade-in only kicks in once you start clicking around inside the site. I also set my fonts to render text right away instead of leaving blank space while they download, and stopped the browser from preloading images that aren't even visible yet.",
        ],
        codeBlocks: [
          {
            filename: "app/template.tsx",
            language: "tsx",
            code: `// Show the first visit right away.
// Only animate when moving between pages inside the site.
const shouldAnimate = previousPath !== null && !isBackFromProjectDetails;

return (
  <m.div
    initial={shouldAnimate ? { y: 12, opacity: 0 } : false}
    animate={{ y: 0, opacity: 1 }}
  >
    {children}
  </m.div>
);`,
            caption:
              "First-time visitors see content immediately. Page transitions only run after you navigate.",
          },
        ],
      },
      {
        heading: "Loading on demand",
        paragraphs: [
          "The heaviest stuff on this site lives on specific pages or stays tucked away until you ask for it: the 3D lanyard, the WebGL background panels, the search palette, and the project galleries. Sending all of that to everyone on the homepage made no sense.",
          "So each of those loads only when you actually need it. The thin loading bar at the top runs on plain CSS instead of extra JavaScript, and sections further down the homepage wait until you scroll near them before doing their work.",
        ],
        bullets: [
          "The homepage only receives short summaries for featured projects instead of full descriptions and image lists.",
          "I cleaned up how the scrolling tech strip and testimonials measure their widths so the browser doesn't redo layout work on load.",
          "I replaced heavier tooltip and toast packages with small custom components that do just what I need.",
          "Project images are cached aggressively so coming back to a page feels instant.",
        ],
      },
      {
        heading: "Built for everyone",
        paragraphs: [
          "Speed gets people to stay, but readability and comfort are what make a site actually pleasant to use.",
          "My original gray secondary text looked fine on my monitor in dark mode, yet felt slightly washed out in light mode. I darkened it to pass WCAG AA contrast everywhere and gave each project badge its own light and dark color pair instead of forcing one shade to work on both.",
        ],
        bullets: [
          "You can get around the whole site with a keyboard, including a quick-search palette (Cmd+K or Ctrl+K) that adapts to your device.",
          "When you close a dialog or jump to a page, focus lands on the main content so you aren't stuck tabbing through the navbar again.",
          "Duplicate elements in looping marquees are hidden from screen readers so nobody hears the same item twice.",
          "If you have reduced motion turned on in your system settings, animations calm down automatically.",
        ],
      },
      {
        heading: "Staying maintainable",
        paragraphs: [
          "Getting a good score once is easy. Keeping it there after 150+ commits is the real work. I run formatting, type checks, linting, and React Doctor regularly so small mistakes don't quietly pile up.",
          "At one point the project image gallery got way too big to reason about, so I split it into smaller pieces and cleaned up how gestures and state worked together. That refactor took it to a 100/100 React Doctor score. I also set Vercel to skip rebuilds whenever a commit only changes docs.",
        ],
      },
      {
        heading: "Lighthouse results",
        paragraphs: [
          "Both mobile and desktop now hit 100 across Performance, Accessibility, Best Practices, and SEO, plus 2/2 on Agentic Browsing.",
        ],
        bullets: [
          "Mobile: 1.1 s load (FCP and LCP), 30 ms blocking time, 0 layout shift.",
          "Desktop: 0.3 s load (FCP and LCP), 20 ms blocking time, 0 layout shift.",
          "If I rebuild this next year, I'll start with the same habits: paint the first screen right away, load heavy visuals later, care about contrast and keyboard users from day one, and keep checks automated.",
        ],
        images: [
          {
            src: {
              light:
                "/blog/fast-accessible-nextjs-portfolio/lighthouse-mobile.webp",
              dark: "/blog/fast-accessible-nextjs-portfolio/lighthouse-mobile-dark.webp",
            },
            alt: "Mobile Lighthouse report showing 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO, 2/2 Agentic Browsing, 1.1s FCP, 1.1s LCP, 30ms TBT, 0 CLS, and 1.3s Speed Index.",
            width: 2000,
            height: 1577,
            caption:
              "Mobile Lighthouse: 100 across all four categories, 1.1 s LCP, 0 CLS.",
          },
          {
            src: {
              light:
                "/blog/fast-accessible-nextjs-portfolio/lighthouse-desktop.webp",
              dark: "/blog/fast-accessible-nextjs-portfolio/lighthouse-desktop-dark.webp",
            },
            alt: "Desktop Lighthouse report showing 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO, 2/2 Agentic Browsing, 0.3s FCP, 0.3s LCP, 20ms TBT, 0 CLS, and 0.6s Speed Index.",
            width: 2000,
            height: 1571,
            caption:
              "Desktop Lighthouse: 100 across all four categories, 0.3 s LCP, 0 CLS.",
          },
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
