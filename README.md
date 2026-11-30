# traceata-public

Public website for **Traceata**, an iOS GPS logger for personal trip memories —
no account, no cloud, no feed. This repo holds only the static site
(landing page, a trip-memories story page, privacy policy, support contact). The app itself lives in a
private repository.

## Develop

Built with [Astro](https://astro.build). Needs Node 26 (see `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/
```

- `src/pages/` holds one `.astro` file per page; each page keeps its own CSS in a `<style is:global>` block.
- `src/layouts/Base.astro` holds the shared `<head>`, nav, footer and analytics; `src/site.ts` lists the pages.
- `src/styles/tokens.css` holds the Night / Paper design tokens.
- `public/` is copied as-is: images, icons, and redirect stubs from the old `*.html` URLs.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to
GitHub Pages (repo Settings → Pages → Source: **GitHub Actions**, custom domain `traceata.com`).
