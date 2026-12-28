# Project Context: Paras Shenmare Portfolio

Overview of the architecture, file layout, design system, and key technical details of the **Paras Shenmare Portfolio** workspace.

---

## Technology Stack

- **Framework**: Next.js 16.5.3 (App Router, Server & Client Components, `experimental.inlineCss`)
- **Runtime & Package Manager**: Bun 1.5 (`bun check`, `bun lint`, `bun fmt`)
- **UI & Styling**: React 19.3.1, Tailwind CSS v4.3.5 + PostCSS, Radix UI primitives (`avatar`, `label`, `slot`)
- **Animations & 3D**: Framer Motion 12 (`LazyMotion` + `domAnimation`) and Three.js (`three@0.188.0`, dynamically imported on `/about` and `/qr`)
- **Forms & Validation**: React Hook Form + Zod (`zod/mini` v4, Formspree backend)
- **Icons & Haptics**: Lucide React, Simple Icons (`simple-icons/icons`), `web-haptics`
- **Telemetry**: Vercel Analytics & Speed Insights

---

## Folder Structure

```text
├── .agents/                 # AI agent rules (AGENTS.md), context (this file), and skills (react-doctor, web-haptics)
├── app/                     # Next.js App Router pages, API routes, metadata routes, icons, and globals.css
│   ├── about/               # Bio, Skills, Experience, Education, Credentials, 3D Lanyard
│   ├── api/                 # Server Route Handlers (`github-contributions`)
│   ├── blog/                # Blog index & dynamic SSG [slug] post pages
│   ├── contact/             # Formspree contact form & social links
│   ├── projects/            # Project index & dynamic [slug] detail pages
│   └── qr/                  # Digital QR business card with 3D Lanyard
├── components/
│   ├── ui/                  # Reusable primitives & custom widgets (Button, FoldSend, SwipeToast, Toaster, WarmTooltip, CommandPalette, KeyboardShortcutsDialog, Preloader, ScrollHint, Marquee, SimpleIcon, AzureIcon, JavaIcon, CoverflowCarousel, MasonryGallery, Masonry, Lanyard, Beams, GradientASCII, LogoLoop)
│   ├── blog/                # BlogIndexClient, BlogCard, BlogListRow, BlogPostHeader, BlogReadingProgress, BlogCopyLink, BlogToc, BlogCodeBlock (+ highlighter), blog-inline-text
│   ├── layout/              # Header, in-flow Footer (+ footer/), ClientLayout
│   ├── providers/           # ThemeProvider, NavigationProvider, KeyboardProvider, SmoothScrollProvider
│   ├── motion/              # Client-navigation-aware FadeIn
│   ├── home/                # FeaturedProjects, TechStackLoop, Expertise, GitHubActivity (`github-activity/`), Testimonials
│   ├── projects/            # ProjectsClient, ProjectsToolbar, ProjectShowcaseCard, ProjectListRow, ProjectDetailSidebar, project-detail-parts, ProjectNavLink
│   ├── experience/          # ExperienceTimeline
│   ├── contact/             # ContactForm, ContactFormStatus, ContactQuickLinks, ContactMosaicPanel (Beams + testimonials)
│   └── about/               # CredentialsSection, CertificationCard, AchievementCard, AboutLanyard, lanyard-textures
├── hooks/                   # useCardGridNav, useDraggableMarquee, useMobileHaptics, useScrollLock, useIsWindows, useToast
├── data/                    # Source of truth for content (config, contact, profile, projects, experience, education, skills, tech-logos, socials, testimonials, expertise)
├── lib/                     # Utilities (`cn`), clipboard helper (`clipboard.ts`), project filters (`project-filters.ts`), GitHub contribution fetcher (`github-contributions.ts`), and shared mobile haptics singleton (`haptics.ts`)
├── types/                   # Shared TypeScript interfaces and types (including `github.ts`)
├── next.config.ts           # Inline CSS, optimizePackageImports, security & X-Robots-Tag headers
└── public/                  # Static assets, project screenshots, portrait cutouts, and resume PDF
```

