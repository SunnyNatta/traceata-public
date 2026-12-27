---
description: Implement the next set of site stories, one fresh agent per story (TDD, browser-verified, committed)
argument-hint: '[optional: number of stories, or story IDs, e.g. 3 or WEB-004 WEB-005]'
---

Implement the next set of traceata.com stories. Scope from the arguments: `$ARGUMENTS` (empty = work through the stories in `docs/WEB-index.md` wave order, starting at **Current**, until none are ready).

## Loop

For each story, in `docs/WEB-index.md` order:

1. **Spawn a new `story-implementer` agent** (Agent tool, `subagent_type: story-implementer`, defined in `.claude/agents/story-implementer.md`) for that story. One fresh agent per story; never implement a story in this session and never reuse an agent for the next story. Wait for it to finish before spawning the next (strictly sequential: one build and one Playwright run at a time).
2. When the agent reports done, check its report (tests green, screenshots saved, commit made), then spawn the next story's agent. Stop and report if a story is blocked, needs an owner decision (copy, a claim about the app, a new dependency or third party), or is Archived or Postponed.

## Brief for each story agent

The agent definition carries the workflow (skills, TDD, browser-verify, status, site map, commit, report). The prompt only adds this run's settings:

- The story ID.
- Commit to this run's feature branch (never `main`) and push it. Before the first story, create that branch off an up-to-date `origin/main`.
- Skip the full `npm run verify`: run targeted unit tests, `npm run check`, `npm run lint` and the story's browser checks only (the parent runs `verify` once at the end).
- Copy the showcase screenshots to `~/Documents/WEB-NNN-screenshots/` without asking.

## After the last story

Run once, yourself: `npm run verify`. Fix or report any failure, then summarise: stories shipped, commits, screenshot folders, and anything left open.
