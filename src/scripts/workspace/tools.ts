// The workspace's tool registry: which modes exist, in tab order, what each needs and where it lands.
// Pure; a mode's code is loaded on first entry through `load`.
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
  { id: 'view', label: 'View', hash: 'view', needs: 'nothing', verb: 'view' },
  {
    id: 'trim',
    label: 'Trim',
    hash: 'trim',
    needs: 'track',
    verb: 'trim',
    landing: 'gpx-trimmer',
    load: () => import('./modes/trim'),
  },
  {
    id: 'clean',
    label: 'Clean',
    hash: 'clean',
    needs: 'track',
    verb: 'clean',
    landing: 'gpx-cleaner',
    load: () => import('./modes/clean'),
  },
  {
    id: 'split',
    label: 'Split',
    hash: 'split',
    needs: 'track',
    verb: 'split',
    landing: 'split-gpx-file',
    load: () => import('./modes/split'),
  },
  {
    id: 'merge',
    label: 'Merge',
    hash: 'merge',
    needs: 'nothing',
    verb: 'merge',
    landing: 'merge-gpx-files',
    growsArea: true,
    load: () => import('./modes/merge'),
  },
  {
    id: 'export',
    label: 'Export',
    hash: 'export',
    needs: 'nothing',
    verb: 'convert',
    landing: 'gpx-converter',
    load: () => import('./modes/export'),
  },
  {
    id: 'photos',
    label: 'Photos',
    hash: 'photos',
    needs: 'times',
    verb: 'see photos on',
    landing: 'geotag-photos',
    load: () => import('./modes/photos'),
  },
  {
    id: 'video',
    label: 'Video',
    hash: 'video',
    needs: 'track',
    verb: 'make a video of',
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
  return tool.needs === 'times' ? 'Needs times in the track to place photos' : 'Needs a recorded track';
}

/** The tool a URL hash names (`#trim`), or null for none or an unknown one. */
export function toolFromHash(hash: string): WorkspaceToolId | null {
  const name = hash.replace(/^#/, '').toLowerCase();
  return WORKSPACE_TOOLS.find((t) => t.hash === name)?.id ?? null;
}

/** The one line under a landing page's drop card, in three parts so the page can link the middle. */
export function landingLine(currentId: WorkspaceToolId): { before: string; link: string; after: string } {
  const others = WORKSPACE_TOOLS.filter((t) => t.id !== currentId).map((t) => t.verb);
  const list = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(others);
  return {
    before: 'Opens in the ',
    link: 'Traceata GPX workspace',
    after: others.length > 0 ? `, where you can also ${list} the same file.` : '.',
  };
}
