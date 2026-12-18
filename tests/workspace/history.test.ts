import { describe, expect, it } from 'vitest';
import { createHistory } from '../../src/scripts/workspace/history';

describe('history', () => {
  it('starts at the opened version with no steps and nothing unsaved', () => {
    const h = createHistory('v0');
    expect(h.current).toBe('v0');
    expect(h.steps).toBe(0);
    expect(h.canUndo).toBe(false);
    expect(h.unsaved).toBe(false);
    expect(h.lastLabel).toBeNull();
  });
  it('pushes versions with labels', () => {
    const h = createHistory('v0');
    h.push('v1', 'Trimmed 1 km');
    expect(h.current).toBe('v1');
    expect(h.steps).toBe(1);
    expect(h.canUndo).toBe(true);
    expect(h.unsaved).toBe(true);
    expect(h.lastLabel).toBe('Trimmed 1 km');
  });
  it('undoes one step and returns the version and the undone label', () => {
    const h = createHistory('v0');
    h.push('v1', 'one');
    h.push('v2', 'two');
    expect(h.undo()).toEqual({ version: 'v1', label: 'two' });
    expect(h.current).toBe('v1');
    expect(h.steps).toBe(1);
    expect(h.lastLabel).toBe('one');
  });
  it('does nothing when there is nothing to undo', () => {
    const h = createHistory('v0');
    expect(h.undo()).toBeNull();
    expect(h.current).toBe('v0');
  });
  it('keeps at most ten steps and drops older versions', () => {
    const h = createHistory(0);
    for (let i = 1; i <= 12; i++) h.push(i, `s${i}`);
    let undone = 0;
    while (h.undo()) undone++;
    expect(undone).toBe(10);
    expect(h.current).toBe(2);
    expect(h.canUndo).toBe(false);
  });
  it('honours a smaller limit', () => {
    const h = createHistory('a', 2);
    h.push('b', '1');
    h.push('c', '2');
    h.push('d', '3');
    h.undo();
    h.undo();
    expect(h.undo()).toBeNull();
    expect(h.current).toBe('b');
  });
  it('marks saved and unsaved again after a new step', () => {
    const h = createHistory('v0');
    h.push('v1', 'one');
    h.markSaved();
    expect(h.unsaved).toBe(false);
    h.push('v2', 'two');
    expect(h.unsaved).toBe(true);
  });
  it('is saved again when undo returns to the saved version, unsaved when it goes past it', () => {
    const h = createHistory('v0');
    h.push('v1', 'one');
    h.markSaved();
    h.push('v2', 'two');
    h.undo();
    expect(h.unsaved).toBe(false);
    h.undo();
    expect(h.unsaved).toBe(true);
  });
  it('stays unsaved when the saved version was dropped by the limit', () => {
    const h = createHistory(0, 2);
    h.push(1, 'a');
    h.markSaved();
    h.push(2, 'b');
    h.push(3, 'c');
    h.push(4, 'd');
    h.undo();
    h.undo();
    expect(h.current).toBe(2);
    expect(h.unsaved).toBe(true);
  });
});
