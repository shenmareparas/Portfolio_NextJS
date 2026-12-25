# Project Context: Paras Shenmare Portfolio

This document provides a comprehensive overview of the architecture, file layout, design system, and key technical details of the **Paras Shenmare Portfolio** workspace to help developers and AI agents quickly understand the project structure.

---

## Project Overview

This is a modern, high-performance portfolio website built using **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. It features interactive 3D and lightbox showcases, glassmorphic UI cards, SSR-first Core Web Vitals optimization, WCAG AA light/dark contrast compliance, and mobile haptic feedback.

---

## Technology Stack

- **Framework**: Next.js 16.5.1 (App Router, Server & Client Components, `experimental.inlineCss`)
- **Runtime & Package Manager**: Bun 1.5 (with native `bun check`, `bun lint`, and `bun fmt`)
- **UI Library**: React 19.3.1
- **Styling**: Tailwind CSS v4.3.5 + PostCSS
- **Animations & 3D**: Framer Motion v12.43.0 (`LazyMotion` + `domAnimation`) and Three.js (`three@0.188.0`, dynamically imported on `/about`)
- **Haptic Feedback**: `web-haptics` v0.0.6 (provides tactile/vibration triggers on mobile devices)
- **UI Base & Icons**: Radix UI primitives, Lucide React, and Simple Icons (`simple-icons/icons`)
- **Form Handling**: React Hook Form + Zod (`zod/mini` v4.6.7, coupled with Formspree for the contact form)
- **Telemetry**: Vercel Analytics & Speed Insights

---

## Core Folder Structure

```bash
├── .agents/                 # AI Agent instructions, project context, and localized skills
│   ├── AGENTS.md            # Active instructions/rules for AI agents
│   ├── project_context.md   # [This File] High-level codebase documentation
│   └── skills/              # Custom agent skills (react-doctor, web-haptics)
├── app/                     # Next.js App Router routing structure
│   ├── layout.tsx           # Global layout, fonts (display: "swap"), providers, analytics
│   ├── favicon.ico          # Legacy & standard browser tab favicon (32x32)
│   ├── icon.png             # High-resolution PNG app icon (512x512)
│   ├── apple-icon.png       # Apple Touch Icon for iOS/macOS (180x180)
│   ├── page.tsx             # Homepage: Hero, Featured Projects (ProjectSummary), Expertise, Testimonials
│   ├── template.tsx         # Client-navigation-only Framer Motion page transitions (SSR renders at opacity: 1)
│   ├── globals.css          # Core CSS stylesheet (Tailwind CSS v4, light/dark tokens, preloader & defer utilities)
│   ├── robots.ts            # Dynamic robots.txt metadata route
│   ├── sitemap.ts           # Dynamic sitemap.xml indexing pages & projects
│   ├── about/               # About page (Bio, Skills, Experience Timeline, Education, Credentials)
│   ├── contact/             # Contact form page
│   ├── projects/            # Full project list & dynamic [slug] project details page
│   └── qr/                  # Digital QR Business Card / Contact Card
├── components/              # Modular UI components
│   ├── ui/                  # Reusable controls (Button, FoldSend, SwipeToast, Toaster, WarmTooltip + warm-tooltip/, CommandPalette + command-palette/, KeyboardShortcuts, Preloader, Marquee, SimpleIcon, AzureIcon, JavaIcon, CoverflowCarousel + coverflow-carousel/, MasonryGallery, Masonry + masonry/, Lanyard + lanyard/, LogoLoop + logo-loop/)
│   ├── layout/              # Header (Minimalist Spotlight Pill + SSR desktop/mobile navs), modular in-flow Footer + footer/, ClientLayout
│   ├── providers/           # ThemeProvider, NavigationProvider, KeyboardProvider (+ use-global-keyboard-shortcuts.ts)
│   ├── motion/              # Client-navigation-aware FadeIn reveal wrapper
│   ├── home/                # Homepage sections (FeaturedProjects, TechStackLoop, Expertise, Testimonials)
│   ├── projects/            # ProjectCard, ProjectsClient, ProjectLinks & ProjectNavigation (project-detail-parts.tsx)
│   ├── experience/          # ExperienceTimeline
│   ├── contact/             # ContactForm, ContactCard
│   └── about/               # CredentialsSection, CertificationCard, AchievementCard, AboutLanyard, lanyard-textures.ts
├── hooks/                   # Custom React hooks (useCardGridNav, useDraggableMarquee + draggable-marquee-helpers, useMobileHaptics, useScrollLock, useIsWindows, useToast)
├── data/                    # Source of truth for portfolio content & static configuration (projects, skills, tech-logos, etc.)
├── lib/                     # Utilities (`cn` class merger)
├── types/                   # Shared TypeScript interface & type definitions (project, experience, education, profile, skill, testimonial, expertise)
├── next.config.ts           # Inline CSS, optimizePackageImports, security headers, and static asset noindex headers
└── public/                  # Static assets (images, PDFs, documents, icons)
```

