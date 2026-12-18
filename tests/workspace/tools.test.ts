import { describe, expect, it } from 'vitest';
import {
  availableTools,
  landingLine,
  toolFromHash,
  WORKSPACE_TOOLS,
  type WorkspaceToolId,
} from '../../src/scripts/workspace/tools';

describe('workspace tools registry', () => {
  it('lists View first, then Trim, in registry order', () => {
    expect(WORKSPACE_TOOLS.map((t) => t.id)).toEqual(['view', 'trim']);
  });
  it('gives every tool a unique hash and a label', () => {
    expect(new Set(WORKSPACE_TOOLS.map((t) => t.hash)).size).toBe(WORKSPACE_TOOLS.length);
    for (const t of WORKSPACE_TOOLS) expect(t.label).not.toBe('');
  });
  it('enables every tool for a file with a track', () => {
    expect(availableTools({ hasTrack: true }).map((a) => a.enabled)).toEqual([true, true]);
  });
  it('disables a tool that needs a track for a file without one, and keeps View', () => {
    const list = availableTools({ hasTrack: false });
    expect(list.find((a) => a.tool.id === 'view')?.enabled).toBe(true);
    expect(list.find((a) => a.tool.id === 'trim')?.enabled).toBe(false);
  });
  it.each([
    ['#trim', 'trim'],
    ['trim', 'trim'],
    ['#TRIM', 'trim'],
    ['#view', 'view'],
  ] as const)('reads the hash %s', (hash, id) => {
    expect(toolFromHash(hash)).toBe(id);
  });
  it.each([[''], ['#'], ['#nope'], ['#clean']])('ignores the hash %j', (hash) => {
    expect(toolFromHash(hash)).toBeNull();
  });
  it('builds the landing line from the live modes only', () => {
    const line = landingLine('trim');
    expect(line.before + line.link + line.after).toBe(
      'Opens in the Traceata GPX workspace, where you can also view the same file.',
    );
    expect(line.link).toBe('Traceata GPX workspace');
  });
  it('leaves out the current mode from the landing line', () => {
    const ids: WorkspaceToolId[] = WORKSPACE_TOOLS.map((t) => t.id);
    expect(ids).toContain('trim');
    expect(landingLine('view').after).toContain('trim');
    expect(landingLine('view').after).not.toContain('view');
  });
});