---

## Data Files (`data/`)

Update portfolio content in `data/` rather than hardcoding in page components:

1. **[config.ts](../data/config.ts)** & **[contact.ts](../data/contact.ts)**: Site title, SEO keywords, metadata, OpenGraph defaults, dynamic copyright, Formspree endpoint, and contact page copy/limits.
2. **[profile.ts](../data/profile.ts)**: Name, bio blocks, email/phone, and resume PDF path.
3. **[projects.ts](../data/projects.ts)**: 11 projects (`featured: true` selects 3 projects for the homepage `FeaturedProjects` section; no `role` or `timeline` fields). Supports `galleryLayout: "carousel" | "vertical"` (3D Coverflow for mobile; `MasonryGallery` with FLIP-zoom `<dialog>` lightbox for desktop/web), `image: "/project/<slug>/banner.webp"`, `share?: ProjectShareInfo`, theme-aware `GalleryItem`, per-screenshot `galleryMeta?: GalleryItemMeta[]` (`alt`, optional `title`) across all 11 projects, and `{ light, dark }` `accentColor` shades (`>= 4.70:1` WCAG AA contrast).
4. **[experience.ts](../data/experience.ts)** & **[education.ts](../data/education.ts)**: Work history, degrees, certifications, and achievements.
5. **[skills.tsx](../data/skills.tsx)** & **[tech-logos.tsx](../data/tech-logos.tsx)**: Categorized skills and 32 vector logos (`simple-icons/icons`) with official `hoverColor` brand colors for `<LogoLoop />`.
6. **[socials.tsx](../data/socials.tsx)**, **[testimonials.ts](../data/testimonials.ts)**, **[expertise.ts](../data/expertise.ts)**: Social links (with optional `handle`), endorsements, and focus areas.

---

## Key UI Systems

- **Command Palette & Keyboard Navigation**: `CommandPalette` (`⌘K` / `Ctrl+K` / `/`) and `KeyboardShortcutsDialog` (`?`) are lazy-loaded via `next/dynamic(..., { ssr: false })`. The frosted-glass command palette (`components/ui/command-palette.tsx` + `components/ui/command-palette/`) uses a fixed `h-[min(72vh,580px)]` layout with `[scrollbar-gutter:stable]` and non-blur sticky category headers to avoid flicker when switching `All` / `Navigation` / `Projects` / `Blog` / `Actions` tabs, shows live counts, real project logos (`object-contain p-1.5` for `.svg`, `object-cover` for raster, eager/sync decode), blog gradient swatches, `<mark>` query match highlighting, WAI-ARIA combobox controls, empty-state recovery, and contextual footer action verbs. Global shortcuts support Vim chords (`g h`, `g p`, `g a`, `g c`), numeric jumps (`1`–`4`), theme toggle (`t`), and scroll-to-top (`r`).
- **Projects Index & Showcase Cards (`components/projects/` & `lib/project-filters.ts`)**: Shared `ProjectShowcaseCard` powers both `/projects` grid mode and homepage `FeaturedProjects` (flexible full-bleed cover with frosted app logo tile, wrapping title, 2-line description, max 4 accented tags with `+N` overflow, no timeline pill, and no sibling hover dimming). `/projects` adds `ProjectsToolbar` (search, `Default order` / `Title A–Z` sort, `All` / `Mobile` / `Web & AI` / `Desktop & Tools` category pills with counts, and `Grid` / `List` toggle) and an open, unboxed `ProjectListRow` index view with hairline dividers and fixed aligned columns (`Logo | Project | Stack | Arrow`). Return navigation from `/projects/[slug]` restores scroll to `id={project.slug}` and checks `getGlobalKeyboardNav()` for focus handoff.
- **Showcase Media**:
  - `CoverflowCarousel` (`components/ui/coverflow-carousel.tsx` + `coverflow-carousel/`: `carousel-reducer.ts`, `use-carousel-drag.ts`, `carousel-card.tsx`, `carousel-controls.tsx`): Overhauled 3D phone mockup carousel (`1320/2868` aspect ratio) for mobile projects with live pointer/touch drag physics (horizontal/vertical axis lock, velocity flick, click suppression), compositor-only 3D transforms (no `filter: blur`), unclipped `overflow-x-clip` stage shadows (softened for light mode), pure CSS `dark:` crossfade for zero-flicker/zero-hydration-mismatch themed screenshots, `loading="eager"` without `priority` on active slides to avoid unused preload warnings, clean non-wrapping side-by-side transition for 2-slide galleries, window-scoped `ArrowLeft`/`ArrowRight` navigation (guarding modifiers, dialogs, and inputs), `lastStepAtRef` auto-advance race guard, and a symmetric 3-row dock (animated caption + `N / Total`, `<` dots `>`, `Pause/Play` + optional theme toggle) with 40–44px mobile touch targets.
  - `MasonryGallery` / `Masonry`: Single-column draggable gallery (`hoverEffect="lift"`, `focusOnHover`, alpha-hugging `filter: drop-shadow(...)`, native `<dialog open>` FLIP-zoom lightbox).
  - `LogoLoop` & `Testimonials` marquee: Drag/momentum/wheel scrubbing with `repeat={2}`, `inert` clone track, off-screen `content-visibility: auto`, and reduced-motion support. `LogoLoop` supports temporary click/tap highlighting (`data-selected`, `2200ms` timeout, toggle off on repeat click, immediate dismiss on `window.scrollY` change) with `:hover` styles scoped to `@media (hover: hover) and (pointer: fine)` so touch taps never stick.
