import { estimateReadingTime } from "@/lib/blog-reading-time";
import type { BlogPost, BlogPostSummary } from "@/types/blog";

const rawPosts: BlogPost[] = [
  {
    slug: "building-and-launching-my-chess-app",
    title: "Building & Launching My Chess App: From Idea to Real Users",
    description:
      "The story behind my chess app, key tech stack and design choices, and what surprised me in the first 30 days after launch.",
    publishedAt: "2026-12-12",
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
      "What 961k+ downloads, a slow 2025, and a 6 month comeback taught me about building a real product people keep coming back to.",
    publishedAt: "2026-12-27",
    readingTime: "4 min read",
    tags: ["Product", "Growth", "Analytics"],
    featuredProjectSlug: "chess",
    header: {
      shape: "horizon",
      colors: ["#166534", "#ecfdf5", "#6ee7b7", "#2ea66e"],
      variation: 1,
    },
    sections: [
      {
        heading: "How a side project hit nearly 1M installs",
        paragraphs: [
          "I put [Chess Offline](/projects/chess) on Google Play in August 2023 without much of a plan. I just wanted a clean chess app that worked offline. Over the next 40 months it picked up ==961,673 total device acquisitions== with no paid ads.",
          "Honestly, the download count isn't the most interesting part to me anymore. What actually taught me the most was what happened when I stopped paying attention to it. For almost all of 2025 I barely touched the repo (just four commits the whole year). Installs still trickled in, so I assumed things were fine. Meanwhile the rating sat stuck at **3.59★**, and by July 2026 monthly downloads had dropped below **10k**.",
          "Between July and December 2026 I finally sat down and treated it seriously. I read the reviews, fixed the stuff people complained about, updated the store listing, and kept shipping small improvements. Watching every chart turn back around over those six months taught me a lot.",
        ],
        callout: {
          label: "TL;DR",
          text: "No paid ads, no viral gimmick. Replacing the AI with Stockfish, fixing bugs reported in reviews, and showing up consistently pushed daily players **4x higher** and lifted the Play Store rating from **3.59★ to 4.56★** in six months.",
        },
      },
      {
        heading: "The numbers so far",
        paragraphs: [
          "Here is where things stand from August 2023 through December 24, 2026. You can see the early growth, the dip in mid 2026, and the rebound late in the year pretty clearly.",
        ],
        bullets: [
          "**961,673 total device acquisitions**, with 65,564 active installed devices right now.",
          "**July low to December high:** Monthly acquisitions hit **9,884 in July 2026**, then jumped back to **35,593 in the first 24 days of December** (peaking at 2,028 in a single day).",
          "**More than 4x daily players:** Average daily active users went from **1,612 in July to 6,730 in December**. On Dec 24 it peaked at **9,676 DAU and 57,219 MAU** (note that Play Console marks Dec 22 to 24 as preliminary).",
          "**Free store discovery:** Over the last six months the app got 2.45M store impressions, and **Google Play Explore brought in +57.8k acquisitions** in just the last 90 days.",
        ],
        charts: ["chess-acquisitions", "chess-active-users"],
      },
      {
        heading: "What actually made a difference",
        paragraphs: [
          "I didn't try any clever growth hacks. I just stopped ignoring obvious problems and focused on the changes players were asking for.",
          "First, in July, I ==replaced my custom chess AI with Stockfish== and added proper timer modes. People wanted a tougher, fairer game, and that single change did a lot of the heavy lifting to stop the slide.",
          "Then from September through November I started treating Play Store reviews like my task list. When users asked to see captured pieces, rotate the pieces in two player mode, or fix stalemate bugs, I shipped them and replied once the update was live. Seeing people come back and flip old reviews to **5 stars** was honestly the best part of the whole process.",
          "In late November and December I upgraded the board experience, added foldable fullscreen support, cleaned up the settings screen, fixed startup stability, and refreshed the Play Store screenshots. That's when December really took off.",
        ],
        callout: {
          tone: "quote",
          label: "Key lesson",
          text: "Treating Play Store reviews like a real task list turned angry one star feedback into the clearest product roadmap I had.",
        },
      },
      {
        heading: "Retention doubled",
        paragraphs: [
          "Downloads are fun to look at, but retention is what tells you if people actually like the app. Between April and December 2026, ==retention roughly doubled at every mark==.",
          "Twice as many new players are still opening the app days and weeks later. That also explains why Google Play started recommending it more often in Explore without me spending a rupee on ads.",
        ],
        charts: ["chess-retention"],
      },
      {
        heading: "Going from 3.59★ to 4.56★",
        paragraphs: [
          "In both 2024 and 2025 the average rating sat flat at **3.59★**. In 2026 the app received **638 ratings averaging 4.29★** (more than half of every rating it has ever gotten). Across November and December alone, **335 ratings averaged 4.49★**, bringing the official Play Store score up to **4.558★** since Google weights recent feedback higher.",
          "What stood out most in the written reviews wasn't anything fancy. People liked playing offline with their family, customizing the board, getting fast replies when something broke, and **not getting hit with constant ads** after every game.",
        ],
        charts: ["chess-ratings"],
      },
      {
        heading: "A small store listing win",
        paragraphs: [
          "From July to December the store page had **167k visitors and 88.9k install clicks**, which works out to a **53% click through rate**. After updating the screenshots and copy in early December, it started pushing toward 58%.",
          "I also tested one custom store listing. Even though it brought in under 10% of total traffic, it converted better than the default page. Good reminder that even small experiments are worth trying.",
        ],
      },
      {
        heading: "What still needs work",
        paragraphs: [
          "It wasn't all smooth. After the December update, Play Console flagged a small set of startup freezes affecting a handful of users each day. I pushed a quick fix to delay background setup until after the app opens, and I wish I had checked startup performance before the traffic spike happened.",
          "Two other things to keep in mind: old one star reviews still make up 15.7% of the lifetime total because of that quiet year in 2025, and this export only covers global totals. I still want better country level and in app feature tracking so I'm not guessing which screens people use most.",
        ],
      },
      {
        heading: "What I'm taking forward",
        paragraphs: [
          "Working on an app at this scale changed how I think about software. Good code matters, sure, but what actually grew this app was ==listening to users, fixing what frustrated them, and showing up consistently==.",
          "If you want to see the app itself, the screenshots, tech stack, and Play Store link are all on the [Chess Offline: Play 2 Player project page](/projects/chess).",
        ],
      },
    ],
  },
  {
    slug: "year-in-review-2026",
    title: "My Year in Review (2026): Apps Shipped, Milestones & Lessons",
    description:
      "A look back at the apps I shipped, milestones achieved, mistakes made, and what I am building next in 2027.",
    publishedAt: "2026-12-31",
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
    publishedAt: "2026-12-20",
    readingTime: "4 min read",
    tags: ["Next.js", "Performance", "Accessibility"],
    featuredLink: {
      title: "Portfolio (Next.js)",
      description:
        "Open source portfolio built with Next.js 16, React 19, and Tailwind CSS.",
      icon: "/logo.webp",
      href: "https://github.com/shenmareparas/Portfolio_NextJS",
      ctaLabel: "GitHub",
    },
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
          "When I built this site, I didn't want a plain white page just to chase a score. I still wanted a **3D badge** on the About page, **animated backgrounds**, a **live GitHub graph**, and **smooth page transitions**. I just wanted all of it to feel instant and stay easy to use whether you're on a phone, a trackpad, or a keyboard.",
        ],
        callout: {
          label: "The goal",
          text: "Hit ==100/100 across Lighthouse== on both mobile and desktop **without stripping out** the 3D lanyard, shaders, or motion.",
        },
      },
      {
        heading: "Instant first load",
        paragraphs: [
          "Early on, I had a fade animation wrapped around every page that started at zero opacity. It felt great when clicking from Home to Projects, so I didn't notice the problem at first. On a fresh load, though, it hid my name and intro until JavaScript finished waking up.",
          "Fixing it was simpler than I expected. ==The very first screen now shows up immediately==, and the fade only kicks in once you start clicking around inside the site. I also set my fonts to render text right away instead of leaving blank space while they download, and stopped the browser from preloading images that aren't even visible yet.",
        ],
        codeBlocks: [
          {
            filename: "app/template.tsx",
            language: "tsx",
            highlightLines: [3, 7],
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
          "My original gray secondary text looked fine on my monitor in dark mode, yet felt slightly washed out in light mode. I darkened it to ==pass WCAG AA contrast everywhere== and gave each project badge its own light and dark color pair instead of forcing one shade to work on both.",
        ],
        callout: {
          tone: "quote",
          label: "Rule of thumb",
          text: "If a single color has to work on both light and dark backgrounds, it usually ends up mediocre on at least one of them.",
        },
        bullets: [
          "You can get around the whole site with a keyboard, including a quick search palette (Cmd+K or Ctrl+K) that adapts to your device.",
          "When you close a dialog or jump to a page, focus lands on the main content so you aren't stuck tabbing through the navbar again.",
          "Duplicate elements in looping marquees are hidden from screen readers so nobody hears the same item twice.",
          "If you have reduced motion turned on in your system settings, animations calm down automatically.",
        ],
      },
      {
        heading: "Staying maintainable",
        paragraphs: [
          "Getting a good score once is easy. Keeping it there after 150+ commits is the real work. I run formatting, type checks, linting, and React Doctor regularly so small mistakes don't quietly pile up.",
          "At one point the project image gallery got way too big to reason about, so I split it into smaller pieces and cleaned up how gestures and state worked together. That refactor took it to a **100/100 React Doctor score**. I also set Vercel to skip rebuilds whenever a commit only changes docs.",
        ],
      },
      {
        heading: "Lighthouse results",
        paragraphs: [
          "Both mobile and desktop now hit ==100 across Performance, Accessibility, Best Practices, and SEO==, plus **2/2 on Agentic Browsing**.",
        ],
        bullets: [
          "**Mobile:** 1.1 s load (FCP and LCP), 30 ms blocking time, 0 layout shift.",
          "**Desktop:** 0.3 s load (FCP and LCP), 20 ms blocking time, 0 layout shift.",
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
            width: 1808,
            height: 1386,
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
            width: 1808,
            height: 1380,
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
    publishedAt: "2027-01-05",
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

const posts: BlogPost[] = rawPosts.map((post) =>
  post.draft
    ? post
    : { ...post, readingTime: estimateReadingTime(post.sections) },
);

export const publishedPosts = posts.filter((post) => !post.draft);
export const visiblePosts =
  process.env.NODE_ENV === "production" ? publishedPosts : posts;

export function summarizePost({
  slug,
  title,
  description,
  publishedAt,
  readingTime,
  tags,
  draft,
  header,
}: BlogPost): BlogPostSummary {
  return {
    slug,
    title,
    description,
    publishedAt,
    readingTime,
    tags,
    draft,
    header,
  };
}