---

## Configuration & Data Files (`data/`)

To update or manage portfolio content, edit files in `data/` rather than hardcoding values in page components:

1. **[config.ts](../data/config.ts)**: Global title, SEO keywords, metadata, OpenGraph defaults, dynamic copyright getter, and the Formspree contact form endpoint.
2. **[profile.ts](../data/profile.ts)**: Personal details (name, full name, description/bio blocks, contact email/phone, and resume PDF path).
3. **[projects.ts](../data/projects.ts)**: List of 11 projects conforming to `Project` (`types/project.ts`, with `ProjectSummary` used on homepage cards). Highlights 3 flagship featured projects on the homepage (`featured: true`: _Play Store AI Console_, _Chess Offline: Play 2 Player_, and _Live Wallpaper Engine for macOS_). Supports `galleryLayout: "carousel" | "vertical"` (mobile apps use 3D Coverflow; desktop/macOS/CLI/web console projects such as _Live Wallpaper Engine for macOS_, _Play Store AI Console_, and _NEXU5_ use `MasonryGallery` with a FLIP-zoom `<dialog>` lightbox), standardized cover banners (`image: "/project/<slug>/banner.webp"`), custom social sharing metadata (`share?: ProjectShareInfo`), theme-aware gallery pairs (`GalleryItem = string | { light: string; dark: string }`), and theme-aware `{ light, dark }` `accentColor` shades calibrated to meet `>= 4.70:1` WCAG AA contrast in both themes.
4. **[experience.ts](../data/experience.ts)** & **[education.ts](../data/education.ts)**: Chronological work history, degrees, 13 certifications, and 6 achievements.
5. **[skills.tsx](../data/skills.tsx)**: Tech logos and skill names grouped by language, mobile, web, backend (including Bun and Microsoft Azure), and tools (with `aria-hidden="true"` on decorative SVGs like `AzureIcon` and `JavaIcon`).
6. **[tech-logos.tsx](../data/tech-logos.tsx)**: Vector tech stack entries covering all 32 technologies across Skills & Tools on the About page using `simple-icons/icons` (React, Next.js, Flutter, Android, iOS, TypeScript, Bun, Azure, etc.) rendered in the infinite `<LogoLoop />` showcase with disabled links and site-theme matching.
7. **[socials.tsx](../data/socials.tsx)**: Social media profiles and icons (`simple-icons/icons` + Lucide).
8. **[testimonials.ts](../data/testimonials.ts)**: User reviews and endorsements.
9. **[expertise.ts](../data/expertise.ts)**: Core focus areas rendered as an accessible accordion.

---

## Key UI Features

