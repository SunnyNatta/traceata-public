// The workspace's tool registry: which modes exist, in tab order, what each needs and where it lands.
// Pure; a mode's code is loaded on first entry through `load`.
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/workspace';
import type { WorkspaceUi } from '../../i18n/ui/workspace/en';
import type { PageId } from '../../site';
import type { ToolModule } from './contract';

export type WorkspaceToolId = 'view' | 'trim' | 'clean' | 'split' | 'merge' | 'export' | 'photos' | 'video';

export type WorkspaceTool = {
  id: WorkspaceToolId;
  /** The tab's name. */
  label: string;
  /** The URL hash on the viewer page, without `#`. */
  hash: string;
  /** What the mode needs from the open file. */
  needs: 'nothing' | 'track' | 'times';
  /** The verb for "where you can also …" lines. */
  verb: string;
  /** The landing page that opens the workspace in this mode. */
  landing?: PageId;
  /** The result can cover more ground than the file did (Merge), so the map is framed again after Apply. */
  growsArea?: boolean;
  /** Loads the mode's code; absent for View, which is the panel itself. */
  load?: () => Promise<ToolModule>;
};

/** Tab order. Later stories add their modes here. */
export const WORKSPACE_TOOLS: readonly WorkspaceTool[] = [
  { id: 'view', label: ui.tools.view.label, hash: 'view', needs: 'nothing', verb: ui.tools.view.verb },
  {
    id: 'trim',
    label: ui.tools.trim.label,
    hash: 'trim',
    needs: 'track',
    verb: ui.tools.trim.verb,
    landing: 'gpx-trimmer',
    load: () => import('./modes/trim'),
  },
  {
    id: 'clean',
    label: ui.tools.clean.label,
    hash: 'clean',
    needs: 'track',
    verb: ui.tools.clean.verb,
    landing: 'gpx-cleaner',
    load: () => import('./modes/clean'),
  },
  {
    id: 'split',
    label: ui.tools.split.label,
    hash: 'split',
    needs: 'track',
    verb: ui.tools.split.verb,
    landing: 'split-gpx-file',
    load: () => import('./modes/split'),
  },
  {
    id: 'merge',
    label: ui.tools.merge.label,
    hash: 'merge',
    needs: 'nothing',
    verb: ui.tools.merge.verb,
    landing: 'merge-gpx-files',
    growsArea: true,
    load: () => import('./modes/merge'),
  },
  {
    id: 'export',
    label: ui.tools.export.label,
    hash: 'export',
    needs: 'nothing',
    verb: ui.tools.export.verb,
    landing: 'gpx-converter',
    load: () => import('./modes/export'),
  },
  {
    id: 'photos',
    label: ui.tools.photos.label,
    hash: 'photos',
    needs: 'times',
    verb: ui.tools.photos.verb,
    landing: 'geotag-photos',
    load: () => import('./modes/photos'),
  },
  {
    id: 'video',
    label: ui.tools.video.label,
    hash: 'video',
    needs: 'track',
    verb: ui.tools.video.verb,
    landing: 'gpx-to-video',
    load: () => import('./modes/video'),
  },
];

export type AvailableTool = { tool: WorkspaceTool; enabled: boolean };

/** Every tool with whether the file allows it (a mode that needs a track is off for a file without one; one that needs times, for a track without them). */
export function availableTools(file: { hasTrack: boolean; hasTimes: boolean }): AvailableTool[] {
  return WORKSPACE_TOOLS.map((tool) => ({
    tool,
    enabled: tool.needs === 'nothing' || (tool.needs === 'track' ? file.hasTrack : file.hasTrack && file.hasTimes),
  }));
}

/** What a tab says while its tool is off. */
export function unavailableReason(tool: WorkspaceTool): string {
  return tool.needs === 'times' ? ui.unavailable.times : ui.unavailable.track;
}

/** The tool a URL hash names (`#trim`), or null for none or an unknown one. */
export function toolFromHash(hash: string): WorkspaceToolId | null {
  const name = hash.replace(/^#/, '').toLowerCase();
  return WORKSPACE_TOOLS.find((t) => t.hash === name)?.id ?? null;
}

/**
 * The one line under a landing page's drop card, in three parts so the page can link the middle. Built at build time
 * too, so the page passes its own language's words and tag; in the browser they are the page's.
 */
export function landingLine(
  currentId: WorkspaceToolId,
  words: WorkspaceUi = ui,
  locale: string = intlTag(),
): { before: string; link: string; after: string } {
  const others = WORKSPACE_TOOLS.filter((t) => t.id !== currentId).map((t) => words.tools[t.id].verb);
  const list = new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' }).format(others);
  const template = others.length > 0 ? words.landing.line : words.landing.alone;
  const [before = '', after = ''] = fill(template, { list }).split('{link}');
  return { before, link: words.landing.link, after };
}
