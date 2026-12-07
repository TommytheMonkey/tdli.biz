# tdli.biz

Tommy Lather's personal site: ideas, experiments, projects, and family life. Built with [Astro](https://astro.build), deployed on Cloudflare Pages.

## Writing a post

Posts are Markdown files in `src/content/posts/`. Easiest way to start one:

```bash
npm run new -- "Why my QFH hates me" starlab
```

That creates `src/content/posts/YYYY-MM-DD-why-my-qfh-hates-me.md` as a draft. Front matter:

```yaml
---
title: "Why my QFH hates me"
date: 2026-12-08
summary: "One-line teaser shown in lists."
project: starlab        # optional: starlab | astrophotography | balloons | drone | family
tags: [sdr, meteor]
cover: ./img/qfh.jpg    # optional, path relative to the post
coverAlt: "QFH in the attic"
draft: true             # drafts show locally but are not published
---
```

**Images:** put them next to the post (e.g. `src/content/posts/img/`) and reference them with `![alt](./img/photo.jpg)`. Astro optimizes them at build time.

**Projects:** edit `src/data/projects.ts` to add or rename projects. Any post with `project: <slug>` shows up on that project's page.

## Local dev

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy (Cloudflare Pages)

Every push to `main` rebuilds and deploys automatically.

- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Env var: `NODE_VERSION=22`