- **Command Palette & Global Keyboard System**:
  - **Lazy-Loaded Overlays (`components/providers/keyboard-provider.tsx`)**: `CommandPalette` (`⌘K` / `Ctrl+K` / `/`) and `KeyboardShortcutsDialog` (`?`) are dynamically imported via `next/dynamic(..., { ssr: false })` on first open, keeping initial JS payloads minimal while preserving `AnimatePresence` exit transitions.
  - **Scroll/Hover Synchronization (`useCommandPaletteHoverScroll`)**: When scrolling through command list items, pointer coordinates are tracked and evaluated via RAF-throttled `document.elementFromPoint` hit-testing. If an item scrolls away from under the cursor, stale hover highlights are immediately cleared (`selectedIndex` resets to `-1`). Programmatic `scrollIntoView` is strictly gated to keyboard traversal (`navigationMode === "keyboard"`) so mouse wheel and trackpad gestures never trigger jarring scroll adjustments.
  - **Modular Architecture & Programmatic Focus**: Decomposed into `<CommandPaletteHeader />` and custom hooks adhering to React Doctor's < 300 line complexity ceiling. Omits JSX `autoFocus` attributes (`react-doctor/no-autofocus`), instead orchestrating focus programmatically via multi-frame requestAnimationFrame on dialog reveal.
  - **Global Navigation Chords**: Vim-style chords (`g h` Home, `g p` Projects, `g a` About, `g c` Contact), numeric jumps (`1`–`4`), theme toggle (`t`), and scroll-to-top (`r`).
  - **Minimalist Spotlight Pill (`components/layout/header.tsx`)**: Desktop header pill displaying `[ Search... ⌘K ]` on macOS and `[ Search... Ctrl+K ]` on Windows/PC with `aria-keyshortcuts` and `aria-hidden="true"` on the `<kbd>` badge so visible `"Search..."` text matches its accessible name verbatim (WCAG 2.5.3). Hidden on mobile viewports.
  - **SSR-Rendered Navigation Landmarks**: Both `<nav aria-label="Primary">` (desktop) and `<nav aria-label="Mobile">` (mobile bottom tabs) render directly in SSR HTML without `createPortal`, using `prefetch={false}` with `router.prefetch` on hover/focus.
  - **Platform-Aware Form Hints (`components/contact/contact-form.tsx`)**: Uses `zod/mini` for schema validation and adapts textarea shortcut hints across mobile, Windows (`Ctrl+Enter`), and macOS (`⌘+Enter`).
  - **SSR-Safe Platform Detection (`hooks/use-is-windows.ts`)**: `useIsMac`, `useIsMobile`, and `useIsWindows` use `useSyncExternalStore` for flicker-free OS/device detection without hydration flashes.
- **Card Grid Traversal & Spotlight Dimming System**:
  - **`useCardGridNav` Hook (`hooks/use-card-grid-nav.ts`)**: Synchronizes mouse hover and keyboard focus states across project card grids (`/projects` and featured section). When any card is focused or hovered, inactive siblings dim subtly (`opacity: 0.7`, `scale-[0.98]`). No brightness filters are applied, preventing muddy grey discoloration on light-theme white cards.
  - **Stationary Mouse Suppression**: Ignores synthetic `mousemove`/`mouseenter` events dispatched when cards scroll beneath a stationary cursor (>3px physical displacement threshold), ensuring keyboard `Tab` traversal is uninterrupted.
  - **Direct Focus Handoff**: Dismissing the Command Palette or triggering a route chord anchors focus to `<main id="main-content" tabIndex={-1}>` so the next `Tab` lands directly on page content.
- **Infinite LogoLoop Tech Showcase (`components/ui/logo-loop.tsx` & `components/home/tech-stack-loop.tsx`)**:
  - Infinite horizontal tech logo carousel displayed above Featured Projects on the homepage.
  - Implements smooth linear-to-glide velocity physics, optional dragging/flinging, seamless fade masks, hover scaling, and customizable directional travel.
  - Built with decomposed `LogoLoopItem` subcomponents, module-level mathematical helper functions, and `useIsomorphicLayoutEffect` configuration synchronization to satisfy React Doctor complexity and ref-safety rules.
  - Features `disableLinks` mode to display pure interactive badges without unwanted URL navigation, styled to match the portfolio's neutral monochrome color tokens without disruptive brand color clashes or border dividers.
