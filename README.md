# mangeshjoshi819.github.io

Personal site and blog: OMSCS course notes, books, and payments writing.
Built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Run locally

```sh
npm install
npm run dev        # http://localhost:4321, reloads as you edit; drafts are visible
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```

## Writing a post

Add a Markdown file to the right folder. The file name becomes the URL.

| Section | Folder | URL |
| --- | --- | --- |
| Writing (payments, engineering, …) | `src/content/writing/` | `/writing/<file-name>/` |
| Learning (OMSCS course reviews) | `src/content/learning/` | `/learning/<file-name>/` |
| Books | `src/content/books/` | `/books/<file-name>/` |

The easiest way to start is to copy an existing sample post. Frontmatter fields:

```yaml
---
title: My post title           # required
description: One-line summary  # shown in lists, RSS, link previews
date: 2026-12-19               # required
tags: [payments, upi]          # each tag gets a page at /tags/<tag>/
draft: true                    # visible in `npm run dev` only, never published
---
```

Learning (course) posts also need `course`, `courseName` and `semester`. They can optionally have
`difficulty` (1–5), `workload` (hrs/week), `rating` (1–5) and `grade`.
Book posts need `author`, and can optionally have `rating` (1–5) and `link`.
The full schema is in `src/content.config.ts`. The build fails with a clear message if a field is wrong.

Images: put them in `public/images/` and reference them as `![alt](/images/foo.png)`.

## Customizing

| What | Where |
| --- | --- |
| Name, intro text, nav links, social links, section blurbs | `src/config.ts` |
| Colours, fonts, column width, dark mode palette | CSS variables at the top of `src/styles/global.css` |
| Code-block colour theme | `shikiConfig` in `astro.config.mjs` |
| Page `<head>`, header, footer | `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/Footer.astro` |
| Post page layout (incl. course/book info box) | `src/layouts/PostLayout.astro` |
| Home page | `src/pages/index.astro` |
| About page | `src/pages/about.astro` |
| Section list pages | `src/pages/{writing,learning,books}/index.astro` |
| Favicon | `public/favicon.svg` |

### Adding a new section (e.g. "Projects")

1. Add a collection in `src/content.config.ts` and create `src/content/projects/`.
2. Add it to `SECTIONS` and `NAV` in `src/config.ts`.
3. Copy `src/pages/writing/` to `src/pages/projects/` and change `'writing'` to `'projects'`.
4. Add `getPosts('projects')` to `getAllPosts()` in `src/lib/posts.ts`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to
https://mangeshjoshi819.github.io. This needs one-time setup in the repo:
**Settings → Pages → Build and deployment → Source: GitHub Actions**.

### Custom domain (optional)

1. Buy a domain (Cloudflare Registrar, Porkbun, Namecheap, …).
2. Add a file `public/CNAME` containing just the domain, e.g. `mangeshjoshi.dev`.
3. Set `site` in `astro.config.mjs` to `https://mangeshjoshi.dev`.
4. Point DNS at GitHub Pages and set the domain under Settings → Pages
   ([GitHub docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
