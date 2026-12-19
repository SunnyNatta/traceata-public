import { describe, expect, it } from 'vitest';
import { FPS, LENGTHS, type LengthSeconds } from '../../src/scripts/video/spec';
import { maxPhotos, pickPhotos, timeline, type FrameState } from '../../src/scripts/video/timeline';

const states = (length: LengthSeconds, photos: { id: string; fraction: number }[] = []): FrameState[] => {
  const at = timeline(length, photos);
  return Array.from({ length: length * FPS }, (_, i) => at(i));
};

describe('maxPhotos', () => {
  it.each([
    [15, 3],
    [30, 5],
    [60, 5],
  ] as const)('allows %i photos at %i s', (length, expected) => {
    expect(maxPhotos(length)).toBe(expected);
  });
});

describe('pickPhotos', () => {
  const seven = Array.from({ length: 7 }, (_, i) => ({ fraction: i / 6, i }));
  it('picks evenly by route position, first and last kept', () => {
    expect(pickPhotos(seven, 5).map((p) => p.i)).toEqual([0, 2, 3, 5, 6]);
  });
  it('keeps everything that fits', () => {
    expect(pickPhotos(seven.slice(0, 3), 5)).toHaveLength(3);
    expect(pickPhotos([], 5)).toEqual([]);
  });
  it('handles one slot and none', () => {
    expect(pickPhotos(seven, 1).map((p) => p.i)).toEqual([0]);
    expect(pickPhotos(seven, 0)).toEqual([]);
  });
});

describe('timeline', () => {
  it.each(LENGTHS)('has a state for every one of the %i s of frames', (length) => {
    const at = timeline(length, []);
    expect(at((length - 1) * FPS + 29).fraction).toBe(1);
  });
  it('draws the route at a steady pace with no photos, ending at 1 before the outro', () => {
    const list = states(15);
    const outroStart = (15 - 3) * FPS;
    expect(list[0].fraction).toBe(0);
    expect(list[outroStart - 1].fraction).toBe(1);
    for (let i = 1; i < list.length; i++) expect(list[i].fraction).toBeGreaterThanOrEqual(list[i - 1].fraction);
    expect(list[outroStart].fraction).toBe(1);
    expect(list.slice(outroStart).every((s) => s.fraction === 1)).toBe(true);
  });
  it('pushes in linearly over the whole video', () => {
    const list = states(15);
    expect(list[0].zoom).toBe(0);
    expect(list.at(-1)?.zoom).toBe(1);
    expect(list[225].zoom).toBeCloseTo(225 / 449, 9);
  });
  it('holds 1 s on the route, then fades in the end card over 12 frames', () => {
    const list = states(15);
    const cardStart = (15 - 2) * FPS;
    expect(list[cardStart - 1].endCard).toBe(0);
    expect(list[cardStart].endCard).toBe(0);
    expect(list[cardStart + 6].endCard).toBeCloseTo(0.5, 9);
    expect(list[cardStart + 12].endCard).toBe(1);
    expect(list.at(-1)?.endCard).toBe(1);
  });
  it('holds each photo for exactly 45 frames at its fraction and shows nothing else', () => {
    const list = states(30, [
      { id: 'a', fraction: 0.25 },
      { id: 'b', fraction: 0.75 },
    ]);
    for (const id of ['a', 'b']) {
      const held = list.filter((s) => s.photo?.id === id);
      expect(held).toHaveLength(45);
      expect(new Set(held.map((s) => s.fraction)).size).toBe(1);
    }
    expect(list.at(-1)?.photo).toBeNull();
    // The route is monotonic across holds and ends at 1.
    for (let i = 1; i < list.length; i++) expect(list[i].fraction).toBeGreaterThanOrEqual(list[i - 1].fraction);
    expect(list[(30 - 3) * FPS - 1].fraction).toBe(1);
  });
  it('pops a card in over 0.25 s, holds it, and fades it out over the last 0.2 s', () => {
    const list = states(30, [{ id: 'a', fraction: 0.5 }]);
    const held = list.filter((s) => s.photo).map((s) => s.photo?.appear ?? -1);
    expect(held[0]).toBe(0);
    expect(held[7]).toBeCloseTo(7 / 7.5, 9);
    expect(held[8]).toBe(1);
    expect(held[38]).toBe(1);
    expect(held.at(-1)).toBe(0);
    expect(held[39]).toBeCloseTo(5 / 6, 9);
  });
  it('plays two photos at the same place one after the other', () => {
    const list = states(30, [
      { id: 'a', fraction: 0.5 },
      { id: 'b', fraction: 0.5 },
    ]);
    const order = list.filter((s) => s.photo).map((s) => s.photo?.id);
    expect(order.slice(0, 45).every((id) => id === 'a')).toBe(true);
    expect(order.slice(45).every((id) => id === 'b')).toBe(true);
  });
  it('shows a photo at the very start and at the very end', () => {
    const list = states(30, [
      { id: 'first', fraction: 0 },
      { id: 'last', fraction: 1 },
    ]);
    expect(list[0].photo?.id).toBe('first');
    expect(list.filter((s) => s.photo?.id === 'last').every((s) => s.fraction === 1)).toBe(true);
  });
  it('keeps only as many photos as the length allows, picked evenly', () => {
    const many = Array.from({ length: 8 }, (_, i) => ({ id: String(i), fraction: i / 7 }));
    const shown = new Set(states(15, many).flatMap((s) => (s.photo ? [s.photo.id] : [])));
    expect([...shown]).toEqual(['0', '4', '7']);
  });
  it('has the exact frame count for every length, photos or not', () => {
    for (const length of LENGTHS) {
      expect(states(length, [{ id: 'a', fraction: 0.5 }])).toHaveLength(length * FPS);
    }
  });
});
