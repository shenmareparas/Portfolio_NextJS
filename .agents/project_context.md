# Paras Shenmare portfolio

Use this map to find where a change belongs. [Agent guidelines](AGENTS.md) cover implementation conventions. The [README](../README.md) covers local setup and content editing. Check [package.json](../package.json) and [bun.lock](../bun.lock) for dependency versions.

## Rendering and data flow

Next.js App Router pages select data on the server. Pass small, serializable records to interactive React components. Importing full content collections into a client module can ship article bodies, drafts and gallery metadata to the browser.

| Entry point                                                 | Data and rendering                                                                                                                                                                                                        |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Root layout](../app/layout.tsx)                            | Sets metadata, fonts, theme, motion, navigation, smooth scrolling and keyboard providers. Passes featured titles, slugs and the total project count to [SiteShell](../components/layout/site-shell.tsx).                  |
| [Home](../app/page.tsx)                                     | Renders featured projects, skills, expertise, GitHub activity and testimonials. The featured list and footer use the same selection.                                                                                      |
| [Project index](../app/projects/page.tsx)                   | Passes `projectIndex` to `ProjectsClient`. [Project filters](../lib/project-filters.ts) read explicit categories. The grid and list share [project styles](../components/projects/project-styles.ts).                     |
| [Project detail](../app/projects/[slug]/page.tsx)           | Uses a full project record for the sidebar, links and adjacent projects. The selected gallery receives the images and corresponding metadata.                                                                             |
| [Blog index](../app/blog/page.tsx)                          | Maps `visiblePosts` through `summarizePost`. `BlogIndexClient` handles search, sorting, topics and grid or list view. Both views use [cover colors](../components/blog/cover-colors.ts).                                  |
| [Article](../app/blog/[slug]/page.tsx)                      | Selects the article and adjacent posts from `visiblePosts`. Passes a summary to `BlogPostHeader`. Renders sections, code samples, charts, screenshots and optional linked projects.                                       |
| [About](../app/about/page.tsx) and [QR](../app/qr/page.tsx) | `AboutLanyard` and [DigitalBusinessCard](../app/qr/digital-business-card.tsx) share [DeveloperBadge](../components/about/developer-badge.tsx). The QR page also provides contact actions and a downloadable vCard.        |
| [Contact](../app/contact/page.tsx)                          | Combines `ContactForm`, `ContactQuickLinks` and [TestimonialCarousel](../components/contact/testimonial-carousel.tsx). The form uses React Hook Form, Zod and Formspree. The carousel uses a lazy WebGL beams background. |

`SiteShell` owns the skip link and focusable `#main-content`. The QR page omits the header, back-to-top control and footer. Project detail pages also omit the footer. [The route template](../app/template.tsx) controls page transitions.

## Publishing and search

- [Projects](../data/projects.ts) exports full records, `projectIndex` and `featuredProjects`. The featured selection takes up to three flagged projects in source order. If none are flagged, it takes the first three projects.
- [Posts](../data/posts.ts) exports `publishedPosts` and `visiblePosts`. Production uses published posts for the blog, article routes, previews and search. Local development also displays drafts. The [sitemap](../app/sitemap.ts) always uses published posts. Keep unpublished material out of public assets.
- [GET /api/command-index](../app/api/command-index/route.ts) is generated at build time. [CommandIndex](../types/command-index.ts) defines the fields for project and article search. [KeyboardProvider](../components/providers/keyboard-provider.tsx) requests the index when the palette first opens, alongside the lazy component. It cancels unfinished requests on close, keeps successful results in memory and retries failures on reopen.
- [GET /api/github-contributions](../app/api/github-contributions/route.ts) revalidates hourly. [The fetcher](../lib/github-contributions.ts) uses GraphQL when a server-side `GITHUB_TOKEN` is available and falls back to public HTML. [GitHub profile data](../data/github-profile.ts) derives the username and URL from [social links](../data/socials.tsx). The [activity canvas](../components/home/github-activity/) defers animation until visible.
- [Site configuration](../data/config.ts) supplies metadata, the canonical URL, footer copy and the Formspree destination. [Contact settings](../data/contact.ts) control copy and message length. [Profile data](../data/profile.ts) supplies personal details and `profileWebsite` for QR sharing, vCards and preview branding. These URL settings currently differ.
- [Metadata helpers](../lib/metadata.ts) build page metadata. Route-level preview files use [shared layouts](../components/og/), [local fonts and logos](../lib/og-assets.ts) and [the image response helper](../lib/og-response.ts). A preview logo uses the project slug as its filename even when the public screenshot directory has a different name.