- **Dual Showcase Media System**:
  - **3D Coverflow Carousel (`components/ui/coverflow-carousel.tsx`)**: Interactive 3D phone mockup carousel modeled after the iPhone 18 Pro Max form factor (`19.5:9` aspect ratio, micro-thin borders, brushed titanium frame). Scales dynamically on desktop (`xl:h-[85%]`, `xl:pb-7`, `sizes` `420px`, arrow offset `280px`) and uses a compact `h-[640px] sm:h-[700px] xl:h-auto` stage on mobile.
  - **Masonry Screenshot Gallery & Lightbox (`components/ui/masonry-gallery.tsx` & `components/ui/masonry.tsx`)**: Modular TypeScript port of React Bits `<Masonry />` (`types.ts`, `layout.ts`, `use-masonry-engine.ts`, `use-masonry-drag.ts`, `use-masonry-lightbox.ts`, `masonry-tile.tsx`, `masonry-lightbox.tsx`, `masonry.css`). Configured with `columns={1}`, `radius={18}`, `hoverEffect="lift"`, `focusOnHover`, `captions="none"`, `draggable`, alpha-hugging `filter: drop-shadow(...)` hairlines and hover/tilt/drag elevation, and transparent loaded-image backgrounds (`:has(.masonry__image[data-loaded])`, `overflow: visible`). Uses a native `<dialog open>` FLIP-zoom lightbox with `lucide-react` icons, pre-paint scroll locking, and a Strict Mode duplicate-open guard (`openedRef.current === openId`) to prevent flicker on open.
  - **Editorial In-Flow Footer (`components/layout/footer.tsx` & `components/layout/footer/`)**: Full-width closing footer (`relative z-30 border-t border-border/60 bg-background`) replacing the legacy fixed 64px bar. Includes `FooterCta` (CTA + zero-shift `inline-grid` copy-email cross-fade with `SwipeToast` and haptics), a 4-column utility grid (non-interactive `PS` colophon, `Navigate` with `g`-chord hints and `Resume`, server-trimmed `Selected Work`, and `Connect`), `FooterWordmark` (RAF-throttled CSS mask pointer spotlight), and `FooterMetaBar` (copyright + desktop-only `Back to top`). Renders compact on `/contact` (skips duplicate CTA band) and is omitted on `/qr` and `/projects/[slug]`.
- **Interactive 3D Lanyard Badge (`components/ui/lanyard.tsx` & `components/about/about-lanyard.tsx`)**:
  - Modular Three.js WebGL lanyard (`types.ts`, `shaders.ts`, `geometry.ts`, `physics.ts`, `engine.ts`, `lanyard.css`) lazily loaded via `next/dynamic(..., { ssr: false })` so `three` is isolated to the `/about` chunk.
  - Supports numeric `anchor` (`0..1` viewport fraction) alongside `"left" | "center" | "right"`, drag-to-swing/throw physics, click-to-flip, `prefers-reduced-motion`, offscreen/visibility pausing, and full GPU disposal.
  - Rendered as `absolute top-16 h-[calc(100svh-4rem)]` on mobile (scrolls with the page above `pt-[62svh]` content without address-bar resize flicker) and `lg:fixed lg:top-16 lg:h-[calc(100dvh-4rem)]` full-viewport on desktop (`z-0` behind left-aligned `container mx-auto px-4` content at `relative z-10`, `anchor={0.8}`, `strapLength={0.56}`, `size={0.44}`) with a subtle `Drag · Click to flip` hint.
  - Canvas textures (`components/about/lanyard-textures.ts`) combine the Vision-extracted B&W portrait cutout (`public/paras-portrait.png`), `Futura` `PS` monogram and `@shenmareparas` handle aligned to the slot coordinates, `Software Developer` on the back (`profile.title`), and an embossed repeating `Paras Shenmare` strap with concentric ring separator.
