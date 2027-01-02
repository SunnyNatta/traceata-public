// The info panel's behaviour: three heights with drag and keyboard on phones (TripInfoPanel in the app),
// a floating column on wider screens, the More menu and the collapse button.
import { fill } from '../../../i18n/copy';
import { ui } from '../../../i18n/ui/workspace';
import type { Layout } from '../layout';
import {
  chromeValues,
  contentDragMovesPanel,
  cycled,
  DETENT_WORDS,
  heights,
  lowered,
  mapControlsLift,
  raised,
  settle,
  showsHeaderDivider,
  TOP_GAP,
  type Detent,
  type PanelHeights,
} from '../panelDetents';
import { need, type Store } from './state';

const SETTLE_MS = 280;
const RISE_MS = 300;
const MOVED_PX = 4;
const VELOCITY_WINDOW_MS = 100;
const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

export type Panel = {
  show(startAt: Detent): void;
  setLayout(layout: Layout): void;
  /** Re-measures after the stage changed size or the header changed height. */
  refresh(): void;
  setDetent(detent: Detent, animate: boolean): void;
  heights(): PanelHeights;
  /** CSS px of the stage the panel covers from the bottom, inset included (phone). */
  covered(): number;
  /** Height of the header (kicker and title), for the collapsed wide panel. */
  headerHeight(): number;
  closeMenu(): void;
};

type Hooks = { onSettled(detent: Detent): void; onCollapsed(collapsed: boolean): void };

type Drag = {
  startY: number;
  startHeight: number;
  height: number;
  samples: { t: number; y: number }[];
  moved: boolean;
};

