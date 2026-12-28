# Portfolio codebase audit

## Findings and fixes

| Priority | Finding                                                                                                                                                   | Resolution                                                                                                                                                                                                                                  |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| High     | The production command palette bundled full articles and project records, including three draft slugs.                                                    | Pages and search now share `visiblePosts`. The sitemap uses `publishedPosts`. A static [search endpoint](app/api/command-index/route.ts) exposes only the fields the palette displays or searches.                                          |
| High     | The two gallery implementations shared a loading path on project detail pages.                                                                            | [Lazy galleries](components/ui/lazy-galleries.tsx) place the carousel and masonry gallery in separate client chunks. The selected gallery requires JavaScript. Article screenshots reserve space during loading.                            |
| Medium   | Clipboard actions duplicated timers and the QR page could report success after a failed copy. Toast producers subscribed to updates they never used.      | [Copy feedback](hooks/use-copy-feedback.ts) checks the clipboard result and clears timers on unmount. Only the toaster subscribes to the [toast store](lib/toast-store.ts). Dismissal checks the notification ID.                           |
| Medium   | Hover, keyboard focus and visibility could overwrite each other's carousel pause state. Closing keyboard help left focus on the document body.            | [Carousel state](components/ui/coverflow-carousel/carousel-reducer.ts) tracks pause reasons separately. The [keyboard provider](components/providers/keyboard-provider.tsx) coordinates the two dialogs and restores focus to main content. |
| Medium   | Date formatting was repeated and date-only strings could display the previous day west of UTC.                                                            | [Calendar formatting](lib/calendar-date.ts) reuses UTC formatters. The tests also run under a western time zone.                                                                                                                            |
| Low      | An unused project card, a pass-through layout, unused UI exports and props, obsolete keyboard logic and an unused Tailwind plugin added maintenance cost. | Removed the dead paths and dependency, narrowed module exports, and enabled `noUnusedLocals` and `noUnusedParameters` in TypeScript.                                                                                                        |

## Architecture and naming

- Keep full content records in `data/`. Server routes select project and article summaries for lists. [CommandIndex](types/command-index.ts) records the smaller search contract. The palette requests it on first open alongside its own script, reuses the result in memory, and retries on reopen after a failure.
- Keep interaction logic beside the UI it controls. Carousel keyboard navigation and lightbox swipe handling now have dedicated hooks. Shared hydration, device detection, motion settings, GitHub profile data and Open Graph response creation each have one implementation.
- `SiteShell` replaces `ClientLayout`, `DigitalBusinessCard` replaces `QrContent`, and `TestimonialCarousel` replaces `ContactMosaicPanel`. The platform hooks now live in `use-device-platform.ts`. About and QR share `DeveloperBadge`, which loads the 3D module while preparing textures.
- The navigation highlight uses transform scaling. Carousel slide images are memoized during drag, and the contribution grid avoids redundant canvas redraws.

## Evidence

The existing production build contained a 65,129-byte palette script. The new production build contains 27,211 bytes of palette JavaScript and a 3,467-byte JSON index. Together they total 30,678 bytes, a **52.9% reduction**. These are uncompressed file sizes from the production loadable manifest and static route output. The unchanged 14,460-byte shared chunk is excluded from both measurements. The first open adds one HTTP request. Page speed and user-perceived latency were not measured.

The previous script contained all three draft slugs. None appeared in the new browser chunks, prerendered HTML, React Server Component payloads or static response bodies. This check covers generated public output. Draft text remains in the source repository.

A static import walk from Next.js route files, configuration and tests found no remaining unreachable files among 220 source and configuration files. The walk followed literal dynamic imports. Framework exports, build-time tooling and externally consumed files were reviewed separately. Kept `public/app-ads.txt` for external discovery, `public/logo.png` for the README and project preview PNGs loaded by slug. Reachability alone cannot establish that every runtime branch executes.

| Verification                                                 | Result                                                                                                                                                                                             |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React Doctor full scan                                       | 1 error and 20 warnings across 197 files before cleanup. Zero findings across 210 files afterward, with no checks skipped.                                                                         |
| Formatting, type checking, linting and Git whitespace checks | Passed                                                                                                                                                                                             |
| [Regression tests](tests/portfolio.test.ts)                  | 6 of 6 passed in both default and production modes. Covers summaries, publication rules, filters, project media, calendar dates and carousel state.                                                |
| Next.js 16.5.3 production build                              | 49 of 49 static pages generated                                                                                                                                                                    |
| Local production browser checks                              | Home, projects, both gallery layouts, lightbox keys and focus, palette search, shortcuts, blog filtering and article navigation, About, testimonials and QR rendering. No console errors observed. |

### Repeat the automated checks

```sh
bun fmt --check
bun check
bun lint
bun test
TZ=America/Los_Angeles NODE_ENV=production bun test
bun --bun node_modules/.bin/tsc --noEmit --incremental false
bun --bun run doctor -- --yes --verbose --scope full --no-telemetry
bun --bun run build
git diff --check
```

## Remaining decisions and validation

1. [Site metadata](data/config.ts) uses `shenmareparas.vercel.app` for canonical URLs. [Profile data](data/profile.ts) uses `shenmareparas.tech` for QR sharing, the vCard and preview branding. Both destinations were preserved. Confirm the preferred public domain and redirect behavior before changing either.
2. Profile the logo loop, lanyard and ASCII animation engines on a lower-powered phone. These remain the largest imperative modules. Check frame times, GPU memory after route changes, touch gestures and haptic feedback before further restructuring.
3. The browser checks used a local production server. Live contact delivery, physical-device behavior and field Core Web Vitals remain unverified.