- **Interactive 3D Lanyard (`components/ui/lanyard.tsx` & `components/about/about-lanyard.tsx`)**: Modular Three.js WebGL badge lazy-loaded on `/about` and `/qr`, layered at `z-20` above `z-10` content with drag-to-swing/click-to-flip physics. Back texture (`components/about/lanyard-textures.ts`) shows the monogram watermark, phone, and email. `/qr` locks its outer wrapper, hero spacer, `<main>`, and lanyard container to `svh` (`min-h-svh` / `h-[100svh]`, `w-full`) to prevent mobile browser-bar resize flicker during scroll.
- **Blog (`/blog`, `/blog/[slug]`, `components/blog/`)**: Statically generated from `data/posts.ts` with `draft` filtering, a `Grid` / `List` view toggle (`BlogCard` featured + grid vs open hairline `BlogListRow` with gradient cover swatches and aligned `Article | Topics | Published` columns), `horizon` WebGL2 `GradientASCII` headers with staggered client-nav entrance transitions, `BlogReadingProgress`, `BlogCopyLink`, sticky `BlogToc` (`translate3d` active indicator + `requestAnimationFrame` scroll-spy locked during click scroll), zero-dependency syntax-highlighted `BlogCodeBlock`, safe `renderBlogInlineText`, `MasonryGallery` screenshot lightboxes (`itemMeta`), and `ProjectNavLink` (`truncate={false}`).
- **Project Navigation (`components/projects/project-nav-link.tsx`)**: Direct `"use client"` Next.js `<Link>` wrapper with `useMobileHaptics()` and optional `truncate` prop (default `true`; `false` on blog posts) used inside semantic `<nav>` elements.
- **Editorial Footer (`components/layout/footer.tsx` & `footer/`)**: Full-width in-flow footer with copy-email CTA (`FooterCta`), 4-column utility grid, pointer-spotlight `FooterWordmark`, and `FooterMetaBar`. Compact on `/contact`; omitted on `/qr` and `/projects/[slug]`.
- **Contact Split Layout & `<Beams />` (`components/contact/` & `components/ui/beams/`)**: Full-width `lg:col-span-5` / `lg:col-span-7` split pairing `ContactForm` (`noValidate`, `_gotcha` honeypot, `ContactFormStatus`, `FoldSend`) and `ContactQuickLinks` with a lazy-loaded WebGL2 `Beams` panel (`beams.tsx`, `beams-engine.ts`, `beams-shaders.ts`, `beams.css`) and auto-scrolling, swipeable testimonial carousel. `Beams` keeps `color="#ffffff"` in both themes (`lightMode={isLight}` converts luminance into soft ink in light mode). Carousel auto-advance uses an eased `scaleX` progress bar (`onAnimationEnd` + `animationPlayState: "paused"` on hover/focus/touch) and supports horizontal touch swipes (`useEffect` passive listeners, `touch-pan-y`, `48px` threshold with vertical-scroll guard, direction-aware slide transitions, and haptics).
- **Custom Feedback & Tooltips**:
  - **FoldSend (`components/ui/fold-send.tsx`)**: Paper-plane folding submit button in `ContactForm` using `scaleX` (`radius={12}`).
  - **SwipeToast (`components/ui/swipe-toast.tsx`)**: Replaced the removed Radix toast UI (`components/ui/toast.tsx` and `@radix-ui/react-toast`) in `components/ui/toaster.tsx` while keeping `useToast()` unchanged (`ToastVariant` and `ToasterToast` inlined in `hooks/use-toast.ts`).
  - **WarmTooltip (`components/ui/warm-tooltip.tsx`)**: Replaced the removed Radix tooltip UI (`components/ui/tooltip.tsx` and `@radix-ui/react-tooltip`) with a shared spring-gliding portal across `<WarmTooltipGroup>`.
