import { describe, expect, it } from 'vitest';
import routes, { toRoute } from '../src/data/routes';

const raw = { viewBox: [520, 400], path: 'M0 0 L1 1', start: [0, 0], end: [1, 1] };

describe('toRoute', () => {
  it('turns pairs into a typed route', () => {
    expect(toRoute(raw)).toEqual({ viewBox: [520, 400], path: 'M0 0 L1 1', start: [0, 0], end: [1, 1] });
  });

  it.each([
    ['viewBox', { ...raw, viewBox: [520] }],
    ['start', { ...raw, start: [0, 0, 0] }],
    ['end', { ...raw, end: [] }],
  ])('rejects a %s that is not a pair', (name, bad) => {
    expect(() => toRoute(bad)).toThrow(`Route ${name} must be [x, y]`);
  });

  it('rejects an empty path', () => {
    expect(() => toRoute({ ...raw, path: '  ' })).toThrow('Route path is empty');
  });

  it('loads every listed route', () => {
    expect(Object.keys(routes)).toContain('mexico');
  });
});
