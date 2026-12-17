import { describe, expect, it } from 'vitest';
import { speedRuns } from '../../src/scripts/gpx/speedRuns';

describe('speedRuns', () => {
  it('draws nothing for fewer than two samples', () => {
    expect(speedRuns([])).toEqual([]);
    expect(speedRuns(['fast'])).toEqual([]);
  });

  it('is one run when the band never changes', () => {
    expect(speedRuns(['slow', 'slow', 'slow'])).toEqual([{ band: 'slow', from: 0, to: 2 }]);
  });

  it('shares the boundary sample between neighbouring runs', () => {
    const runs = speedRuns(['fast', 'fast', 'slow', 'slow', 'crawl']);
    expect(runs).toEqual([
      { band: 'fast', from: 0, to: 2 },
      { band: 'slow', from: 2, to: 4 },
    ]);
  });

  it('has no gaps: every run starts where the last one ended', () => {
    const runs = speedRuns(['fast', 'slow', 'fast', 'stopped', 'stopped', 'cruise']);
    for (let i = 1; i < runs.length; i++) expect(runs[i].from).toBe(runs[i - 1].to);
    expect(runs[0].from).toBe(0);
    expect(runs.at(-1)?.to).toBe(5);
  });

  it('colours a step by the band of the sample it starts from', () => {
    expect(speedRuns(['fast', 'slow'])).toEqual([{ band: 'fast', from: 0, to: 1 }]);
  });
});
