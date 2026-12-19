import { describe, expect, it } from 'vitest';
import {
  availableTools,
  landingLine,
  unavailableReason,
  toolFromHash,
  WORKSPACE_TOOLS,
  type WorkspaceToolId,
} from '../../src/scripts/workspace/tools';

describe('workspace tools registry', () => {
  it('lists View, Trim and Merge in registry order', () => {
    expect(WORKSPACE_TOOLS.map((t) => t.id)).toEqual([
      'view',
      'trim',
      'clean',
      'split',
      'merge',
      'export',
      'photos',
      'video',
    ]);
  });
  it('marks only Merge as growing the area to frame again after Apply', () => {
    expect(WORKSPACE_TOOLS.filter((t) => t.growsArea).map((t) => t.id)).toEqual(['merge']);
  });
  it('gives every tool a unique hash and a label', () => {
    expect(new Set(WORKSPACE_TOOLS.map((t) => t.hash)).size).toBe(WORKSPACE_TOOLS.length);
    for (const t of WORKSPACE_TOOLS) expect(t.label).not.toBe('');
  });
  it('enables every tool for a file with a track', () => {
    expect(availableTools({ hasTrack: true, hasTimes: true }).every((a) => a.enabled)).toBe(true);
  });
  it('disables a tool that needs a track for a file without one, and keeps View', () => {
    const list = availableTools({ hasTrack: false, hasTimes: false });
    expect(list.find((a) => a.tool.id === 'view')?.enabled).toBe(true);
    expect(list.find((a) => a.tool.id === 'trim')?.enabled).toBe(false);
  });
  it('disables Split for a file without a track and lands it on /split-gpx-file/', () => {
    expect(availableTools({ hasTrack: false, hasTimes: false }).find((a) => a.tool.id === 'split')?.enabled).toBe(
      false,
    );
    expect(WORKSPACE_TOOLS.find((t) => t.id === 'split')).toMatchObject({ label: 'Split', landing: 'split-gpx-file' });
  });
  it('disables Clean for a file without a track and lands it on /gpx-cleaner/', () => {
    expect(availableTools({ hasTrack: false, hasTimes: false }).find((a) => a.tool.id === 'clean')?.enabled).toBe(
      false,
    );
    expect(WORKSPACE_TOOLS.find((t) => t.id === 'clean')).toMatchObject({
      label: 'Clean',
      hash: 'clean',
      verb: 'clean',
      landing: 'gpx-cleaner',
    });
  });
  it('keeps Export available for a file without a track and lands it on /gpx-converter/', () => {
    expect(availableTools({ hasTrack: false, hasTimes: false }).find((a) => a.tool.id === 'export')?.enabled).toBe(
      true,
    );
    expect(WORKSPACE_TOOLS.find((t) => t.id === 'export')).toMatchObject({
      label: 'Export',
      hash: 'export',
      verb: 'convert',
      landing: 'gpx-converter',
    });
  });
  it('keeps Merge available for a file without a track, as it needs nothing', () => {
    expect(availableTools({ hasTrack: false, hasTimes: false }).find((a) => a.tool.id === 'merge')?.enabled).toBe(true);
  });
  it('registers Photos with the geotag landing page, needing times in the track', () => {
    expect(WORKSPACE_TOOLS.find((t) => t.id === 'photos')).toMatchObject({
      label: 'Photos',
      hash: 'photos',
      needs: 'times',
      verb: 'see photos on',
      landing: 'geotag-photos',
    });
  });
  it('turns Photos off for a track without times, but leaves the other track tools on', () => {
    const list = availableTools({ hasTrack: true, hasTimes: false });
    expect(list.find((a) => a.tool.id === 'photos')?.enabled).toBe(false);
    expect(list.find((a) => a.tool.id === 'trim')?.enabled).toBe(true);
    expect(availableTools({ hasTrack: true, hasTimes: true }).find((a) => a.tool.id === 'photos')?.enabled).toBe(true);
  });
  it('says why a tool is off', () => {
    const tool = (id: string) => {
      const found = WORKSPACE_TOOLS.find((t) => t.id === id);
      if (!found) throw new Error(id);
      return found;
    };
    expect(unavailableReason(tool('trim'))).toBe('Needs a recorded track');
    expect(unavailableReason(tool('photos'))).toBe('Needs times in the track to place photos');
  });
  it.each([
    ['#trim', 'trim'],
    ['#photos', 'photos'],
    ['trim', 'trim'],
    ['#TRIM', 'trim'],
    ['#view', 'view'],
    ['#merge', 'merge'],
    ['#split', 'split'],
    ['#clean', 'clean'],
    ['#export', 'export'],
  ] as const)('reads the hash %s', (hash, id) => {
    expect(toolFromHash(hash)).toBe(id);
  });
  it.each([[''], ['#'], ['#nope']])('ignores the hash %j', (hash) => {
    expect(toolFromHash(hash)).toBeNull();
  });
  it('builds the landing line from the live modes only', () => {
    const line = landingLine('trim');
    expect(line.before + line.link + line.after).toBe(
      'Opens in the Traceata GPX workspace, where you can also view, clean, split, merge, convert, see photos on, and make a video of the same file.',
    );
    expect(line.link).toBe('Traceata GPX workspace');
    expect(landingLine('merge').after).toBe(
      ', where you can also view, trim, clean, split, convert, see photos on, and make a video of the same file.',
    );
  });
  it('lists Video last, needing a track, landing on /gpx-to-video/', () => {
    expect(WORKSPACE_TOOLS.at(-1)).toMatchObject({
      id: 'video',
      label: 'Video',
      hash: 'video',
      needs: 'track',
      verb: 'make a video of',
      landing: 'gpx-to-video',
    });
    expect(availableTools({ hasTrack: false, hasTimes: false }).find((a) => a.tool.id === 'video')?.enabled).toBe(
      false,
    );
    expect(unavailableReason(WORKSPACE_TOOLS.at(-1) ?? WORKSPACE_TOOLS[0])).toBe('Needs a recorded track');
    expect(toolFromHash('#video')).toBe('video');
  });
  it('leaves out the current mode from the landing line', () => {
    const ids: WorkspaceToolId[] = WORKSPACE_TOOLS.map((t) => t.id);
    expect(ids).toContain('trim');
    expect(landingLine('view').after).toContain('trim');
    expect(landingLine('view').after).not.toContain('view');
  });
});
