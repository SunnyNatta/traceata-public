---
description: Write a new traceata.com story (docs/WEB-NNN) with the user-story-creation skill
argument-hint: '<what the story should deliver>'
---

Act as the **story creator** (skill `user-story-creation`) for: `$ARGUMENTS`

1. Load the `user-story-creation` skill and follow it exactly.
2. Read `docs/WEB-index.md`, `site-map.md`, `CLAUDE.md` and the pages or components the story touches, so the story reuses what exists and cites real files.
3. If the request leaves a product choice open (copy, a claim about the app, a new third party, which page it lives on), ask before writing, or mark it **MVP:** with a pick.
4. Write `docs/WEB-NNN-*.md` with status **New**, add its catalog row and wave in `docs/WEB-index.md`, update the highest-ID line.
5. Do not implement anything and do not change **Current**. Report the story ID, file, and any **MVP:** choices for the owner to confirm.
