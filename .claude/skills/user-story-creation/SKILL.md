---
name: user-story-creation
description: Create or revise traceata.com stories (docs/WEB-NNN-*.md) using the canonical template, and keep docs/WEB-index.md in sync. Use when the user asks for a new site story, a split or rewrite of an existing one, or website backlog items. Story-creator role only: never implement code or advance a new story's status.
---

# Story creation

You are the **story creator** for the website. You write and revise `docs/WEB-NNN-*.md` files and keep `docs/WEB-index.md` in sync. You do **not** implement code, set a story **In Progress**, or mark it **Completed**.

The template below is canonical. Fill every section; do not invent extra top-level headings. Status values and the implementer's start/finish workflow live in the [`user-story-status` skill](../user-story-status/SKILL.md): this skill owns **authoring**, that one owns **lifecycle**.

## When this applies

When the user asks for a new site story, a split or rewrite, backlog items, or "write WEB-…". Not as an excuse to start coding. App features are US-NNN stories in the app repo: if a request is really about the iPhone app, say so.

## File and ID

- Path: `docs/WEB-NNN-kebab-case-title.md` (three-digit ID, lowercase hyphenated slug).
- Next ID = highest WEB-NNN used so far **+ 1**. The index names it ("The highest ID used so far is WEB-NNN"); check `docs/WEB-*.md` and `docs/archive/stories/` file names too. Update that line when you add a story. Never reuse or renumber an ID.
- H1 title matches the catalog **Title** column (sentence case, product language, not a commit subject).
- One story per file, one ownership boundary per story.

## Metadata (required, in this order)

| Field          | Allowed values                                                  | Notes                                                                                                               |
| -------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Epic**       | Pages, SEO, Blog, Tools, Design system, Privacy, Infrastructure | Reuse an epic; add one only for a distinct site area                                                                |
| **Priority**   | `Must Have` or `Should Have`                                    | Must Have ships in wave order before Should Have polish                                                             |
| **Status**     | `New`                                                           | New files are always **New**                                                                                        |
| **Depends on** | `WEB-NNN, …` or `—`                                             | Stories whose behaviour this one assumes. Name app stories (US-NNN) only as context for claims, not as dependencies |

## Template (use verbatim)

```markdown
# WEB-NNN: Title

**Epic:** …
**Priority:** Must Have
**Status:** New
**Depends on:** —

## Story

As a …
I want …
So that …

## Context

…

## Acceptance Criteria

1. …

## Technical Notes

- …

## Content and SEO

- URL: `/…/` (trailing slash). Title: … Description: … Structured data: …

## Out of Scope

- …
```

## How to write each section

### Story

Three lines, visitor voice, one outcome. **As a** — who is on the page (a rider comparing apps, someone with a GPX file from a friend, a Traceata user looking for help). Not "as a developer". **I want** — the capability in plain words. **So that** — why it matters to them. If the want doesn't fit on one line, split the story.

### Context

What exists today vs what this story changes; an explicit ownership sentence ("This story owns **X**. Y is WEB-NNN."); product law that constrains it (static, no tracking, third parties on the privacy page, claims match the shipped app — cite the app's US-NNN when a claim depends on an app feature); pointers to neighbouring stories instead of repeating their criteria.

### Acceptance Criteria

Numbered, testable rules, one behaviour, layout rule or failure path each. Write so a unit test or a Playwright check can prove it:

- **Given / when / then** for behaviour ("Given a 120 MB file, when it is dropped, then the page shows the too-big message and the map stays empty").
- Give the **exact copy** for headings, buttons and error messages, in English (copy law: skill `i18n`), and say where it lives (`site.ts`, the page, a collection).
- Layout at **375 px and 1280 px**, **Night and Paper** when visuals are in scope.
- Accessibility: keyboard path, focus, accessible names, 44 px targets, reduced motion, alt text.
- SEO when a page is added or moved: URL, title, description, canonical, structured data, redirect for an old URL, sitemap.
- Privacy: name any third party the page contacts and the privacy page line it needs.
- Mark an unresolved product choice with **MVP:** and pick one.
- Bold the few words that define the slice.
- If the work is layout-only, say so and forbid new logic.

Bad: "Make the GPX page nicer." Good: "1. The drop area is at least 200 px tall at 375 px and is a `<label>` for the file input, reachable with Tab."

### Technical Notes

Hints, not a second spec: which components to reuse or extend (from `site-map.md`), new modules under `src/lib/`, workers, content collection changes, testing tier notes (Tier 3 markup vs extracted Tier 1 logic).

### Content and SEO

URL, title, meta description, `h1`, structured data, internal links in and out, redirects. "No new page" if none.

### Out of Scope

Nearby temptations and anything owned by another ID: accounts, uploads, a backend, new analytics, translations, features the app hasn't shipped.

## What a good story is

- A **thin vertical slice** with a hard edge, implementable in one PR by someone who wasn't in the conversation.
- **Test-shaped**: every rule, boundary and failure path in the AC can become a named Vitest test or a Playwright check.
- **Honest about dependencies** and about what the app really does.
- **Stable IDs**: never rewrite a Completed story to sneak in new scope; new work gets a new ID.

## Index (same change as the story file)

1. Add a catalog row to `docs/WEB-index.md` (ID link, Title, Epic, Priority, Status **New**, Depends on).
2. Place it in a wave: Must Have continues wave order; add a wave when needed. Do not reorder others silently.
3. Update "The highest ID used so far".
4. Leave **Current** alone: a New story isn't Current and isn't In Progress.

## Do not

- Implement the story, stub code, or "start it while you're here".
- Set a new file to In Progress or Completed; invent statuses; skip sections.
- Duplicate another story's AC or steal its ownership.
- Promise features the app hasn't shipped.
- Put several unrelated wants in one story.
