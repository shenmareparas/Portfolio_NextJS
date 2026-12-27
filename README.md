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

## Highlights

- **Projects (`/projects`, `/projects/[slug]`):** 3D coverflow carousel for mobile apps and a masonry screenshot gallery with lightbox for desktop and web apps.
- **GitHub Activity (`/`):** Unboxed full-width HiDPI `<canvas>` 53-week contribution grid with live data (`/api/github-contributions`), scroll-triggered diagonal wave animation (theme-safe redraw), bottom-right legend, `WarmTooltip` hover tooltips (disabled on touch), streak/active-days summary, and replay control.
- **Blog (`/blog`, `/blog/[slug]`):** Statically generated write-ups from `data/posts.ts` with draft filtering, automatic 200 WPM reading-time calculation (`lib/blog-reading-time.ts`), `horizon` WebGL2 ASCII headers (`flicker`, `scale`, tuned `speed`/`intro`), optional un-boxed featured project header (`BlogProjectCard`), interactive monochrome/emerald analytics charts with touch scrubbing (`components/blog/chess-charts/`), reading progress bar, animated copy-link button, sticky `Contents` sidebar (with smooth scroll-spy), zero-dependency syntax-highlighted code blocks (line numbers, line highlighting, word-wrap toggle, and shell command highlighting), inline bold/code/link/`<kbd>` formatting, and theme-aware `MasonryGallery` screenshot lightboxes with centered `<figcaption>` descriptions.
- **3D ID Badge (`/about`, `/qr`):** Lazy-loaded Three.js lanyard with drag-to-swing and tap-to-flip physics, cached WebP textures, and mobile vCard actions.
- **Contact (`/contact`):** Formspree-backed form with Zod validation, `Cmd/Ctrl+Enter` submit, quick-copy contact controls with consistent animated checkmarks, and testimonial carousel.
- **Keyboard-first navigation:** Grouped `Cmd/Ctrl+K` or `/` command palette (navigation, projects, blog posts, copy current page link, theme toggle, socials), `g h/p/a/c` route chords, `t` theme toggle, and `?` shortcuts modal.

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
lib/            Shared helpers (`cn`, `copyText`, `haptics`, `github-contributions`, `blog-reading-time`)
types/          Shared TypeScript types
public/         Static assets, project media, portraits, and resume
vercel.json     Skips Vercel rebuilds on docs-only (*.md, .agents/**) commits
```

## Updating Content

Content is separated from UI components under `data/`:

- `data/profile.ts` — bio, contact info, resume link
- `data/projects.ts` — project list, tags, accent colors, gallery media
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
