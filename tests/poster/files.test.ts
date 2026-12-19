import { describe, expect, it } from 'vitest';
import {
  admitFiles,
  failureSummary,
  FAIL_MESSAGES,
  filesLine,
  limitMessage,
  MAX_FILE_BYTES,
  MAX_FILES,
  MAX_TOTAL_BYTES,
  readingProgress,
  untimedHint,
} from '../../src/scripts/poster/files';

const MB = 1024 * 1024;
const files = (n: number, size = 1000) => Array.from({ length: n }, (_, i) => ({ name: `f${i}.gpx`, size }));

describe('admitFiles', () => {
  it('takes everything under the limits', () => {
    const r = admitFiles({ count: 0, bytes: 0 }, files(5));
    expect(r).toMatchObject({ skipped: 0, reason: null });
    expect(r.accepted).toHaveLength(5);
  });

  it('allows exactly 1,000 files and skips the rest', () => {
    const r = admitFiles({ count: 0, bytes: 0 }, files(1001));
    expect(r.accepted).toHaveLength(MAX_FILES);
    expect(r).toMatchObject({ skipped: 1, reason: 'count' });
  });

  it('counts files already held', () => {
    const r = admitFiles({ count: 998, bytes: 0 }, files(5));
    expect(r.accepted).toHaveLength(2);
    expect(r).toMatchObject({ skipped: 3, reason: 'count' });
  });

  it('allows exactly 500 MB in total and skips the file that would pass it', () => {
    const r = admitFiles({ count: 0, bytes: MAX_TOTAL_BYTES - 2000 }, files(3, 1000));
    expect(r.accepted).toHaveLength(2);
    expect(r).toMatchObject({ skipped: 1, reason: 'bytes' });
  });

  it('sets aside a file over 100 MB without using up the limits', () => {
    const big = { name: 'big.gpx', size: MAX_FILE_BYTES + 1 };
    const exactly = { name: 'edge.gpx', size: MAX_FILE_BYTES };
    const r = admitFiles({ count: 0, bytes: 0 }, [big, exactly]);
    expect(r.tooBig).toEqual([big]);
    expect(r.accepted).toEqual([exactly]);
    expect(r).toMatchObject({ skipped: 0, reason: null });
  });

  it('stops at the first file that does not fit, so order is kept', () => {
    const r = admitFiles({ count: 0, bytes: MAX_TOTAL_BYTES - 150 * 1 }, [
      { name: 'a', size: 100 },
      { name: 'b', size: 100 },
      { name: 'c', size: 10 },
    ]);
    expect(r.accepted.map((f) => f.name)).toEqual(['a']);
    expect(r.skipped).toBe(2);
  });

  it('takes the 500 MB of a few 100 MB files', () => {
    const r = admitFiles({ count: 0, bytes: 0 }, files(6, 100 * MB));
    expect(r.accepted).toHaveLength(5);
    expect(r.reason).toBe('bytes');
  });
});

describe('messages', () => {
  it('says why files were left out, in the words of the story', () => {
    expect(limitMessage(7, 'count')).toBe('Only 1,000 files can go on one poster. 7 files were not added.');
    expect(limitMessage(1, 'count')).toBe('Only 1,000 files can go on one poster. 1 file was not added.');
    expect(limitMessage(3, 'bytes')).toBe(
      'These files add up to more than 500 MB, which is more than the poster can read. 3 files were not added.',
    );
  });

  it('says nothing when nothing was skipped', () => {
    expect(limitMessage(0, null)).toBeNull();
    expect(limitMessage(0, 'count')).toBeNull();
    expect(limitMessage(2, null)).toBeNull();
  });

  it('reports reading progress', () => {
    expect(readingProgress(3, 1200)).toBe('Reading 3 of 1,200 files…');
  });

  it('counts failures', () => {
    expect(failureSummary(4)).toBe("4 files couldn't be read and were left out.");
    expect(failureSummary(1)).toBe("1 file couldn't be read and was left out.");
  });

  it('has a reason for every failure', () => {
    expect(Object.keys(FAIL_MESSAGES).sort()).toEqual(['empty', 'no-track', 'not-gpx', 'too-big', 'unreadable']);
    for (const text of Object.values(FAIL_MESSAGES)) expect(text.length).toBeGreaterThan(5);
  });

  it('hints at files without times', () => {
    expect(untimedHint(0)).toBeNull();
    expect(untimedHint(1)).toBe('1 file without times only appears on All years.');
    expect(untimedHint(12)).toBe('12 files without times only appear on All years.');
  });

  it('counts the files on the poster', () => {
    expect(filesLine(1)).toBe('1 file added');
    expect(filesLine(23)).toBe('23 files added');
  });
});
