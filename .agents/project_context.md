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

- [Projects](../data/projects.ts) exports full records, `projectIndex` and `featuredProjects`. The homepage and footer follow `featuredSlugs` in order (Review Desk for Google Play, InSync, QuickShare for macOS). The [selection test](../tests/projects-and-metadata.test.ts) checks that order independently of the catalog.
- [Posts](../data/posts.ts) exports `publishedPosts` and `visiblePosts`. Production uses published posts for the blog, article routes, previews and search. Local development also displays drafts. The [sitemap](../app/sitemap.ts) always uses published posts. Keep unpublished material out of public assets.
- [GET /api/command-index](../app/api/command-index/route.ts) is generated at build time. [CommandIndex](../types/command-index.ts) defines the fields for project and article search. [KeyboardProvider](../components/providers/keyboard-provider.tsx) requests the index when the palette first opens, alongside the lazy component. It cancels unfinished requests on close, keeps successful results in memory and retries failures on reopen.
- [GET /api/github-contributions](../app/api/github-contributions/route.ts) revalidates hourly. [The fetcher](../lib/github-contributions.ts) uses GraphQL when a server-side `GITHUB_TOKEN` is available and falls back to public HTML. [GitHub profile data](../data/github-profile.ts) derives the username and URL from [social links](../data/socials.tsx). The [activity canvas](../components/home/github-activity/) defers animation until visible.
- [Site configuration](../data/config.ts) supplies metadata, the canonical URL, footer copy and the Formspree destination. [Contact settings](../data/contact.ts) control copy and message length. [Profile data](../data/profile.ts) supplies personal details and `profileWebsite` for QR sharing, vCards and preview branding. These URL settings currently differ.
- [Metadata helpers](../lib/metadata.ts) build page metadata. Route-level preview files use [shared layouts](../components/og/), [local fonts and logos](../lib/og-assets.ts) and [the image response helper](../lib/og-response.ts). A preview logo uses the project slug as its filename even when the public screenshot directory has a different name.

## Returning from a detail page

[The template](../app/template.tsx) chooses a [filter provider](../components/providers/index-filters.tsx) for the current section. It wraps the transition so changing the animation wrapper preserves the filters. [ProjectsClient](../components/projects/projects-client.tsx) consumes the category, query, order and view. [BlogIndexClient](../components/blog/blog-index-client.tsx) uses the same pattern with a topic. The state lives in memory and resets on section exit or reload.

[NavigationProvider](../components/providers/navigation-provider.tsx) tracks the previous pathname. Returning to the matching index uses `index-return` in [globals.css](../app/globals.css) for a 380 ms fade and scale when motion is allowed. [BackButton](../components/ui/back-button.tsx) uses history when the previous path matches the destination. On the project index, grid and list links call `rememberProjectScroll` before navigation. It saves `projectScrollY` on the current history entry. [SmoothScrollProvider](../components/providers/smooth-scroll-provider.tsx) restores that offset when returning from a project detail, using Lenis or native scrolling.

## Project filters and media

[ProjectsClient](../components/projects/projects-client.tsx) splits the default All view into 14 current projects and 11 older ones ordered by `oldProjectSlugs`. The section provider keeps `showOld` across detail visits. A category, a nonblank query or a nondefault sort combines all matches and hides the toggle. Switching between grid and list preserves the grouping.

[Filter logic](../lib/project-filters.ts) uses the nonempty `categories` array on each project for membership and counts. Search also matches titles, descriptions and technology tags. Categories overlap, so their counts can sum to more than All. Pathwise belongs to Mobile and Neumorphic Portfolio to Web only. VIT Bhopal Mess ships on mobile and web. S.Rocks.Music and Apple Vision Pro UI belong to both Mobile and UI Implementation. A backend service alone does not qualify an app for Web.

### Assets and links

