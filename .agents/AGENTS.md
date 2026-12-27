# Agent Guidelines & Rules

Development guidelines, constraints, and conventions for AI agents working on the **Paras Shenmare Portfolio** codebase.

## Stack & Constraints

1. **Framework**: Next.js 16 (App Router), React 19, TypeScript, and Bun.
2. **Styling**: Tailwind CSS v4 (CSS variables and utility classes; avoid Tailwind v3 config patterns). Light `--muted-foreground` is `#636363` and dark is `#a3a3a3`; avoid low-opacity modifiers on readable text so WCAG AA `>= 4.5:1` contrast holds.
   - **Corner Radius Scale**: Use `rounded-xl` (12px) for primary cards, panels, dialogs, buttons, inputs, textareas, focus rings, and masonry items (`radius={12}`); `rounded-lg` (8px) for nested 32–36px icon tiles; `rounded-md` (6px) for micro badges/`<kbd>`; and `rounded-full` for circles, pills, and progress tracks.
3. **Animations**: Always import `m`, `AnimatePresence`, and hooks from `framer-motion` (never `motion/react`) for `<LazyMotion strict>` compatibility. Reuse `lucide-react` rather than installing extra icon packages.
4. **Haptics**: Use `@/hooks/use-mobile-haptics` in Client Components (including direct client link wrappers like `ProjectNavLink` rather than nesting `<Button asChild>` + `<HapticSlot>` around Next.js `<Link>`), `HapticSlot` (`@/components/ui/haptic-slot`) for standalone Server Component `<Button asChild>` links, and `triggerMobileHaptic()` in imperative engines. Refer to [web-haptics SKILL.md](skills/web-haptics/SKILL.md).
5. **UI Components**: Build on Shadcn/Radix primitives in `components/ui/`. Do not reintroduce removed Radix toast/tooltip files (`components/ui/toast.tsx`, `components/ui/tooltip.tsx`).
6. **Code Health**: Follow [react-doctor SKILL.md](skills/react-doctor/SKILL.md). Keep components concise (< 300 lines) and verify with `bun fmt`, `bun check`, `bun lint`, and `bun run doctor`.

## Data & Types