## Project filters and media

[Filter logic](../lib/project-filters.ts) uses the nonempty `categories` array on each project for membership and counts. Search also matches titles, descriptions and technology tags. Categories overlap, so their counts can sum to more than All. VIT Bhopal Mess ships on mobile and web. S.Rocks.Music and Apple Vision Pro UI belong to both Mobile and UI Implementation. A backend service alone does not qualify an app for Web.

| Project                 | Gallery contents                                                                              | Asset directory                                   |
| ----------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| QuickShare for macOS    | Menubar, General Preferences, Discovery and Storage in both themes                            | [QuickShare](../public/project/quickshare-mac/)   |
| InSync                  | Room chat, shared playlist, playback and connection settings in both themes, with sample data | [InSync](../public/project/insync/)               |
| OrbsHacker              | Offline Orion previews for quest selection and progress                                       | [Orion](../public/project/orbshacker/)            |
| NEXU5 Discord Music Bot | Offline previews of playback controls, queue and search using sample tracks                   | [NEXU5](../public/project/nexu5_music_bot/)       |
| S.Rocks.Music           | Flutter service list and selection screens                                                    | [S.Rocks.Music](../public/project/s_rocks_music/) |
| Apple Vision Pro UI     | Flutter introduction and product detail screens                                               | [Vision Pro](../public/project/vision_pro/)       |

Use the paths in [project data](../data/projects.ts) directly. Directory names can differ from route slugs, and dark screenshots sometimes use an unsuffixed filename. The separate [social preview logos](../assets/og/logos/) use the route slug.

## Interaction ownership

| Concern                     | Where to work                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keyboard and navigation     | [Global shortcuts](../components/providers/use-global-keyboard-shortcuts.ts) manage route chords, dialog toggles and Escape. [Keyboard navigation](../lib/keyboard-navigation.ts) tracks input mode for focus restoration. Keep the palette and shortcuts dialog mutually exclusive.                                                                                                                                                        |
| Galleries                   | [Lazy gallery exports](../components/ui/lazy-galleries.tsx) split the two client implementations. [Coverflow](../components/ui/coverflow-carousel/) separates drag, keyboard handling, pause state, slide images and controls. [Masonry](../components/ui/masonry/) uses a fixed image order and a lightbox with separate swipe handling.                                                                                                   |
| Clipboard and notifications | [useCopyFeedback](../hooks/use-copy-feedback.ts) manages success, reset timers, failure messages and haptics. Producers call `showToast` in [the toast store](../lib/toast-store.ts). [Toaster](../components/ui/toaster.tsx) subscribes and dismisses by ID after the swipe animation.                                                                                                                                                     |
| Hydration and platform      | [useHydrated](../hooks/use-hydrated.ts) handles client readiness. [Device hooks](../hooks/use-device-platform.ts) expose `useIsMac` and `useIsMobile`. Responsive layout uses media queries.                                                                                                                                                                                                                                                |
| Motion and touch            | [SmoothScrollProvider](../components/providers/smooth-scroll-provider.tsx) owns Lenis (horizontal swipe passthrough, client-only scroll reset). [ViewModeToggle](../components/ui/view-mode-toggle.tsx) handles animated Grid/List switches. [Scroll locking](../hooks/use-scroll-lock.ts) coordinates overlays. [Mobile haptics](../hooks/use-mobile-haptics.ts) delegate to [the shared haptics instance](../lib/haptics.ts).             |
| Graphics                    | [Lanyard](../components/ui/lanyard/), [logo loop](../components/ui/logo-loop/), [ASCII gradient](../components/ui/gradient-ascii/) and [beams](../components/ui/beams/) keep rendering engines beside their React wrappers. Badge code and [texture generation](../components/about/lanyard-textures.ts) start together. Lanyard uses `pointer-events: none` with `window`-scoped card hit-testing so underlying controls remain clickable. |

## Verification

Use the [project commands](AGENTS.md#key-commands) and [test suite](../tests/) (`portfolio`, `blog`, `projects-and-metadata`, `github-and-stats`, `ui-helpers`, `about-layering`, and `theme-transition`).

- For publishing changes, run the production-mode tests and build. Inspect the generated search index, sitemap and page output for draft slugs.
- For navigation changes, check search, the shortcuts dialog, Escape, focus return and back links from articles and projects.
- For gallery changes, exercise both layouts, keyboard controls, reduced motion and a touch device. Check that vertical scrolling still works during horizontal gesture detection.