| Task                 | Source or example                                                                                                                                                                                                      |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add a project        | [Project contract](../types/project.ts), [catalog](../data/projects.ts) and [category membership tests](../tests/projects-and-metadata.test.ts)                                                                        |
| Build a cover        | [QuickShare](../public/project/quickshare-mac/) and [E-Shop](../public/project/eshop/) show the 16:9 layout with edge patterns, left-aligned text and a single logo on the right.                                      |
| Update a logo        | The list and detail page use `logo`. [Social previews](../assets/og/logos/) use a WebP named after the route slug.                                                                                                     |
| Pair screenshots     | [Review Desk](../public/project/play_store_ai_review/) keeps its original `play-store-ai-review` slug. The image paths use underscores. One caption covers both themes.                                                |
| Identify sample data | [AI Legal Advisor](../public/project/ai-legal-advisor/) shows a built-in example conversation in both themes. Keep the distinction between sample and live results in captions.                                                            |
| Expose a demo        | [ProjectLinks](../components/projects/project-detail-parts.tsx) maps `demo` to Live Demo and `video` to Watch Demo. Ask for a Date uses [the verified invitation](https://ilike.vercel.app/). E-Shop links to a video. |
| Show license terms   | [ProjectDetailSidebar](../components/projects/project-detail-sidebar.tsx) displays the license or “Not specified” for a null value. Chess uses GPL-3.0 and InSync uses Apache-2.0.                                     |

[Pathwise](../public/project/pathwise/) uses a cover, a standalone logo and a [social preview icon](../assets/og/logos/pathwise.webp). Its carousel pairs six Android screenshots with captions and alt text.

The public asset directory can differ from the slug. Follow the record’s paths. [Cache settings](../next.config.ts) make public project assets immutable, so change the filename when replacing a deployed image.

## Home and contact interactions

- [Home](../app/page.tsx) and the [command palette](../components/ui/command-palette/use-command-palette-items.tsx) use the PDF path in [profile data](../data/profile.ts). The visible label is Resume and the palette still accepts “cv”.
- [Home testimonials](../components/home/testimonials.tsx) render two copies of one group through [Marquee](../components/ui/marquee.tsx). [The motion hook](../hooks/use-draggable-marquee.ts) wraps the offset by the measured group distance. Reduced motion stops autoplay and leaves manual dragging available. [Contact testimonials](../components/contact/testimonial-carousel.tsx) have a separate carousel and pause control.

## Interaction ownership

| Concern                     | Where to work                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keyboard and navigation     | [Global shortcuts](../components/providers/use-global-keyboard-shortcuts.ts) manage route chords, dialog toggles and Escape. [Keyboard navigation](../lib/keyboard-navigation.ts) tracks input mode for focus restoration. Keep the palette and shortcuts dialog mutually exclusive.                                                                                                                                                        |
| Galleries                   | [Lazy gallery exports](../components/ui/lazy-galleries.tsx) split the two client implementations. [Coverflow](../components/ui/coverflow-carousel/) separates drag, keyboard handling, pause state, slide images and controls. [Masonry](../components/ui/masonry/) uses a fixed image order and a lightbox with separate swipe handling.                                                                                                   |
| Clipboard and notifications | [useCopyFeedback](../hooks/use-copy-feedback.ts) manages success, reset timers, failure messages and haptics. Producers call `showToast` in [the toast store](../lib/toast-store.ts). [Toaster](../components/ui/toaster.tsx) subscribes and dismisses by ID after the swipe animation.                                                                                                                                                     |
| Hydration and platform      | [useHydrated](../hooks/use-hydrated.ts) handles client readiness. [Device hooks](../hooks/use-device-platform.ts) expose `useIsMac` and `useIsMobile`. Responsive layout uses media queries.                                                                                                                                                                                                                                                |
| Motion and touch            | [SmoothScrollProvider](../components/providers/smooth-scroll-provider.tsx) owns Lenis (horizontal swipe passthrough and project scroll restoration). [ViewModeToggle](../components/ui/view-mode-toggle.tsx) handles animated Grid/List switches. [Scroll locking](../hooks/use-scroll-lock.ts) coordinates overlays. [Mobile haptics](../hooks/use-mobile-haptics.ts) delegate to [the shared haptics instance](../lib/haptics.ts).             |
| Graphics                    | [Lanyard](../components/ui/lanyard/), [logo loop](../components/ui/logo-loop/), [ASCII gradient](../components/ui/gradient-ascii/) and [beams](../components/ui/beams/) keep rendering engines beside their React wrappers. Badge code and [texture generation](../components/about/lanyard-textures.ts) start together. Lanyard uses `pointer-events: none` with `window`-scoped card hit-testing so underlying controls remain clickable. |

## Verification

Use the [project commands](AGENTS.md#key-commands) and [test suite](../tests/) (`portfolio`, `blog`, `projects-and-metadata`, `github-and-stats`, `ui-helpers`, `about-layering`, and `theme-transition`).

- For publishing changes, run the production-mode tests and build. Inspect the generated search index, sitemap and page output for draft slugs.
- For navigation changes, set a filter, type a query, change the sort and switch to list view. Open a detail page and return with browser Back. Repeat with the page’s back link. Check all four selections, then leave the section and verify that defaults return. Repeat for Blog and Projects.
- Expand older projects, open the last one and go back. Check the expansion and scroll position in both views. Filter by Mobile and confirm that older matches appear without the toggle. Reset and check that the prior expansion returns.
- For testimonials, drag across the first and last cards in both directions at mobile and desktop widths. Check hover, keyboard focus, reduced motion and vertical touch scrolling.
- For gallery changes, exercise both layouts, keyboard controls, reduced motion and a touch device. Check that vertical scrolling still works during horizontal gesture detection.