- Do NOT hardcode personal details, experience, education, or project lists in page components — always read from `data/`.
- Keep shared TypeScript interfaces and types in `types/` (`ProjectSummary`, `ProjectShareInfo`, `ExpertiseItem`, `BlogPost`, `BlogHeaderConfig`, etc.).
- Blog conventions in [posts.ts](../data/posts.ts):
  - Avoid em dashes (`—`) and hyphens (`-`) in blog descriptions and prose; keep hyphens only in slugs, dates, chart IDs, file paths, and code snippets.
  - `draft?: boolean` controls the `Draft` badge and excludes unpublished posts from `app/sitemap.ts`.
  - Optional `header?: BlogHeaderConfig` configures each post's `GradientASCII` hero (`shape`, `colors`, `characters`, `variation`).
  - Optional `brief?: BlogPostBrief` (`angle`, `cover`, `visuals`) renders inside `/blog/[slug]` only while `draft` is `true`; `/blog` renders a featured hero card + 2-column grid with live search, sort (`Newest first`, `Oldest first`, `Shortest read`), and topic filter pills with counts (`BlogIndexClient` + `BlogCard`, sorted newest-first, receiving trimmed `BlogPostSummary[]` from the Server Component). Each `BlogCard` renders its `<h2>` title inside a CSS gradient poster cover derived from `header.colors` with a dot-grid texture, contrast scrim, `Latest`/`Draft` badge, and reading time pill, while the card body shows the date, description, `ArrowUpRight`, and accented tag pills.
  - `BlogSection` supports optional `codeBlocks` (zero-dependency theme-aware tokenizer with shell command highlighting via `tokenizeShellCode` and `tokenizeCodeLines` in `components/blog/blog-code-highlight.ts`, plus `CodeBlockHeader`, `CodeCopyButton`, and `CodeLine` in `blog-code-block.tsx` with `showLineNumbers`, `highlightLines`, and word-wrap toggle), inline `**bold**`/code/safe links/auto `<kbd>` shortcuts with symbol mapping (`⌘`, `⌥`, `⇧`, `↵`) in `blog-inline-text.tsx`, optional `charts?: BlogChartId[]` rendered via un-boxed interactive `ChessAnalyticsChart` components (`components/blog/chess-charts/`, backed by `data/chess-analytics.ts`, using Chess's emerald accent `#227A51` / `#2EA66E`, mobile-stacked layouts, horizontal touch scrubbing with `touch-pan-y` and sticky selection + `Reset`, hover-only bar highlights without `cursor-crosshair` on bars, and sparse milestone labels in `active-users-chart.tsx` to avoid overlap), and `images` (`BlogImage.src: GalleryItem`, supporting `{ light, dark }`) rendered individually via lazy-loaded `MasonryGallery` with `captions="none"` and a centered `<figcaption>` below each screenshot.
  - `BlogPost` supports optional `featuredProjectSlug?: string` rendered via un-boxed `BlogProjectCard` (`components/blog/blog-project-card.tsx`: app icon, title, single-line description, `Project` link, and `Google Play` pill CTA). Published posts automatically compute `readingTime` at 200 WPM via `estimateReadingTime` (`lib/blog-reading-time.ts`); drafts keep their manual estimate.
  - `BlogPostHeader` renders `<GradientASCII />` with `speed={1.5}`, `flicker={0.2}`, `scale={1.8}`, `intro={true}`, and a `0.4s` wrapper transition; `INTRO_SECONDS` is `1.1` in `components/ui/gradient-ascii/gradient-ascii-shaders.ts`.
  - `MasonryGallery` sets `revealOnScroll={false}`, `hoverEffect="none"`, and `focusOnHover={false}` (no scroll slide-up, hover zoom, or dimming); `.masonry__image` applies `border-radius: var(--masonry-radius, 12px)` directly so sharp-cornered images stay rounded when `.masonry__media` switches to `overflow: visible`.
  - `/blog/[slug]` includes `BlogReadingProgress`, `BlogCopyLink`, sticky `BlogToc` (CSS `translate3d` indicator + `requestAnimationFrame` scroll-spy locked during click scroll; keep active items free of `font-medium` and `translate-x-*` shifts so wrapped headings do not reflow or misalign), and `ProjectNavLink` with `truncate={false}` so full titles wrap cleanly.
  - Copy feedback across `BlogCopyLink`, `BlogCodeBlock`, `FooterCta`, and `ContactQuickLinks` shares `CopyCheckmark` and `COPY_EASE` (`components/ui/copy-checkmark.tsx`); inline copy buttons omit redundant success toasts (keeping error toasts for failures), and `ContactQuickLinks` applies neutral hover classes only when `!copied` so emerald feedback stays visible while hovering.
  - `CommandPalette` groups results under `Navigation`, `Projects`, `Blog`, and `Actions`, includes `Blog` posts from `data/posts.ts`, reads social URLs/handles from `data/socials.tsx`, and provides `Copy Current Page Link` via `copyText` (palette actions keep toasts because the modal closes on select).
  - Keep `html, body { overflow-x: clip; }` (not `overflow-x: hidden`) in `app/globals.css` so `position: sticky` works on the blog `Contents` sidebar.
  - In `components/layout/header.tsx`, only intercept clicks to scroll to top when `pathname === item.href` (`isCurrentPage`), so clicking `Blog` or `Projects` on nested detail pages navigates back to the index.
  - On mobile (`<= 767px`), `Masonry` lightbox prev/next arrows sit centered at the bottom with `env(safe-area-inset-bottom, 0px)` clearance (`components/ui/masonry.css`).
- Project conventions in [projects.ts](../data/projects.ts):
  - `featured?: boolean` controls the 3 homepage featured cards; pass trimmed `ProjectSummary[]` from Server Components.
  - `image: "/project/<slug>/banner.webp"`, `galleryLayout: "carousel" | "vertical"`, theme-aware `GalleryItem`, and `{ light, dark }` `accentColor` (`>= 4.70:1` WCAG AA).
  - Crop window screenshots flush to the frame so light/dark themes share clean alpha-hugging `filter: drop-shadow(...)` elevation.
- Favicons/app icons use Next.js metadata files (`app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`) plus fallback `public/favicon.ico`.
- Keep standalone SVG icons (`AntigravityIcon`, `AzureIcon`, `JavaIcon`, `VscodeIcon`) in `components/ui/` for Fast Refresh compliance, and mark decorative SVGs `aria-hidden="true"`.

## Key Commands

- `bun dev` — Dev server
- `bun run build` — Production build (`next build --webpack`)
- `bun fmt` — Format (`--check`, `--staged`)
- `bun check` — Type check (`tsconfig.json`)
- `bun lint` — Lint (`eslint.config.mjs`)
- `bun run doctor -- --yes --verbose` — React Doctor audit

## Performance, Accessibility & Quality Rules

1. **Compositor-Only Animations**: Never animate layout properties (`height`, `width`, `top`, `left`). Use `scaleX`/`scaleY` or CSS Grid (`grid-template-rows: 0fr -> 1fr`). Avoid `transition-all` — specify targeted transition properties.
2. **Dynamic `willChange` & Module Constants**: Only apply `willChange: "transform"` during active interaction. Hoist static style objects to module scope.
3. **Zero SSR `opacity: 0` on Hero/Reveal Wrappers**: Keep above-the-fold content visible on initial SSR commit; `app/template.tsx`, `FadeIn`, and `ProjectCard` gate entrance animations on `previousPath !== null`.
4. **Fonts & Image Priority**: Specify `display: "swap"` on `next/font/google`. Omit `priority` on below-the-fold homepage cards; cap `/projects` `priority` at `index < 2`.
5. **Clean Effects & Pure Updaters**: Return cleanups for every timer, RAF handle, and DOM listener in `useEffect`. Never call `setState` synchronously inside `useEffect` to mirror state, and never mutate refs during render.
6. **SSR-Safe Client Checks**: Use `useSyncExternalStore` (not `useState` + `useEffect`) for mount flags, media queries, and OS detection (`useIsMac`, `useIsWindows`, `useIsMobile`).
7. **Coordinated State & Decomposition**: Use `useReducer` when multiple interrelated states transition together, and extract complex gesture/pointer engines into dedicated hooks under 300 lines.
8. **Touch & Keyboard Ergonomics**: Debounce synthetic mouse events after touch gestures (`< 700ms` guard). Give `focusedIndex` precedence over `hoveredIndex` with a pointer movement threshold (`> 2px`). Anchor focus to `<main id="main-content" tabIndex={-1}>` after closing modals or triggering route chords.
9. **Accessible Semantics**: Never attach click/key/drag handlers as JSX props on static elements (register drag listeners in `useEffect`). Keep `<input>` font sizes `>= 16px` on mobile, pair `aria-expanded`/`aria-controls` with `inert` on collapsed disclosures, use `aria-keyshortcuts` + `aria-hidden="true"` on shortcut `<kbd>` badges, and scope `PortraitLock` to touch devices.
10. **Global Link Styling & `<Button asChild>`**: Enforce `a { text-decoration: none; }` globally and avoid importing third-party CSS that pollutes base anchors. Always use `<Button asChild>` rather than nesting `<Button>` inside `<Link>`.
11. **Zod 4 (`zod/mini`)**: Use top-level format builders (`z.email()`, `z.uuid()`, `z.iso.date()`) instead of chained methods on `z.string()`.
12. **Lazy-Loaded Heavy UI**: Keep `CommandPalette`, `KeyboardShortcutsDialog`, `CoverflowCarousel`, `MasonryGallery`, `Lanyard`, `Beams`, and `GradientASCII` loaded via `next/dynamic(..., { ssr: false })`.

- When using `<Beams />` in `lightMode`, always keep `color="#ffffff"` so the shader's luminance drives `uInk` properly (dark `color` crushes beam alpha).
- On `/qr` and `/blog/[slug]`, keep full-screen hero layouts matched on `svh` (`min-h-svh` / `h-[100svh]`, `w-full` not `w-screen`) and clear the fixed mobile bottom nav with `env(safe-area-inset-bottom,0px)` so mobile browser-chrome collapse/expand never causes jitter or hides cues.
- Back links on `/projects/[slug]` and `/blog/[slug]` share the minimal inline style (`group inline-flex w-fit items-center gap-2 rounded-md`, arrow slide on hover, `underline-offset-4 group-hover:underline`) without boxed pill chrome.
- Avoid mount-time forced reflows: guard redundant inline style resets before layout reads in `LogoLoop` (`components/ui/logo-loop/engine.ts`) and defer initial marquee measurement to `ResizeObserver` in `useDraggableMarquee` (`hooks/use-draggable-marquee.ts`). In `useDraggableMarquee`, reuse pending `requestAnimationFrame` handles in `wake()` (clearing `rafId = 0` in `frame()`), stop momentum immediately on `pointerdown`, and re-anchor `dragStartOffset`/`dragStartX`/`dragStartY` when crossing `DRAG_THRESHOLD` so fast scroll/drag never flickers or snaps back.
- `FooterWordmark` uses `container-type: inline-size` with `clamp(0.75rem, 9.4cqi, 9.5rem)` so the full wordmark never clips on narrow viewports. Keep the footer in the primary sans-serif font (no `font-mono` on headings, chord `<kbd>` hints, or the copy email button).
- `FoldSend` animates its surface with compositor-only `clip-path: inset(... round ...)` so corners stay crisp when collapsed and `"Sent"` / `"Try again"` expand cleanly to full button width.
- `AboutLanyard` preloads the Three.js chunk in parallel with cached `640×900` WebP canvas textures (`FACE_WIDTH = 640`, `SAMPLES = 48`), uses `w-full` (not `w-screen`) to avoid scrollbar-width overflow, and anchors at `0.85` on desktop with `lg:w-[68%] xl:w-[66%]` content clearance on `/about`. `app/template.tsx` skips the wrapper `transform`/`opacity` transition on `/about` so the WebGL lanyard canvas mounts in its final compositor layer and `lg:fixed` keeps viewport-relative positioning on mobile and desktop.
- `GitHubActivity` (`components/home/github-activity/`) renders an unboxed, full-width HiDPI `<canvas>` 53-week grid (full year on all viewports, no horizontal scroll) between `<Expertise />` and `<Testimonials />` on `/`. It reads the GitHub handle/URL from `data/socials.tsx`, fetches `/api/github-contributions` (optional `GITHUB_TOKEN` GraphQL with zero-token public HTML fallback, cached `revalidate = 3600`) early via `rootMargin: "300px"`, and triggers the diagonal wave animation only when scrolled into view (`threshold: 0.25`) or replayed via `replayKey` (theme changes redraw immediately without replaying). Ignore `pointerType === "touch"` for hover tooltips (desktop hover only), align the `LESS ... MORE` legend bottom-right, keep the metadata bar 2 rows on mobile / 1 row on desktop (`Replay` left, streaks + active days center, `GitHub` right), and reuse `WarmTooltip` (`useWarmTooltipGroup` + `WarmTooltipPortal`) via a zero-size anchor `<span>` (`lastAnchor` cached in `use-warm-tooltip-group.ts` for accurate swap direction).
- `techLogos` (`data/tech-logos.tsx`) passes official brand `hoverColor` values to `LogoLoop` (using `` `#${icon.hex}` `` for `simple-icons`) while omitting `hoverColor` on monochrome icons (`Next.js`, `Bun`, `Cursor`) so they adapt to `var(--foreground)` in light and dark modes.

1. **Off-Screen Deferral & Reduced Motion**: Apply `.defer-offscreen-section` to heavy below-the-fold sections, cap `Marquee` at `repeat={2}` with `inert` on the clone, and scope `@media (prefers-reduced-motion: reduce)` per animation.
2. **Next.js & Vercel Config**: Maintain `experimental.inlineCss: true`, `images.minimumCacheTTL: 2678400` (31 days), immutable `Cache-Control` headers on `/project/:path*`, security headers, and `X-Robots-Tag: noindex` on `/favicon.ico` and `/_next/static/:path*` in `next.config.ts`. Keep `vercel.json` `ignoreCommand` to skip rebuilds on docs/agent-only commits (`*.md`, `.agents/**`). Keep canonical URLs consistent across `app/layout.tsx`, routes, and `app/sitemap.ts`.
