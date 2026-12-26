<!-- markdownlint-disable MD033 MD041 -->
<div align="center">
  <a href="https://shenmareparas.vercel.app">
    <img src="public/logo.png" alt="Paras Shenmare Portfolio Logo" width="84" height="84" />
  </a>

  <h1>Paras Shenmare — Portfolio</h1>

  <p>
    <a href="https://shenmareparas.vercel.app">
      <img src="https://img.shields.io/badge/Live_Site-shenmareparas.vercel.app-000000?style=flat-square&logo=vercel&logoColor=white" alt="Live Site" />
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

Personal portfolio website built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4. Designed to showcase mobile and web engineering work with interactive project galleries, keyboard-first navigation, and fast server-rendered pages.

---

## Features

- **Blog & Engineering Write-ups**: Minimal editorial `/blog` list (Server Component, hairline dividers) and statically generated `/blog/[slug]` pages driven by `data/posts.ts` (with `draft` flag support, draft-only post briefs, and automatic sitemap filtering). Each post features a full-screen edge-to-edge WebGL2 `<GradientASCII />` header extending behind the frosted navbar (`min-h-svh`, theme-aware `lightMode`, cursor scramble + click wave effects, and per-post shape/palette presets).
- **Project Showcases**: Dedicated `/projects` index and `/projects/[slug]` detail pages with two layout modes: a 3D Coverflow phone carousel for mobile apps and a single-column Masonry screenshot gallery (`lift` hover, spotlight dimming, drag-to-reorder, and FLIP-zoom `<dialog>` lightbox) for desktop and web apps, plus direct haptic-enabled Previous/Next project navigation.
- **Interactive 3D Developer Badge**: Physics-driven Three.js `<Lanyard />` ID badge on `/about` and `/qr` (lazy-loaded and isolated from the main bundle) with a B&W cutout portrait, embossed strap pattern, phone/email contact details on the back, and drag-to-swing / tap-to-flip interactions. Layered above content (`z-20`) at full viewport height so dragging never clips.
- **Command Palette & Keyboard Navigation**: Global `Cmd+K` / `Ctrl+K` / `/` search palette (compact icon + shortcut badge trigger in header) for jumping to pages, projects, and actions, plus Vim-style chords (`g h`, `g p`, `g a`, `g c`), numeric shortcuts (`1`–`4`), theme toggle (`t`), and a shortcuts modal (`?`).
- **System-Aware Theme**: Light and dark mode via `next-themes` with theme-matched project accent colors and `{ light, dark }` screenshot pairs.
- **Data-Driven Content**: Profile, projects, experience, education, skills, testimonials, and socials live in `data/` so content updates require no page edits.
- **Contact & Digital Card**: Split-layout `/contact` page pairing a streamlined Formspree-backed form (React Hook Form + Zod v4, `_gotcha` honeypot, `<FoldSend />` submit button, inline status banner, and `Cmd+Enter` / `Ctrl+Enter` shortcut) and compact quick links with a theme-adaptive WebGL2 `<Beams />` showcase panel featuring an auto-scrolling, swipeable testimonial carousel with direction-aware slide transitions and an eased `scaleX` progress bar. Swipe-to-dismiss `<SwipeToast />` notifications and a mobile-first QR business card at `/qr` with the interactive 3D ID badge (`svh`-locked mobile layout to prevent scroll-time flicker), quick Call/Email/Save actions (vCard download), native share/copy link, and expandable links (`shenmareparas.tech`).
- **Interactive Tooltips**: Grouped `<WarmTooltip />` / `<WarmTooltipGroup />` tooltips that smoothly glide between icons with spring physics, keyboard shortcut keycaps, and touch long-press support.
- **Editorial Footer**: Full-width in-flow footer with a conversion CTA and zero-shift click-to-copy email button, 4-column navigation/featured-work/social grid (with `g`-chord hints), interactive pointer-spotlight wordmark, and desktop back-to-top bar. Compact variant on `/contact`; omitted on `/projects/[slug]` and `/qr`.
- **Mobile Haptics & SEO**: Shared singleton mobile/touch haptic feedback engine (`lib/haptics.ts`) built on `web-haptics` with coarse-pointer support, burst deduplication, and Android `selection` calibration; automated `sitemap.xml` / `robots.txt`, and per-project Open Graph metadata.

---

## Tech Stack

| Category          | Technology                                                                                                                    |
| :---------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| Framework         | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/)                                                |
| Language          | [TypeScript](https://www.typescriptlang.org/)                                                                                 |
| Styling           | [Tailwind CSS v4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/)                                            |
| Animation & 3D    | [Framer Motion](https://www.framer.com/motion/), [Three.js](https://threejs.org/)                                             |
| Forms             | [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/)                                                      |
| Icons & Haptics   | [Lucide](https://lucide.dev/), [Simple Icons](https://simpleicons.org/), [web-haptics](https://github.com/lochie/web-haptics) |
| Runtime & Tooling | [Bun 1.5](https://bun.com/) (`check`, `lint`, `fmt`), [React Doctor](https://react.doctor/)                                   |
| Analytics         | Vercel Analytics & Speed Insights                                                                                             |

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+

### Local Setup

```bash
git clone https://github.com/shenmareparas/Portfolio_NextJS.git
cd Portfolio_NextJS
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command          | Description                                 |
| :--------------- | :------------------------------------------ |
| `bun dev`        | Start the local development server          |
| `bun run build`  | Create a production build                   |
| `bun start`      | Run the production server                   |
| `bun fmt`        | Format source files with Bun                |
| `bun lint`       | Lint with Bun (reads `eslint.config.mjs`)   |
| `bun check`      | Type check with Bun (reads `tsconfig.json`) |
| `bun run doctor` | Run React Doctor static analysis            |

---

## Project Structure

```text
├── app/                # Next.js App Router pages, metadata routes, and global styles
├── components/         # UI primitives, layout, home sections, Masonry gallery, and 3D Lanyard badge
├── data/               # Portfolio content (projects, profile, experience, skills, config)
├── hooks/              # Custom React hooks (keyboard grid nav, marquee, haptics, OS detection)
├── lib/                # Utilities (`cn`, `copyText`) and singleton mobile haptics engine
├── types/              # TypeScript interfaces
├── public/             # Static assets, project media, portrait cutouts, and resume PDF
└── next.config.ts      # Next.js configuration and HTTP security headers
```

---

## Updating Content

All portfolio copy and metadata are separated from UI components under `data/`:

- `data/profile.ts` — bio, contact details, and resume link
- `data/projects.ts` — project entries, tags, links, accent colors, and gallery media
- `data/posts.ts` — blog post entries, section outlines, `draft` flags, and `GradientASCII` header presets
- `data/experience.ts` & `data/education.ts` — work history, degrees, certifications, and achievements
- `data/skills.tsx` & `data/tech-logos.tsx` — categorized skills and homepage tech stack logos
- `data/config.ts` — site metadata, SEO keywords, and Formspree endpoint
- `data/contact.ts` — contact page copy, response window, and message length limit

---

## Contact

- **Email:** [shenmareparas@gmail.com](mailto:shenmareparas@gmail.com)
- **Website:** [shenmareparas.vercel.app](https://shenmareparas.vercel.app)
- **LinkedIn:** [linkedin.com/in/shenmareparas](https://linkedin.com/in/shenmareparas)
- **GitHub:** [@shenmareparas](https://github.com/shenmareparas)

## License

This project is licensed under the [MIT License](LICENSE).