- **Credentials & Recognition Dual-Column System (`components/about/credentials-section.tsx`)**:
  - Balanced 2-column grid displaying 6 initial certifications (with 7 more inside an `inert`-guarded `grid-template-rows` expander) alongside 6 achievements, using direct `simple-icons/icons` imports.
- **Testimonials Carousel & Marquee (`components/home/testimonials.tsx`, `components/ui/marquee.tsx`, & `hooks/use-draggable-marquee.ts`)**:
  - Mobile native snap-scroll carousel (`motion-safe:scroll-smooth`) alongside desktop interactive drag-and-scroll marquee (`draggable`) powered by `useDraggableMarquee` with pointer tracking, velocity momentum gliding, wheel/trackpad horizontal scrubbing, and click debouncing. Features `repeat={2}` with `aria-hidden="true"` and `inert` on the cloned track, Tailwind v4 `bg-linear-to-r`/`bg-linear-to-l` edge fades, SVG `<symbol>` + `<use>` star icons, conditional `AvatarImage`, off-screen `content-visibility: auto`, hover pausing (`pauseOnHover={true}`), and keyboard focus pausing.
- **FoldSend, SwipeToast, & WarmTooltip (React Bits UI)**:
  - **FoldSend (`components/ui/fold-send.tsx` & `fold-send.css`)**: Paper-plane folding submit button used in `ContactForm` (`framer-motion` `m` + `useReducedMotion`). Collapses its surface toward the left (`left: 0; transform-origin: left center`) via GPU-composited `scaleX`, auto-resets both `"Sent"` and `"Try again"` states after `resetDelay={4000}`, and pairs with React 19 `<form action={triggerSend}>`.
  - **SwipeToast (`components/ui/swipe-toast.tsx` & `swipe-toast.css`)**: Replaces the Radix toast UI in `components/ui/toaster.tsx` while keeping the `useToast()` API unchanged. Features vertical swipe-to-dismiss physics, pause-on-hover/focus/hidden burning fuse (`var(--primary)` default, `#22c55e` success, `#ef4444` destructive), desktop bottom-right placement (`--st-bottom-offset: 24px`), and centered mobile positioning (`<= 767px`, `16px` gutters, `--st-bottom-offset: 140px` + safe-area inset) clearing both the bottom tab bar and `GoToTop`.
  - **WarmTooltip (`components/ui/warm-tooltip.tsx` & `warm-tooltip/`)**: Modular tooltip system (`types.ts`, `tooltip-portal.tsx`, `use-warm-tooltip-group.ts`, `warm-tooltip.css`) replacing Radix tooltips in `/contact` socials, `ThemeSwitcher`, and `ContactCard`. Shares one spring-gliding portal across `<WarmTooltipGroup>`, uses SSR-safe `window` guards in `layoutOf()`, and avoids returning raw refs from hooks.
- **Global Link Typography & CSS Isolation**:
  - Global `a { text-decoration: none; }` enforced across the site to eliminate unstyled browser underlines from header links, action buttons, certification cards, and achievement badges, with third-party CSS imports strictly isolated.
- **Haptic Integrations**: `useMobileHaptics` (`hooks/use-mobile-haptics.ts`) wraps `web-haptics` with `useSyncExternalStore` on `(max-width: 768px)`, forwards `WebHapticsOptions`, `HapticInput`, and `TriggerOptions` with stable destructured callbacks, and powers mobile tactile triggers across interactive components and `/qr` (`app/qr/qr-content.tsx`).
- **Dynamic SEO & Sitemaps**: Automated XML sitemap (`app/sitemap.ts`), `robots.ts`, and per-project Open Graph / Twitter `share` metadata (`app/projects/[slug]/page.tsx`).

---

## Building, Quality, & Audits

