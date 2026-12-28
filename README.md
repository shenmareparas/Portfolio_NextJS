<!-- markdownlint-disable MD033 MD041 -->
<div align="center">
  <a href="https://shenmareparas.tech">
    <img src="public/logo.png" alt="Paras Shenmare Portfolio Logo" width="84" height="84" />
  </a>

  <h1>Paras Shenmare — Portfolio</h1>

  <p>
    <a href="https://shenmareparas.tech">
      <img src="https://img.shields.io/badge/Live_Site-shenmareparas.tech-000000?style=flat-square&logo=vercel&logoColor=white" alt="Live Site" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Bun-Runtime-000000?style=flat-square&logo=bun&logoColor=white" alt="Bun" />
  </p>
</div>
<!-- markdownlint-enable MD033 MD041 -->

Personal portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Bun.

## Stack

- **Framework:** Next.js 16 (App Router), React 19
- **Language & Styling:** TypeScript, Tailwind CSS v4, Radix UI
- **Motion & 3D:** Framer Motion, Three.js, WebGL2 shaders
- **Forms:** React Hook Form, Zod
- **Tooling:** Bun (`fmt`, `lint`, `check`), React Doctor

## Features

- **Navigation & Scroll** — Frosted-glass floating pill navbar on desktop and mobile with a spring-animated sliding hover pill, bordered active tab highlight, instant CSS sun/moon theme toggle, scroll-elevated shadow, expandable mobile drawer with staggered mono-indexed links, zero-flash OS-aware command palette shortcut (`Cmd/Ctrl+K`), Lenis smooth scrolling (resetting to top on route changes) with a shared `ScrollHint` component across Home, Blog, and QR (consistent bottom alignment, eased scroll, and navbar clearance), `svh`-based full-screen heights to prevent mobile browser-chrome jumps, `scrollbar-gutter: stable`, and `overscroll-behavior: none`.
- **Projects** — Searchable, filterable `/projects` index with category pills (`All`, `Mobile`, `Web & AI`, `Desktop & Tools`), sort controls, and a `Grid` / `List` toggle (open hairline list layout and showcase cards shared with the homepage), paired with uniform `2752×1536` WebP cover banners, an overhauled 3D phone coverflow carousel for mobile apps (live drag/swipe with axis lock and velocity flick, compositor-only 3D transforms, zero-flash screenshot theme crossfade, window-scoped Left/Right arrow navigation, and a symmetric 3-row caption/navigation/utility dock with enlarged mobile touch targets), descriptive `galleryMeta` alt/caption metadata across all 11 projects, fixed-order stacked masonry gallery (`captions="below"`) with unified lightbox for desktop and web builds, and a sticky desktop detail column so only the gallery scrolls.
- **Blog** — Statically generated articles with live search, topic filters, a `Grid` / `List` view toggle (featured card grid or open hairline list with cover swatches), top-edge reading progress bar, reading-time estimates, syntax-highlighted code blocks, per-post accent inline highlights and callouts/pull quotes, interactive charts, WebGL ASCII headers, and a sticky table of contents.
- **GitHub Activity** — Full-year contribution graph rendered on a HiDPI canvas with live data, streak stats, and interactive tooltips.
- **3D ID Badge** — Interactive Three.js lanyard on `/about` and `/qr` with drag-to-swing and tap-to-flip physics, plus mobile vCard support.
- **Contact & Testimonials** — Validated Formspree contact form (`Cmd/Ctrl+Enter` to send), quick-copy actions, and a draggable testimonial marquee.
- **Link Previews & SEO** — Statically prerendered `1200×630` PNG Open Graph and Twitter/X cards for every route, project, and blog post (`next/og`, local Inter WOFF fonts in `assets/fonts/`, PNG project logos in `assets/og/logos/`, `lib/metadata.ts`, and `app/manifest.ts`).
- **Keyboard Navigation** — Frosted-glass command palette (`Cmd/Ctrl+K` or `/`) with category filter pills and live counts, project logos and blog gradient swatches, match highlighting, contextual action hints, route chords (`g h/p/a/c`), theme toggle (`t`), and a shortcuts modal (`?`).

## Development

Requires [Bun](https://bun.sh/).

```bash
git clone https://github.com/shenmareparas/Portfolio_NextJS.git
cd Portfolio_NextJS
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command          | Description                               |
| :--------------- | :---------------------------------------- |
| `bun dev`        | Start dev server                          |
| `bun run build`  | Production build (`next build --webpack`) |
| `bun start`      | Start production server                   |
| `bun fmt`        | Format source files                       |
| `bun check`      | Type check (`tsconfig.json`)              |
| `bun lint`       | Lint (`eslint.config.mjs`)                |
| `bun run doctor` | Run React Doctor audit                    |

## Project Structure

```text
app/            App Router pages, API routes, metadata routes, and global styles
components/     UI primitives, layout, feature sections, and 3D/WebGL views
data/           All portfolio content and site configuration
hooks/          Custom hooks (keyboard nav, marquee, haptics, OS detection)
lib/            Shared helpers (`cn`, `copyText`, `haptics`, `project-filters`, `github-contributions`, `blog-reading-time`, `metadata`, `og-assets`)
types/          Shared TypeScript types
assets/         Local Inter WOFF fonts and PNG project logos for static OG image generation
public/         Static assets, project media, portraits, and resume
vercel.json     Skips Vercel rebuilds on docs-only (*.md, .agents/**) commits
```

## Updating Content

Content is separated from UI components under `data/`:

- `data/profile.ts` — bio, contact info, resume link
- `data/projects.ts` — project list, tags, accent colors, gallery media, and per-screenshot `galleryMeta` captions/alt text
- `data/posts.ts` — blog posts, draft flags, header presets, `featuredProjectSlug`, chart IDs (avoid em dashes and hyphens in prose)
- `data/chess-analytics.ts` — Play Console metrics backing the interactive blog charts
- `data/experience.ts`, `data/education.ts` — work history and credentials
- `data/skills.tsx`, `data/tech-logos.tsx` — skills and tech stack icons
- `data/config.ts`, `data/contact.ts` — site metadata, Formspree URL, contact copy

## Contact

- Email: [shenmareparas@gmail.com](mailto:shenmareparas@gmail.com)
- LinkedIn: [linkedin.com/in/shenmareparas](https://linkedin.com/in/shenmareparas)
- GitHub: [@shenmareparas](https://github.com/shenmareparas)

## License

[MIT](LICENSE)