export function createPanel(stage: HTMLElement, store: Store, hooks: Hooks): Panel {
  const panel = need<HTMLElement>(stage, '[data-gpxv-panel]');
  const top = need<HTMLElement>(panel, '[data-gpxv-drag]');
  const grabber = need<HTMLButtonElement>(panel, '[data-gpxv-grabber]');
  const body = need<HTMLElement>(panel, '[data-gpxv-body]');
  const more = need<HTMLButtonElement>(panel, '[data-gpxv-more]');
  const menu = need<HTMLElement>(panel, '[data-gpxv-menu]');
  const collapse = need<HTMLButtonElement>(panel, '[data-gpxv-collapse]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  let detent: Detent = 'half';
  let timer = 0;
  let drag: Drag | null = null;
  let suppressClick = false;
  let pressedGrabber = false;

  const isPhone = () => store.get().layout === 'phone';
  const stageHeight = () => stage.clientHeight;
  const measured = (): PanelHeights => heights(stageHeight() - TOP_GAP, top.offsetHeight);

  /** The chrome (inset, radii) and the map controls' lift for a panel `height` tall. */
  function setChrome(height: number, h: PanelHeights) {
    const chrome = chromeValues(height, h);
    const s = panel.style;
    s.setProperty('--gpxv-inset', `${chrome.inset}px`);
    s.setProperty('--gpxv-top-r', `${chrome.topRadius}px`);
    s.setProperty('--gpxv-bottom-r', `${chrome.bottomRadius}px`);
    stage.style.setProperty('--gpxv-lift', `${mapControlsLift(height + chrome.inset, stageHeight())}px`);
  }

  /** The panel keeps its full height and slides: only a transform changes while it moves. */
  function slide(height: number, h: PanelHeights) {
    panel.style.setProperty('--gpxv-h', `${h.full}px`);
    panel.style.setProperty('--gpxv-ty', `${h.full - height}px`);
    setChrome(height, h);
  }

  function clearVars() {
    for (const name of ['--gpxv-h', '--gpxv-ty', '--gpxv-inset', '--gpxv-top-r', '--gpxv-bottom-r']) {
      panel.style.removeProperty(name);
    }
    stage.style.removeProperty('--gpxv-lift');
    panel.style.transition = '';
  }

  function label() {
    grabber.setAttribute('aria-label', fill(ui.panel.grabber, { height: DETENT_WORDS[detent] }));
    panel.dataset.detent = detent;
    stage.dataset.detent = detent;
    store.set({ detent });
  }

  function updateDivider() {
    const atTop = body.scrollTop <= 0;
    panel.toggleAttribute('data-divider', isPhone() ? showsHeaderDivider(detent, atTop) : !atTop);
  }

  /** Puts the panel at rest at `d`, the real height set and no transform. */
  function rest(d: Detent) {
    detent = d;
    label();
    if (isPhone()) {
      const h = measured();
      panel.style.transition = '';
      panel.style.setProperty('--gpxv-h', `${h[d]}px`);
      panel.style.setProperty('--gpxv-ty', '0px');
      setChrome(h[d], h);
    }
    updateDivider();
  }

  function after(ms: number, done: () => void) {
    window.clearTimeout(timer);
    timer = window.setTimeout(done, ms);
  }

  /** Slides to `d`, then sets the real height. */
  function settleAt(d: Detent, ms: number) {
    detent = d;
    label();
    if (reduced.matches || !isPhone()) {
      rest(d);
      hooks.onSettled(d);
      return;
    }
    const h = measured();
    panel.style.transition = `transform ${ms}ms ${EASE}`;
    slide(h[d], h);
    after(ms + 40, () => {
      rest(d);
      hooks.onSettled(d);
    });
  }

  // ---- Dragging --------------------------------------------------------------------------------

  function beginDrag(clientY: number) {
    window.clearTimeout(timer);
    const h = measured();
    panel.style.transition = 'none';
    slide(h[detent], h);
    drag = {
      startY: clientY,
      startHeight: h[detent],
      height: h[detent],
      samples: [{ t: performance.now(), y: clientY }],
      moved: false,
    };
  }

  function moveDrag(clientY: number) {
    if (!drag) return;
    const h = measured();
    const dy = clientY - drag.startY;
    if (Math.abs(dy) > MOVED_PX) drag.moved = true;
    drag.height = Math.min(h.full, Math.max(h.collapsed, drag.startHeight - dy));
    const now = performance.now();
    drag.samples.push({ t: now, y: clientY });
    while (drag.samples.length > 2 && now - drag.samples[0].t > VELOCITY_WINDOW_MS) drag.samples.shift();
    slide(drag.height, h);
  }

  function endDrag() {
    if (!drag) return;
    const d = drag;
    drag = null;
    suppressClick = d.moved;
    if (!d.moved) {
      rest(detent);
      // Pointer capture sends the click to the header, not the grabber, so a tap on the grabber is handled here.
      if (pressedGrabber) settleAt(cycled(detent), SETTLE_MS);
      return;
    }
    const first = d.samples[0];
    const last = d.samples[d.samples.length - 1];
    const seconds = (last.t - first.t) / 1000;
    // Positive velocity raises the panel; the finger moving up is negative in screen coordinates.
    const velocity = seconds > 0 ? -(last.y - first.y) / seconds : 0;
    const target = settle(measured(), d.height, velocity);
    panel.style.transition = '';
    settleAt(target, SETTLE_MS);
  }

  top.addEventListener('pointerdown', (e) => {
    if (!isPhone() || e.button !== 0) return;
    const target = e.target instanceof Element ? e.target : null;
    if (target?.closest('.gpxv-more, .gpxv-menu, .gpxv-undo, a')) return;
    pressedGrabber = target?.closest('.gpxv-grabber') != null;
    beginDrag(e.clientY);
    top.setPointerCapture(e.pointerId);
  });
  top.addEventListener('pointermove', (e) => moveDrag(e.clientY));
  top.addEventListener('pointerup', endDrag);
  top.addEventListener('pointercancel', endDrag);

  // A downward drag on the content, with the content at its top, moves the panel; at collapsed every drag does.
  let touch: { y: number; dragging: boolean } | null = null;
  body.addEventListener(
    'touchstart',
    (e) => {
      if (isPhone() && e.touches.length === 1) touch = { y: e.touches[0].clientY, dragging: false };
    },
    { passive: true },
  );
  body.addEventListener(
    'touchmove',
    (e) => {
      if (!touch || !isPhone() || e.touches.length !== 1) return;
      const y = e.touches[0].clientY;
      if (!touch.dragging) {
        if (Math.abs(y - touch.y) < 2 || !contentDragMovesPanel(detent, body.scrollTop <= 0, y - touch.y)) return;
        touch.dragging = true;
        beginDrag(touch.y);
      }
      e.preventDefault();
      moveDrag(y);
    },
    { passive: false },
  );
  const endTouch = () => {
    if (touch?.dragging) endDrag();
    touch = null;
  };
  body.addEventListener('touchend', endTouch);
  body.addEventListener('touchcancel', endTouch);

  // ---- The grabber, keyboard and header actions ------------------------------------------------

  grabber.addEventListener('click', (e) => {
    // A pointer tap was handled on release; only keyboard activation (detail 0) arrives here.
    if (e.detail > 0) return;
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    settleAt(cycled(detent), SETTLE_MS);
  });
  grabber.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') settleAt(raised(detent), SETTLE_MS);
    else if (e.key === 'ArrowDown') settleAt(lowered(detent), SETTLE_MS);
    else return;
    e.preventDefault();
  });
  body.addEventListener('scroll', updateDivider, { passive: true });

  const closeMenu = () => {
    menu.hidden = true;
    more.setAttribute('aria-expanded', 'false');
  };
  more.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    more.setAttribute('aria-expanded', String(open));
    if (open) menu.querySelector<HTMLButtonElement>('button')?.focus();
  });
  menu.addEventListener('click', closeMenu);
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      closeMenu();
      more.focus();
    }
  });
  document.addEventListener('pointerdown', (e) => {
    if (!menu.hidden && e.target instanceof Node && !menu.contains(e.target) && !more.contains(e.target)) closeMenu();
  });

  collapse.addEventListener('click', () => {
    const collapsed = !panel.hasAttribute('data-collapsed');
    panel.toggleAttribute('data-collapsed', collapsed);
    collapse.setAttribute('aria-expanded', String(!collapsed));
    collapse.setAttribute('aria-label', collapsed ? ui.panel.expand : ui.panel.collapse);
    hooks.onCollapsed(collapsed);
  });

  return {
    show(startAt) {
      panel.hidden = false;
      detent = startAt;
      label();
      if (!isPhone()) {
        clearVars();
        updateDivider();
        return;
      }
      if (reduced.matches || startAt === 'full') {
        rest(startAt);
        hooks.onSettled(startAt);
        return;
      }
      // Rise from nothing to the starting height.
      const h = measured();
      panel.style.transition = 'none';
      panel.style.setProperty('--gpxv-h', `${h.full}px`);
      panel.style.setProperty('--gpxv-ty', `${h.full}px`);
      setChrome(h[startAt], h);
      void panel.offsetHeight;
      panel.style.transition = `transform ${RISE_MS}ms ease-out`;
      panel.style.setProperty('--gpxv-ty', `${h.full - h[startAt]}px`);
      after(RISE_MS + 40, () => {
        rest(startAt);
        hooks.onSettled(startAt);
      });
    },
    setLayout(layout) {
      stage.dataset.layout = layout;
      if (layout === 'phone') rest(detent);
      else {
        clearVars();
        panel.removeAttribute('data-collapsed');
        collapse.setAttribute('aria-expanded', 'true');
        updateDivider();
      }
    },
    refresh() {
      if (isPhone() && !drag) rest(detent);
    },
    setDetent: (d, animate) => (animate ? settleAt(d, SETTLE_MS) : rest(d)),
    heights: measured,
    covered() {
      const h = measured();
      return h[detent] + chromeValues(h[detent], h).inset;
    },
    headerHeight: () => top.offsetHeight,
    closeMenu,
  };
}
