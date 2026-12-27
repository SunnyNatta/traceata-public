# traceata-public

Public website for **Traceata** ([traceata.com](https://traceata.com)). The app itself lives in a
private repository.

## What is Traceata

Traceata (pronounced _TRAY-suh-tah_) is a private trip journal for iPhone. It records where you
went (hikes, rides, paddles, road trips, flights, anything that moves) and turns each trip into a
journal page you keep: the route coloured by speed on a map, distance, time and elevation, and your
photos and notes pinned where they happened.

- **Private by design:** no account, no cloud, no feed. Trips stay on your iPhone and Traceata has no servers.
- **Multi-day adventures:** record a trip that lasts days or weeks as one, using about 5% battery a day while you're not moving.
- **Open formats:** import and export GPX, KML and FIT. Bring in workouts from Apple Health. Render trips as video on the phone.
- **Get it:** [Traceata on the App Store](https://apps.apple.com/app/id6839419490).
- **Pricing:** keep up to 5 trips free, then a one-time unlock (local App Store price, no subscription).
- **Route plans:** plan a route with stops and follow it turn by turn.

The site has a short home page on how to get the app, an About page with the main features,
pages on multi-day adventures, imports and a sample trip story, the privacy policy and a support contact.

## Develop

Built with [Astro](https://astro.build). Needs Node 26 (see `.nvmrc`).

```sh
npm install
npx playwright install chromium webkit   # once, for the browser checks
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/
npm run verify    # format, lint, type check, unit tests + coverage gate, build, browser checks
```

Separate gates: `npm run test` (Vitest), `npm run test:coverage` + `npm run coverage:gate`, `npm run test:e2e`
(Playwright), `npm run check` (astro check), `npm run lint`, `npm run format`.

- `src/pages/` holds one `.astro` file per page; each page keeps its own CSS in a `<style is:global>` block.
- `src/layouts/Base.astro` holds the shared `<head>`, nav, footer and analytics; `src/site.ts` lists the pages.
- `src/styles/tokens.css` holds the Night / Paper design tokens.
- `src/lib/` holds pure, unit-tested logic; `tests/` its tests; `e2e/` the browser checks.
- `public/` is copied as-is: images, icons, and redirect stubs from the old `*.html` URLs.
- [site-map.md](site-map.md) lists every page, component and module.

## Working with Claude

[CLAUDE.md](CLAUDE.md) is the entry point for Claude Code; project rules are skills in `.claude/skills/`.
Site stories are `docs/WEB-NNN-*.md`, indexed in [docs/WEB-index.md](docs/WEB-index.md). Commands:
`/new-story`, `/implement-stories`, `/verify`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to
GitHub Pages (repo Settings → Pages → Source: **GitHub Actions**, custom domain `traceata.com`).
`.github/workflows/ci.yml` runs `npm run verify` on every pull request and on pushes to `main`. Work on a
feature branch off `main` and open the PR against `main`.
