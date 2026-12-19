import { afterEach, describe, expect, it, vi } from 'vitest';
import { canShareFiles } from '../../src/scripts/tools/share';

type Probe = { files: File[] };
const withNavigator = (canShare: unknown) => vi.stubGlobal('navigator', { canShare });

afterEach(() => vi.unstubAllGlobals());

describe('canShareFiles', () => {
  it('probes with a JPEG file by default', () => {
    const seen: File[] = [];
    withNavigator((data: Probe) => {
      seen.push(...data.files);
      return true;
    });
    expect(canShareFiles()).toBe(true);
    expect(seen[0]).toMatchObject({ name: 'a.jpg', type: 'image/jpeg' });
  });
  it('probes with an MP4 file when asked for one', () => {
    const seen: File[] = [];
    withNavigator((data: Probe) => {
      seen.push(...data.files);
      return true;
    });
    expect(canShareFiles('video/mp4')).toBe(true);
    expect(seen[0]).toMatchObject({ name: 'a.mp4', type: 'video/mp4' });
  });
  it('is false when the browser says no, cannot be asked, or throws', () => {
    withNavigator(() => false);
    expect(canShareFiles('video/mp4')).toBe(false);
    withNavigator(undefined);
    expect(canShareFiles()).toBe(false);
    withNavigator(() => {
      throw new Error('denied');
    });
    expect(canShareFiles()).toBe(false);
  });
});