- **ScrollHint & Navbar Polish**: `components/ui/scroll-hint.tsx` provides a consistent bottom scroll cue across `/` (`#tech-stack`), `/blog/[slug]` (`#blog-article-content`), and `/qr` (`#qr-more-links`), anchored at `calc(1.5rem + env(safe-area-inset-bottom, 0px))` on mobile and `1.5rem` on desktop. Clicking triggers a light haptic and `useSmoothScroll().scrollToTarget()` (`components/providers/smooth-scroll-provider.tsx`) using an eased Lenis scroll (`duration: 1.1`) that honors each target's CSS `scroll-margin-top` for navbar clearance. `ThemeSwitcher` swaps `<Sun />` and `<Moon />` instantaneously via `dark:` classes, and the navbar search `<kbd>` uses a pre-paint `html[data-os="mac"]` script in `app/layout.tsx` to avoid a `Ctrl+K` to `⌘K` hydration flash.
- **Haptics**: `useMobileHaptics` wraps `web-haptics` via the shared singleton in `lib/haptics.ts` (touch/mobile guarded, `35ms` burst dedupe, Android `selection` calibration).
- **GitHub Activity (`components/home/github-activity/` & `app/api/github-contributions/route.ts`)**: Unboxed, full-width HiDPI `<canvas>` 53-week contribution grid (full year across all viewports with no horizontal scrolling) mounted between `<Expertise />` and `<Testimonials />` on `/`. Server-side `lib/github-contributions.ts` reads the handle from `data/socials.tsx` and supports optional `GITHUB_TOKEN` GraphQL fetching with automatic zero-token public HTML fallback (`revalidate = 3600`, `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`). Fetches early via `rootMargin: "300px"`, triggers the diagonal wave animation on scroll-in (`threshold: 0.25`), disables tooltips on touch devices, right-aligns the `LESS ... MORE` legend, and stacks the `Replay` / streaks + active days / `GitHub` footer bar as 2 rows on mobile and 1 row on desktop.

---

## Commands & Checks

- `bun dev` — Start local dev server (`localhost:3000`)
- `bun run build` — Production build (`next build --webpack`)
- `bun fmt` — Format code (`--check`, `--staged`)
- `bun check` — Native Bun type check (`tsconfig.json`)
- `bun lint` — Native Bun lint (`eslint.config.mjs`)
- `bun run doctor -- --yes --verbose` — React Doctor audit (enforced in `.git/hooks/pre-commit`)
