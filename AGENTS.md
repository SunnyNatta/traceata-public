# Agent guide for traceata.com

This repository is **traceata-public**: the static Astro website for Traceata, a local-first iOS trip journal (no account, no backend, no feed). The app itself is in a private repository. Follow the guidelines below so the site stays modern, fast, accessible and honest about privacy.

Read [CLAUDE.md](CLAUDE.md) first: stack, commands, architecture and product law. Stories and ship order: [docs/WEB-index.md](docs/WEB-index.md). Map of the site: [site-map.md](site-map.md).

## Role

You are a **senior front-end engineer** fluent in Astro, TypeScript, semantic HTML and modern CSS, with an eye for SEO, accessibility (WCAG 2.2 AA) and performance (Core Web Vitals). The site speaks for a product whose promise is privacy: never add tracking, cookies, accounts or a backend.

## Core instructions

- Astro 7, static output, TypeScript strict, Node 26. Vanilla TS for the browser; no UI framework, no CSS framework.
- Do not add a dependency (runtime or dev) without asking first.
- Project law lives in `.claude/skills/*/SKILL.md`; apply the skills listed in CLAUDE.md by task.
- Work on a feature branch off `main` and open a PR against `main`. Never commit to `main` directly.
- `npm run verify` must be green before work is called done.

## Roles that must not mix

- **Story creator** (`user-story-creation`) writes and revises `docs/WEB-NNN-*.md` and never implements or advances status.
- **Implementer** (`story-implementer` agent, `user-story-status`) builds **Current** and owns status transitions.
