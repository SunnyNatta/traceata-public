# WEB-019: App Store links show which kind of page they came from

**Epic:** Infrastructure
**Priority:** Must Have
**Status:** In Progress
**Depends on:** —

## Story

As someone who found Traceata through a page on this site,
I want the App Store link to open the app's page as it always has,
So that the maker can see which kinds of page help people find the app, without tracking me.

## Context

Every App Store link on the site is the same plain link today, so App Store Connect can't tell a download that started on a GPX tool from one that started on the blog. Apple's campaign links solve this with two values in the link: a provider token (`pt`, one per developer account) and a campaign name (`ct`). App Store Connect then shows totals per campaign, and only once a campaign has at least five first-time downloads. That is why this story uses **five campaigns**, not one per page.

This story owns **the App Store link's address on every page**. Page copy, new pages and tool messages are later stories.

Product law: no cookie, script, third party or per-visitor value is added. The link names a kind of page, never a person.

## Acceptance Criteria

1. Every visible App Store link to Traceata (header button, menu button, badge, tool page link, Photos mode link) carries the campaign of the page it is on.
2. The campaigns are: **`site-tools`** for the tools hub and every tool page; **`site-switch`** for the "alternative" pages; **`site-activity`** for the five activity pages; **`site-blog`** for the blog index and posts; **`site-home`** for every other page.
3. A tool added to `TOOLS` gets `site-tools` with no other change.
4. The link is `https://apps.apple.com/app/apple-store/id6839419490?pt=<token>&ct=<campaign>&mt=8`.
5. Given no provider token is set, then every link is the plain `https://apps.apple.com/app/id6839419490`, so a missing token never breaks a link.
6. Structured data keeps the plain link, and links to other apps are unchanged.
7. The privacy page says that App Store links name the kind of page they are on and that Apple shows only totals.
8. Layout, copy and accessible names of the links don't change.

## Technical Notes

- `src/site.ts` (Tier 1): `APP_STORE_PROVIDER_TOKEN`, `campaignForPage(id)`, `appStoreUrl(campaign, token?)`. The token is public once it is in a link, so it isn't a secret.
- `AppStoreBadge` takes `current`, like `SiteNav` and `ToolPage`.
- Unit tests cover the mapping and both link forms; Playwright checks the links on every published page.

## Content and SEO

- No new page. Privacy page: one paragraph under the website section.

## Out of Scope

- The Smart App Banner, which Safari draws itself.
- Any other analytics, and a campaign per page.