- **Dev Server**: `bun dev` (runs on `localhost:3000`)
- **Production Build**: `bun run build` (or `bun --bun node_modules/.bin/next build --webpack` when `node` is not installed)
- **Format**: `bun fmt` (`bun fmt --check` to verify, `--staged` for staged files)
- **Type Check**: `bun check` (or `bun run check`; native Bun 1.5 type checker reading `tsconfig.json`)
- **Lint Check**: `bun lint` (or `bun run lint`; native Bun 1.5 linter reading `eslint.config.mjs` — 58 native rules + 28 JS rules from `@next/eslint-plugin-next` and `eslint-config-next`)
- **Pre-Commit Hook**: `.git/hooks/pre-commit` runs `react-doctor --staged --blocking warning`, `bun check`, and `bun lint --staged`
- **React Doctor Audit**: `react-doctor` v0.9.23 maintains a `0`-issue score across changed and full scans (plus optional UI design audits via `design`):

  ```bash
  bun run doctor -- --yes --verbose
  # or in Bun-only environments without node:
  bun --bun node_modules/.bin/react-doctor --yes --verbose
  bun --bun node_modules/.bin/react-doctor design --verbose
  ```

### Architectural Optimization Patterns

- **Immediate Above-the-Fold LCP Delivery**: `app/template.tsx`, `FadeIn`, and `ProjectCard` skip `opacity: 0` on initial SSR (`previousPath === null`) so hero headings and text paint immediately without hydration or animation render delay.
- **Inline Critical CSS & Package Tree-Shaking**: `next.config.ts` enables `experimental.inlineCss: true` (removing render-blocking CSS requests) and `optimizePackageImports` alongside direct `simple-icons/icons` imports.
- **HTTP Security & Indexing Headers (`next.config.ts`)**: Configures `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin`, `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, `Permissions-Policy`, and `Content-Security-Policy: frame-ancestors 'none'`. Also sets `X-Robots-Tag: noindex` on `/favicon.ico` and `/_next/static/:path*` so Googlebot can still crawl icons and build assets for rendering without indexing them (never disallow them in `app/robots.ts`).
- **Image Priority & Bundle Discipline**: Below-the-fold homepage project cards omit `priority`, `/projects` caps `priority` preloads at the first two cards (`index < 2`) and passes trimmed `ProjectSummary[]` payloads from the Server Component, and `/projects/[slug]` lazy-loads `CoverflowCarousel` and `MasonryGallery` via `next/dynamic` per `galleryLayout`.
- **Compositor-Only Preloader & Reduced Motion**: `Preloader` uses pure CSS `@keyframes` (`scaleX` + `opacity`) without JS timers; `<MotionConfig reducedMotion="user">` and targeted `@media (prefers-reduced-motion: reduce)` CSS rules respect user preferences without global `0.01ms` hacks.
- **Off-Screen Layout Deferral & SVG Reuse**: `.defer-offscreen-section` applies `content-visibility: auto; contain-intrinsic-size: auto 560px` to off-screen `Testimonials`, and star icons reuse a single `<symbol>`.
- **WCAG AA Contrast, Mobile Ergonomics & Accessibility Tree Hygiene**: Light (`--muted-foreground: #636363`) and dark (`--muted-foreground: #a3a3a3`) tokens, all 11 theme-aware project accents (`>= 4.70:1`), `aria-hidden="true"` decorative SVGs (`SimpleIconComponent`, `JavaIcon`, `AzureIcon`), distinct `<nav>` landmark labels, `aria-keyshortcuts`, `inert` on collapsed/cloned regions, `text-base` (`16px`) search input sizing to prevent mobile iOS zoom (`CommandPalette`), and `min-h-dvh` viewport sizing on `/qr` ensure full accessibility compliance.
- **Google Fonts Swap & SSR-Safe Hydration**: `Inter` and `JetBrains_Mono` configure `display: "swap"`; client-only checks and OS/media detection use `useSyncExternalStore` with pure state updaters and clean `useEffect` teardowns.
- **Safe-Area Inset Hero Calibration**: Homepage hero calibrates `env(safe-area-inset-bottom, 0px)` offsets and vertical height breakpoints (`@media(max-height:500px)` / `@media(max-height:750px)`).
