---
name: astro-components
description: Astro component rules for traceata.com — every component has a single responsibility, is DRY and reusable, takes typed props and slots, uses design tokens, and new work reuses or extends existing components instead of creating near-duplicates. Always apply when creating, changing, or reviewing any .astro component, layout, or page, and when planning a story that adds UI.
---

# Astro components — single responsibility, DRY, reuse first

The goal: the same thing looks and behaves the same everywhere on the site, and each piece of UI exists exactly once.

## 1. Reuse before you build (mandatory first step)

Before writing any new component or page section, **read `site-map.md`** (§3 components, §1 placement table), then **search the code** for something that already does the job or is close:

- Grep `src/components/`, `src/layouts/` and `src/pages/` for the UI concept, not just a name ("badge", "card", "faq", "steps", "hero", "clip", "grid", "stats", "cta", "compare").
- Look at how at least two existing pages solve a similar need (activity pages share `ActivityPage`, alternative pages share `AlternativePage`).

Then decide, in this order:

1. **Use it as is.**
2. **Extend it** — it almost fits. **Offer the owner the change** (which component, what changes, which pages use it) instead of silently forking it. Prefer additive changes: a new optional prop with a default that keeps current output, a new named slot, a new variant. Existing pages must keep rendering the same unless the owner agrees.
3. **Create a new one** — only when nothing is a reasonable base. Say in the story/PR which components you considered and why they didn't fit.

Never copy a block of markup from one page into another and tweak it. A near-duplicate is a bug waiting to diverge. Two pages with the same section → extract a component.

## 2. Single responsibility

- **Presentational components** render what they are given: typed props and slots. No reading `PAGES` or other global config unless that _is_ their job (`SiteNav`, `SiteFooter`), no `fetch`, no file system.
- **Templates** (`ActivityPage`, `AlternativePage`, the blog post page) own a page shape and compose presentational components.
- **Pages** pass copy and data into a template or compose components; they hold no reusable chrome.
- **Logic does not live in frontmatter or `<script>`.** Filtering, sorting, maths, formatting decisions, validation go into `src/lib/` (Tier 1, unit-tested).
- If you need "and" to describe a component ("shows the clip **and** decides the fallback **and** tracks visibility"), split it or move logic out.
- One component per file; file name matches the component (`TripClip.astro`).

## 3. DRY and reusable by design

- **Typed props**: `interface Props` with `/** */` on non-obvious fields and defaults in destructuring. Prefer a few plain values over passing a whole collection entry.
- **Slots** for content that varies (`<slot />`, named slots like `<slot name="cta" />`) instead of boolean props that switch markup.
- **Tokens, not literals**: colours, fonts, radii, shadows from `tokens.css`; shared spacing and layout in `src/styles/`. A magic number used twice becomes a custom property.
- **Scoped styles** by default (`<style>` in the component). Pages keep their existing `<style is:global>` blocks; new components don't add global CSS. Use `class:list` for variants.
- **One implementation per behaviour**: App Store badge, privacy badges, FAQ + JSON-LD, clips and fallbacks, route maps each have one home. Call it.
- Generic names when the behaviour is generic (`PhoneShots`), page-prefixed only when it truly belongs to one page.
- Don't over-abstract: extract on the **second** real use, shaped for the known cases.

## 4. Every component also satisfies the other laws

- **Copy** (skill `i18n`): text arrives through props/slots or lives once in the component; `alt` text comes from the caller for content images.
- **Accessibility** (skill `web-ux-ui`): semantic element, accessible name, focus style, 44 px targets, `aria-*` state built into the component so every page gets it free.
- **No JS by default**; if a `<script>` is needed, it enhances markup that already works, guards every query, and supports several instances on one page (`querySelectorAll` + per-root wiring, as in `RouteMap`).
- **Testing** (skill `testing-standards`): components are not unit-tested; logic pulled out of them is.

## 5. Review checklist

- [ ] I searched `site-map.md` and the code, and named the components I considered.
- [ ] I reused, proposed an extension, or justified a new component.
- [ ] No markup was copied between pages; no duplicated styling or behaviour.
- [ ] One responsibility per component; the name says it.
- [ ] Props are typed; variation uses props with defaults or slots.
- [ ] No literal colours, fonts or radii that tokens provide.
- [ ] Accessibility and copy rules are inside the component.
- [ ] If I changed a shared component, I checked every page that uses it (grep the name) at 375 px and 1280 px, Night and Paper.

## 6. When a story touches UI

- In the plan, list **components reused**, **components modified** (with the pages that use them), and **components created** (with why).
- If acceptance criteria describe UI that matches an existing component but differs in look or behaviour, ask the owner whether to align the story or extend the component.
- Add, move or remove a component → update `site-map.md` in the same change.
