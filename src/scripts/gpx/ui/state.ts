// The viewer's state: the file on show and the visitor's choices. Memory only; nothing is stored.
import type { ViewerResult } from '../read';
import { defaultUnits, type Units } from '../format';
import type { Detent } from '../panelDetents';
import type { Layout } from '../layout';
import type { SpeedScale } from '../speedBands';

export type Mode = 'solid' | 'speed' | 'elevation';
export type Scrub = { source: 'speed' | 'elevation'; index: number };

export type State = {
  file: ViewerResult | null;
  fileName: string;
  units: Units;
  mode: Mode;
  scale: SpeedScale;
  scrub: Scrub | null;
  detent: Detent;
  layout: Layout;
  /** The wide layout's collapse button. */
  collapsed: boolean;
};

type Listener = (state: State, changed: ReadonlySet<keyof State>) => void;

export type Store = {
  get(): State;
  set(patch: Partial<State>): void;
  subscribe(listener: Listener): () => void;
};

export function createStore(): Store {
  let state: State = {
    file: null,
    fileName: '',
    units: defaultUnits(navigator.languages?.[0] ?? navigator.language ?? ''),
    mode: 'solid',
    scale: 'foot',
    scrub: null,
    detent: 'half',
    layout: 'phone',
    collapsed: false,
  };
  const listeners = new Set<Listener>();
  return {
    get: () => state,
    set(patch) {
      const changed = new Set<keyof State>();
      for (const key of Object.keys(patch) as (keyof State)[]) if (patch[key] !== state[key]) changed.add(key);
      if (changed.size === 0) return;
      state = { ...state, ...patch };
      for (const l of listeners) l(state, changed);
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/** The element with this selector inside `root`, or a thrown error naming it: the markup is ours, so a miss is a bug. */
export function need<T extends Element>(root: ParentNode, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`GPX viewer markup is missing ${selector}`);
  return el;
}
