// The site's shared words in English: page labels, menu, nav, footer and the language picker. Page labels,
// menu headings and tools come from src/site.ts, their one home; this file adds the words of the frame.
import { MENU, MENU_LABELS, PAGES, TOOLS, TOOL_GROUPS, type ListedPageId, type ToolGroup } from '../../../site';

export type { ListedPageId };

export type SiteCopy = {
  /** Header (`nav`), footer (`footer`) and menu (`menu`, when the footer label reads too short) labels. */
  pages: Record<ListedPageId, { nav: string; footer: string; menu?: string }>;
  /** The menu's group headings, in MENU order. */
  menuHeadings: string[];
  toolGroups: Record<ToolGroup, { heading: string; intro: string }>;
  /** Each tool's name and one-line summary, keyed by its page id. */
  tools: Partial<Record<ListedPageId, { name: string; summary: string }>>;
  nav: {
    mainNav: string;
    getApp: string;
    menu: string;
    closeMenu: string;
    help: string;
    emailSupport: string;
    downloadCta: string;
    /** The picker's heading and the button's accessible name; `{language}` is the current one. */
    language: string;
    changeLanguage: string;
  };
  footer: { siteNav: string; home: string; support: string; tagline: string };
};

const pages = Object.fromEntries(
  PAGES.map((p) => [p.id, { nav: p.nav, footer: p.footer, ...(MENU_LABELS[p.id] ? { menu: MENU_LABELS[p.id] } : {}) }]),
) as SiteCopy['pages']; // PAGES lists every ListedPageId (checked by tests/i18n.test.ts)

const copy: SiteCopy = {
  pages,
  menuHeadings: MENU.map((g) => g.heading),
  toolGroups: Object.fromEntries(
    TOOL_GROUPS.map((g) => [g.id, { heading: g.heading, intro: g.intro }]),
  ) as SiteCopy['toolGroups'],
  tools: Object.fromEntries(TOOLS.map((t) => [t.id, { name: t.name, summary: t.summary }])),
  nav: {
    mainNav: 'Main',
    getApp: 'Get the app',
    menu: 'Menu',
    closeMenu: 'Close menu',
    help: 'Help',
    emailSupport: 'Email support',
    downloadCta: 'Download on the App Store',
    language: 'Language',
    changeLanguage: 'Language: {language}. Change language',
  },
  footer: {
    siteNav: 'Site',
    home: 'Home',
    support: 'Support',
    tagline: 'An iPhone app. No account, no cloud.',
  },
};

export default copy;
