---
name: user-story-status
description: traceata.com story status workflow — WEB-NNN stories with statuses New, In Progress, Completed, Archived, Postponed only; one story In Progress at a time; status, index and site-map updates ship in the same change as the implementation. Always apply when starting, finishing, or changing the status of any docs/WEB-NNN story in this repository.
---

# Story status

Site stories are **WEB-NNN** (the app's US-NNN stories live in the app repo and never govern this site). Every story file `docs/WEB-NNN-*.md` has a **Status** field. Allowed values only:

- **New** — not started in code
- **In Progress** — an agent or developer is implementing it now
- **Completed** — acceptance criteria are met on the site and in tests
- **Archived** — not implemented; parked on purpose. Do not pick it as Current until someone explicitly un-archives it (set it back to **New**)
- **Postponed** — not implemented; the owner pushed it later on purpose. It stays in the index under **Postponed**. Never pick it as Current; set it back to **New** only when the owner brings it back

## When you start a story

1. Open [docs/WEB-index.md](../../../docs/WEB-index.md). Pick the **Current** story (or the next **New** Must Have in wave order if Current is empty). Skip **Archived** and **Postponed**.
2. Set that story's `**Status:**` to **In Progress** in its file **before** writing feature code.
3. Update the index **Current** block and catalog row to match.
4. At most **one** story is In Progress.

## When you finish a story

1. Confirm the acceptance criteria are covered by tests or browser checks, per [docs/testing-standards.md](../../../docs/testing-standards.md), and `npm run verify` is green.
2. Set `**Status:**` to **Completed** in the story file and move the file to `docs/archive/stories/`.
3. In the index: remove the shipped row (the index lists only stories that are not Completed), and point **Current** at the next wave-order **New** story (skip Archived and Postponed). Leave that next story **New** until someone actually starts it.
4. Commit status + index updates in the **same change** as the implementation.

## Do not

- Leave a story In Progress after its work merged.
- Mark Completed if only docs or stubs exist.
- Invent statuses (Todo, Done, Draft, Current). "Current" is a pointer in the index, not a status.
- Start an **Archived** story unless the user explicitly un-archives it, or a **Postponed** one unless the owner brings it back.

## Site map upkeep

`site-map.md` (repo root) catalogues pages, components and modules. When you **create, move, rename, or delete** a page, component, template or module — or add new functionality — **update its entry in `site-map.md` in the same change** (right section, one line: name, location, responsibility). Read it first to find pieces to reuse (skill `astro-components`).
