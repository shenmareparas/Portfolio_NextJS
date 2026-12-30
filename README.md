<!-- markdownlint-disable MD033 MD041 -->
<div align="center">
  <a href="https://shenmareparas.tech">
    <img src="public/logo.webp" alt="Paras Shenmare Portfolio Logo" width="84" height="84" />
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

I build mobile, desktop and web apps, and write about what I learn after shipping them. This repository powers [shenmareparas.tech](https://shenmareparas.tech) with the Next.js App Router, React, TypeScript and Tailwind CSS.

## Explore the site

| Visit                                           | Try it                                                                                                                                                                                                                            |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Projects](https://shenmareparas.tech/projects) | Search by name, category or technology. Switch between grid and list views, then open [QuickShare for Mac](https://shenmareparas.tech/projects/quickshare-mac) and toggle the theme to compare screenshots.                       |
| [Blog](https://shenmareparas.tech/blog)         | Explore the interactive charts in [my chess app analytics](https://shenmareparas.tech/blog/chess-app-analytics-deep-dive) or read [how I built this portfolio](https://shenmareparas.tech/blog/fast-accessible-nextjs-portfolio). |
| [About](https://shenmareparas.tech/about)       | Drag and flip the 3D developer badge, or open my [digital business card](https://shenmareparas.tech/qr) to save a vCard.                                                                                                          |
| [Home](https://shenmareparas.tech)              | View my [resume](public/ParasShenmare_Resume.pdf), explore projects by skill and filter Google Play reviews by app.                                                                                                               |
| [Contact](https://shenmareparas.tech/contact)   | Send a message through the contact form.                                                                                                                                                                                          |

The homepage shows one review per app. Choose **View all** to browse every review or filter by app without leaving the page. The review panel opens as a bottom sheet on phones and a centered dialog on larger screens. Its transitions respect reduced motion.

The GitHub contribution count covers the past year. The graph shows the latest 28 weeks on phones and the full year on wider screens, where it also shows streaks and active days.

The [catalog](data/projects.ts) lists 25 projects, including [Pathwise](https://shenmareparas.tech/projects/pathwise), an Android puzzle game. The homepage and footer feature Review Desk for Google Play, InSync and QuickShare for macOS, in that order. Seven projects link to live demos and three include video walkthroughs.

In the default **All** view, select **View old projects** to expand 11 older entries. Search, choose a category or change the sort order to see all matches together. Going back from a project restores your scroll position and keeps the older section open if you expanded it.

Projects and Blog remember your filters, search query, sort order and view while you open detail pages and return. Leaving the section or reloading restores the defaults.

### Keyboard shortcuts

Press `⌘ K` or `Ctrl K` and type a project or article title to jump straight to it.

| Shortcut                      | Action                                 |
| ----------------------------- | -------------------------------------- |
| `⌘ K`, `Ctrl K` or `/`        | Open search and commands               |
| `?`                           | Show keyboard shortcuts                |
| `g` then `h`, `p`, `a` or `c` | Go to Home, Projects, About or Contact |
| `1`, `2`, `3` or `4`          | Go to Home, Projects, About or Contact |
| `r`                           | Scroll to the top of the page          |
| `t`                           | Switch theme                           |
| `←` or `→`                    | Step through gallery images            |
| `Esc`                         | Close the active dialog or lightbox    |

## Run locally

Install [Bun](https://bun.sh/). The project uses Bun 1.5 for formatting, type checking, linting and tests.

```sh
git clone https://github.com/shenmareparas/Portfolio_NextJS.git
cd Portfolio_NextJS
bun install --frozen-lockfile
bun dev
```

Open [localhost:3000](http://localhost:3000). No environment variables are required for local development.

- **GitHub activity** uses public contribution data by default. To enable GraphQL, set the optional server-side `GITHUB_TOKEN` in `.env.local`. The [route](app/api/github-contributions/route.ts) revalidates hourly. The annual total counts up when it enters view. Hover over the number or replay the graph to see it again. With reduced motion enabled, the final total appears immediately.
- **Contact form** submissions go to the Formspree URL in [data/config.ts](data/config.ts), including from local builds. If you fork the site, configure your own endpoint before submitting a test message.

## Update content

[Add a project](#add-a-project) · [Publish an article](#publish-an-article) · [Edit profile and site settings](#edit-profile-and-site-settings) · [Run checks](#checks-and-production-builds)

### Add a project

Lead with what visitors can do. Use the short description for the main task and the full description for concrete interactions and limitations. Verify feature tags against the running app.

The [Flutter](https://flutter.shenmareparas.tech/) and [Neumorphic](https://old.shenmareparas.tech/) galleries use desktop captures from their live sites. [AI Legal Advisor](https://legal.shenmareparas.tech/) shows the homepage, a sample conversation and two chat views in both themes.

1. Add a [project record](types/project.ts) to [data/projects.ts](data/projects.ts) with a unique, stable slug. Keep the slug when renaming a project so existing links still work. To change the homepage and footer picks, edit the three entries in `featuredSlugs` and update the [display order test](tests/projects-and-metadata.test.ts). To group a project under **View old projects**, add its slug to `oldProjectSlugs` in [ProjectsClient](components/projects/projects-client.tsx).
2. Choose one or more categories and update the [category tests](tests/projects-and-metadata.test.ts). Tags help visitors search. Categories determine filter membership. Credit the original design or upstream project where applicable.
3. Check the source repository for its license. Set `license` to the documented identifier or `null` if unspecified. Set `links.github` and add `links.demo` for a live site or `links.video` for a walkthrough. Open each destination to confirm it shows the intended project.
4. Keep vector logos as SVG and raster images as WebP in [public/project](public/project/). Use one 16:9 cover for both themes, with a title and subtitle on the left, the logo on the right and subtle outline illustrations along the edges. Keep a standalone logo for lists and details, plus a WebP at `assets/og/logos/<slug>.webp` for social previews. Give revised images new filenames because [project assets are cached as immutable](next.config.ts).
5. Use [Pathwise](public/project/pathwise/) as a portrait carousel example. Choose `galleryLayout: "carousel"` or `"vertical"`. Provide one `galleryMeta` entry per screenshot or theme pair. Include descriptive alt text and identify previews that use sample data.
6. Run `bun test` to check asset paths, caption counts and category membership. Check the card and list row, then inspect any gallery and lightbox in both themes.

[QuickShare](https://shenmareparas.tech/projects/quickshare-mac) uses one gallery entry and one caption for two matching screenshots. The site selects the image for the active theme.

```ts
galleryLayout: "vertical",
gallery: [
  {
    light: "/project/quickshare-mac/menubar-light.webp",
    dark: "/project/quickshare-mac/menubar-dark.webp",
  },
],
galleryMeta: [
  {
    title: "Menubar",
    alt: "QuickShare scanning for nearby devices with options to send files or connect by QR code",
  },
],
```

### Publish an article

Add the article to [data/posts.ts](data/posts.ts) with `draft: true` to preview it locally. Remove the flag or set it to `false` and rebuild to publish. Drafts stay in the source repository, so keep private material elsewhere.

Production pages, previews and search use `visiblePosts`, which excludes drafts in production. The [sitemap](app/sitemap.ts) always uses `publishedPosts`. Published articles calculate reading time automatically.

### Edit profile and site settings

| Content                                                | Source                                                                                     |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| Bio, contact details, resume and QR sharing URL        | [Profile](data/profile.ts)                                                                 |
| Canonical URL, metadata, footer and Formspree endpoint | [Site configuration](data/config.ts)                                                       |
| Contact page copy and message length                   | [Contact settings](data/contact.ts)                                                        |
| Social links and GitHub account                        | [Social profiles](data/socials.tsx)                                                        |
| Work, education and credentials                        | [Experience](data/experience.ts) and [education](data/education.ts)                        |
| Skills, technologies and focus areas                   | [Skills](data/skills.tsx), [logos](data/tech-logos.tsx) and [expertise](data/expertise.ts) |
| App reviews and article charts                         | [Reviews](data/testimonials.ts) and [chess analytics](data/chess-analytics.ts)             |

## Architecture

| Interaction              | Implementation                                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Open the command palette | [Keyboard provider](components/providers/keyboard-provider.tsx) and [search index](app/api/command-index/route.ts)         |
| Navigate by keyboard     | [Global shortcuts](components/providers/use-global-keyboard-shortcuts.ts) and [focus tracking](lib/keyboard-navigation.ts) |
| Open a project gallery   | [Gallery loaders](components/ui/lazy-galleries.tsx) and [project data](data/projects.ts)                                   |

[App Router pages](app/) select content on the server. Project and blog listings receive compact summaries. The command palette loads a [static search index](app/api/command-index/route.ts) on first use and caches the results in memory. [Gallery components](components/ui/lazy-galleries.tsx) load separately so a project only needs the gallery it displays.

[SiteShell](components/layout/site-shell.tsx) manages the page frame. [Providers](components/providers/) coordinate navigation, keyboard shortcuts, theme and scrolling. Shared interaction hooks live in [hooks](hooks/), utilities in [lib](lib/) and shared data types in [types](types/).

See the [architecture map](.agents/project_context.md) and [contributor guidelines](.agents/AGENTS.md) for implementation details.

## Checks and production builds

| Command                                                | Purpose                                                             |
| ------------------------------------------------------ | ------------------------------------------------------------------- |
| `bun fmt --check`                                      | Check formatting. Run `bun fmt` to apply fixes.                     |
| `bun check`                                            | Type check, including unused locals and parameters                  |
| `bun lint`                                             | Run lint checks                                                     |
| `bun test`                                             | Run the [test suite](tests/) (unit, data, layering and API tests)   |
| `TZ=America/Los_Angeles NODE_ENV=production bun test`  | Check draft filtering and calendar dates in a time zone west of UTC |
| `bun --bun run doctor -- --yes --verbose --scope full` | Scan the full React codebase                                        |
| `bun run build`                                        | Build the production site with webpack                              |
| `bun start`                                            | Serve the production build locally                                  |

[Vercel configuration](vercel.json) skips rebuilds when a commit only changes Markdown or files under `.agents/`.

## Contact

[Email](mailto:shenmareparas@gmail.com) · [LinkedIn](https://linkedin.com/in/shenmareparas) · [GitHub](https://github.com/shenmareparas)

## License

[MIT](LICENSE) covers this portfolio repository. Each linked project has its own license information on its detail page.
