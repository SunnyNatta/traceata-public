// The workspace shell: the tab row, a mode's lifecycle (enter, Apply, Cancel), Undo, Download GPX, the dialog and
// the leave-page guard. It calls into the viewer to redraw. Loaded with the viewer, once a file is chosen.
import { fill } from '../../i18n/copy';
import { ui as fileWords } from '../../i18n/ui/format';
import { ui } from '../../i18n/ui/workspace';
import {
  currentUnits,
  fitBox,
  onUnitsChange,
  photoLayer,
  raiseIfCollapsed,
  setOverlay,
  setMapPress,
  setRouteVisible,
  show as showFile,
} from '../gpx/ui/viewer';
import { FORMAT_NAMES } from '../formats/types';
import { need } from '../tools/dom';
import { downloadBlob } from '../tools/download';
import { outputFileName } from '../tools/fileName';
import type { InitialFiles, PrimaryAction, ToolHandle } from './contract';
import type { Snapshot, Status } from './protocol';
import type { Session } from './session';
import type { Toast } from './toast';
import { availableTools, toolFromHash, unavailableReason, WORKSPACE_TOOLS, type WorkspaceToolId } from './tools';

export type ShellInit = {
  wrap: HTMLElement;
  stage: HTMLElement;
  session: Session;
  toast: Toast;
  /** The URL hash can open a mode, and tabs write it back (the viewer page; landing pages leave the URL alone). */
  deepLinks: boolean;
};

const UNDO_TOAST_MS = 6000;
const words = ui.shell;
const LOAD_FAILED = words.loadFailed;
const APPLY_FAILED = words.applyFailed;

/** What a mode has put in the action bar in place of Apply, if anything. */
type BarState = { primary: PrimaryAction | null };
type Active = { id: WorkspaceToolId; handle: ToolHandle; panel: HTMLElement; bar: BarState };
const APPLY_LABEL = words.apply;

let init: ShellInit | null = null;
let current: { snapshot: Snapshot; name: string; size: number } | null = null;
/** Files read before Merge opened (dropped several at once); handed to the mode when it mounts. */
let pendingFiles: InitialFiles | null = null;
let status: Status | null = null;
/** What modes keep across tabs for the open file (Photos' list); each runs once, when another file opens or the workspace closes. */
let fileEndHandlers: (() => void)[] = [];
let active: Active | null = null;
let entering = 0;
let busy = false;
let wired = false;

function parts() {
  if (!init) throw new Error('The workspace shell was used before it was started');
  const panelEl = need<HTMLElement>(init.stage, '[data-gpxv-panel]');
  return {
    panelEl,
    tabs: Array.from(panelEl.querySelectorAll<HTMLButtonElement>('[data-gpxv-tab]')),
    panels: Array.from(panelEl.querySelectorAll<HTMLElement>('[data-gpxv-tabpanel]')),
    undo: need<HTMLButtonElement>(panelEl, '[data-gpxv-undo]'),
  };
}

const tabOf = (id: WorkspaceToolId) => parts().tabs.find((t) => t.dataset.gpxvTab === id);
const panelOf = (id: WorkspaceToolId) => parts().panels.find((p) => p.dataset.gpxvTabpanel === id);

// ---- Status: Undo, the leave-page guard ------------------------------------------------------------------------

const warnBeforeLeaving = (e: BeforeUnloadEvent) => e.preventDefault();

function applyStatus(next: Status) {
  status = next;
  const { undo } = parts();
  undo.hidden = false;
  undo.disabled = !next.canUndo;
  undo.setAttribute('aria-label', next.lastLabel ? fill(words.undoStep, { label: next.lastLabel }) : words.undo);
  if (next.canUndo) undo.removeAttribute('aria-description');
  else undo.setAttribute('aria-description', words.nothingToUndo);
  // The browser's own confirmation, only while there is something to lose.
  window.removeEventListener('beforeunload', warnBeforeLeaving);
  if (next.unsaved) window.addEventListener('beforeunload', warnBeforeLeaving);
}

/** True while the current version has not been downloaded. */
export function hasUnsaved(): boolean {
  return status?.unsaved === true;
}

// ---- Tabs ------------------------------------------------------------------------------------------------------

function setTabs(track: { hasTrack: boolean; hasTimes: boolean }) {
  const available = availableTools(track);
  for (const tab of parts().tabs) {
    const entry = available.find((a) => a.tool.id === tab.dataset.gpxvTab);
    const enabled = entry?.enabled ?? false;
    tab.disabled = !enabled;
    if (enabled || !entry) {
      tab.removeAttribute('title');
      tab.removeAttribute('aria-description');
    } else {
      const reason = unavailableReason(entry.tool);
      tab.title = reason;
      tab.setAttribute('aria-description', reason);
    }
  }
}

function select(id: WorkspaceToolId) {
  const { tabs, panels } = parts();
  for (const tab of tabs) {
    const on = tab.dataset.gpxvTab === id;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
  }
  for (const panel of panels) panel.hidden = panel.dataset.gpxvTabpanel !== id;
  const chosen = tabs.find((t) => t.dataset.gpxvTab === id);
  const row = chosen?.parentElement;
  if (row && chosen) {
    // The row scrolls sideways on a narrow phone: bring the chosen tab into it without moving the page.
    const rowBox = row.getBoundingClientRect();
    const box = chosen.getBoundingClientRect();
    if (box.left < rowBox.left) row.scrollLeft += box.left - rowBox.left - 8;
    else if (box.right > rowBox.right) row.scrollLeft += box.right - rowBox.right + 8;
  }
  if (init?.deepLinks) {
    const tool = WORKSPACE_TOOLS.find((t) => t.id === id);
    const hash = id === 'view' || !tool ? '' : `#${tool.hash}`;
    history.replaceState(null, '', `${location.pathname}${location.search}${hash}`);
  }
}

function wireTabs() {
  const { tabs } = parts();
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      const id = tab.dataset.gpxvTab;
      const tool = WORKSPACE_TOOLS.find((t) => t.id === id);
      if (tool) void enter(tool.id);
    });
    tab.addEventListener('keydown', (e) => {
      const enabled = tabs.filter((t) => !t.disabled);
      const at = enabled.indexOf(tab);
      let next: HTMLButtonElement | undefined;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = enabled[(at + 1) % enabled.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = enabled[(at - 1 + enabled.length) % enabled.length];
      else if (e.key === 'Home') next = enabled[0];
      else if (e.key === 'End') next = enabled[enabled.length - 1];
      else return;
      e.preventDefault();
      next?.focus();
    });
  }
}

// ---- A mode: enter, Apply, Cancel -------------------------------------------------------------------------------

function leave() {
  const a = active;
  active = null;
  if (a) {
    a.handle.unmount();
    need<HTMLElement>(a.panel, '[data-gpxv-mode-root]').replaceChildren();
  }
  setOverlay(null);
  setMapPress(null);
  setStageElement(null);
  photoLayer.setPins([]);
  photoLayer.onPress(null);
  photoLayer.closePopup();
  setRouteVisible(true);
  if (a) {
    // The next mode, or this one entered again, starts with a plain Apply.
    const { apply } = actionBar(a.panel);
    apply.textContent = APPLY_LABEL;
    a.bar.primary = null;
  }
}

/** Puts a mode's element over the map (Video's preview) and hides the map controls, or takes it away again. */
function setStageElement(element: HTMLElement | null) {
  if (!init) return;
  const { stage } = init;
  for (const old of stage.querySelectorAll(':scope > [data-gpxv-stage-element]')) old.remove();
  if (element) {
    element.dataset.gpxvStageElement = '';
    stage.append(element);
    stage.dataset.previewing = '';
  } else {
    delete stage.dataset.previewing;
  }
}

function actionBar(panel: HTMLElement) {
  return {
    apply: need<HTMLButtonElement>(panel, '[data-gpxv-apply]'),
    cancel: need<HTMLButtonElement>(panel, '[data-gpxv-cancel]'),
    message: need<HTMLElement>(panel, '[data-gpxv-msg]'),
  };
}

async function enter(id: WorkspaceToolId, options: { focus?: boolean } = {}): Promise<void> {
  const open = current;
  if (!open) return;
  const token = ++entering;
  leave();
  select(id);
  if (id === 'view') return;
  const tool = WORKSPACE_TOOLS.find((t) => t.id === id);
  const panel = panelOf(id);
  if (!tool?.load || !panel) return;
  const root = need<HTMLElement>(panel, '[data-gpxv-mode-root]');
  const bar = actionBar(panel);
  bar.apply.disabled = true;
  bar.apply.textContent = APPLY_LABEL;
  bar.message.textContent = '';
  const barState: BarState = { primary: null };
  const note = document.createElement('p');
  note.className = 'gpxv-hint';
  note.textContent = words.loading;
  root.replaceChildren(note);
  raiseIfCollapsed();
  let module;
  try {
    module = await tool.load();
  } catch {
    if (token !== entering) return;
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'gpxv-pill-btn';
    retry.textContent = words.tryAgain;
    retry.addEventListener('click', () => void enter(id));
    note.textContent = LOAD_FAILED;
    root.replaceChildren(note, retry);
    return;
  }
  if (token !== entering) return;
  root.replaceChildren();
  setRouteVisible(false);
  const handle = module.mount({
    root,
    file: {
      title: open.snapshot.viewer.title,
      name: open.name,
      size: open.size,
      track: open.snapshot.track,
      startOffsetMinutes: open.snapshot.viewer.startOffsetMinutes,
      guessedScale: open.snapshot.viewer.guessedScale,
      format: open.snapshot.format,
    },
    units: currentUnits(),
    overlay: setOverlay,
    saved: applyStatus,
    setApplyEnabled(ok, message) {
      bar.apply.disabled = !ok;
      bar.message.textContent = message ?? '';
    },
    setPrimaryAction(action) {
      barState.primary = action;
      bar.apply.textContent = action?.label ?? APPLY_LABEL;
      if (action) bar.apply.disabled = !action.enabled;
    },
    applyStep: (settings, label) => apply({ settings, label }),
    onMapPress: setMapPress,
    stage: setStageElement,
    photos: photoLayer,
    onFileEnd: (handler) => fileEndHandlers.push(handler),
    random: Math.random,
    request: (body, transfer) => {
      if (!init) return Promise.reject(new Error('worker'));
      return init.session.request(body, transfer);
    },
    fit: fitBox,
    initial: id === 'merge' ? (pendingFiles ?? undefined) : undefined,
  });
  if (id === 'merge') pendingFiles = null;
  active = { id, handle, panel, bar: barState };
  if (options.focus) root.querySelector<HTMLElement>('input, select, button')?.focus();
}

async function cancel() {
  await enter('view');
  tabOf('view')?.focus();
}

/** What the Apply button does again after a step that failed or a primary action that ran. */
function restoreApply(a: Active) {
  const { apply: button } = actionBar(a.panel);
  button.disabled = a.bar.primary ? !a.bar.primary.enabled : false;
}

/** Runs the mode's own primary action (Split's Download all); it is not a step, so history and Undo are untouched. */
async function runPrimary() {
  const a = active;
  const primary = a?.bar.primary;
  if (!a || !primary || busy) return;
  // A primary action that applies a step goes through `apply`, which takes the busy mark itself.
  if (!primary.appliesStep) busy = true;
  actionBar(a.panel).apply.disabled = true;
  try {
    await primary.run();
  } finally {
    if (!primary.appliesStep) busy = false;
    if (active === a) restoreApply(a);
  }
}

/** Applies the open mode's settings as a step; a mode can pass its own settings and label (Keep only this part). */
async function apply(step?: { settings: unknown; label: string }) {
  const a = active;
  const open = current;
  if (!a || !open || busy) return;
  const bar = actionBar(a.panel);
  busy = true;
  bar.apply.disabled = true;
  bar.message.textContent = words.applying;
  const label = step?.label ?? a.handle.stepLabel();
  const settings = step ? step.settings : a.handle.settings();
  try {
    const reply = await init?.session.request({ type: 'apply', tool: a.id, settings, label });
    if (reply?.type !== 'snapshot') {
      bar.message.textContent = APPLY_FAILED;
      restoreApply(a);
      return;
    }
    leave();
    select('view');
    await redraw(reply.snapshot);
    const bounds = reply.snapshot.viewer.bounds;
    if (bounds && WORKSPACE_TOOLS.find((t) => t.id === a.id)?.growsArea) fitBox(bounds);
    tabOf('view')?.focus();
    init?.toast.show(fill(words.applied, { label }), 'status', { undo: () => void undo(), forMs: UNDO_TOAST_MS });
  } catch {
    bar.message.textContent = APPLY_FAILED;
    restoreApply(a);
  } finally {
    busy = false;
  }
}

/** Draws a new version of the open file, keeping the panel as the visitor left it. */
async function redraw(snapshot: Snapshot) {
  if (!current) return;
  current = { ...current, snapshot };
  applyStatus(snapshot.status);
  setTabs({ hasTrack: snapshot.hasTrack, hasTimes: snapshot.track.hasTimes });
  await showFile(snapshot.viewer, current.name, {
    keepView: true,
    steps: snapshot.status.steps,
    formatName: FORMAT_NAMES[snapshot.format],
  });
}

/** Goes back one step; a mode that is open is left first. */
export async function undo(): Promise<void> {
  if (!current || !status?.canUndo || busy) return;
  busy = true;
  try {
    const wasInMode = active !== null;
    leave();
    select('view');
    const reply = await init?.session.request({ type: 'undo' });
    if (reply?.type !== 'snapshot') return;
    await redraw(reply.snapshot);
    if (wasInMode) tabOf('view')?.focus();
    init?.toast.show(reply.undone ? fill(words.undid, { label: reply.undone }) : words.undone, 'status', {
      forMs: UNDO_TOAST_MS,
    });
  } finally {
    busy = false;
  }
}

/** Saves the current version as GPX 1.1. */
export async function download(): Promise<boolean> {
  const open = current;
  if (!open || !init) return false;
  const reply = await init.session.request({ type: 'download' });
  if (reply.type !== 'text') return false;
  downloadBlob(
    new Blob([reply.text], { type: 'application/gpx+xml' }),
    outputFileName(open.snapshot.viewer.title, fileWords.fileNames.edited, 'gpx'),
  );
  applyStatus(reply.status);
  return true;
}

// ---- The question before changes are lost ------------------------------------------------------------------------

/** Asks what to do with edits that haven't been downloaded; resolves `proceed` or `cancel`. */
export function confirmLeave(kind: 'open' | 'close', nextName = ''): Promise<'proceed' | 'cancel'> {
  if (!init || !hasUnsaved()) return Promise.resolve('proceed');
  const dialog = need<HTMLDialogElement>(init.wrap, '[data-gpxv-dialog]');
  const title = current?.snapshot.viewer.title || current?.name || words.thisFile;
  need(dialog, '[data-gpxv-dialog-title]').textContent = fill(
    kind === 'open' ? words.openQuestion : words.closeQuestion,
    { next: nextName, title },
  );
  need(dialog, '[data-gpxv-dialog-choice="download"]').textContent =
    kind === 'open' ? words.downloadAndOpen : words.download;
  need(dialog, '[data-gpxv-dialog-choice="discard"]').textContent =
    kind === 'open' ? words.openWithoutSaving : words.closeWithoutSaving;
  return new Promise((resolve) => {
    const listeners = new AbortController();
    const finish = (result: 'proceed' | 'cancel') => {
      listeners.abort();
      if (dialog.open) dialog.close();
      resolve(result);
    };
    for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-gpxv-dialog-choice]')) {
      button.addEventListener(
        'click',
        () => {
          const choice = button.dataset.gpxvDialogChoice;
          if (choice === 'download') void download().then((ok) => finish(ok ? 'proceed' : 'cancel'));
          else finish(choice === 'discard' ? 'proceed' : 'cancel');
        },
        { signal: listeners.signal },
      );
    }
    // Escape
    dialog.addEventListener('cancel', () => finish('cancel'), { signal: listeners.signal });
    dialog.showModal();
  });
}

/** Another file is opening or the workspace is closing: what modes kept for the old file is let go. */
function endFile() {
  const handlers = fileEndHandlers;
  fileEndHandlers = [];
  for (const handler of handlers) handler();
}

/** True while the open mode takes photos dropped on the stage (Photos). */
export function takesPhotos(): boolean {
  return active?.handle.addPhotos !== undefined;
}

/**
 * Photos dropped or chosen with a file open: the Photos tab opens and lists them. A track without times can't place
 * them, so a note says so instead.
 */
export async function addPhotos(files: File[]): Promise<void> {
  const open = current;
  if (!open || busy) return;
  const entry = availableTools({ hasTrack: open.snapshot.hasTrack, hasTimes: open.snapshot.track.hasTimes }).find(
    (a) => a.tool.id === 'photos',
  );
  if (!entry?.enabled) {
    init?.toast.show(unavailableReason(entry?.tool ?? WORKSPACE_TOOLS[0]), 'status', { forMs: UNDO_TOAST_MS });
    return;
  }
  if (!takesPhotos()) await enter('photos', { focus: false });
  active?.handle.addPhotos?.(files);
}

// ---- Opening and closing -----------------------------------------------------------------------------------------

export function start(options: ShellInit): void {
  init = options;
}

/** True while the open mode takes files dropped on the stage (Merge). */
export function takesFiles(): boolean {
  return active?.handle.addFiles !== undefined;
}

/**
 * Several files dropped or chosen with a file open: Merge opens (nothing is replaced, so no question is asked) and
 * takes them. While Merge is already open, one or more files are added to it.
 */
export async function addFiles(files: File[]): Promise<void> {
  if (!current || busy) return;
  if (!takesFiles()) await enter('merge', { focus: false });
  active?.handle.addFiles?.(files);
}

/** Shows a freshly opened file, entering `initial` when it is allowed for this file. */
export async function show(
  snapshot: Snapshot,
  name: string,
  initial: WorkspaceToolId | null,
  file: { size: number; files?: InitialFiles },
): Promise<void> {
  if (!init) return;
  leave();
  endFile();
  entering++;
  current = { snapshot, name, size: file.size };
  pendingFiles = file.files ?? null;
  if (!wired) {
    wired = true;
    wireTabs();
    const { undo: undoButton, panelEl, panels } = parts();
    undoButton.addEventListener('click', () => void undo());
    for (const panel of panels) {
      if (panel.dataset.gpxvTabpanel === 'view') continue;
      const bar = actionBar(panel);
      bar.apply.addEventListener('click', () => void (active?.bar.primary ? runPrimary() : apply()));
      bar.cancel.addEventListener('click', () => void cancel());
    }
    panelEl.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !active || e.defaultPrevented) return;
      if (e.target instanceof HTMLSelectElement) return;
      if (panelEl.querySelector('[data-gpxv-more][aria-expanded="true"]')) return;
      e.preventDefault();
      void cancel();
    });
    document.addEventListener('keydown', (e) => {
      if (!current || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.key.toLowerCase() !== 'z') return;
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target instanceof HTMLTextAreaElement ||
          (target instanceof HTMLInputElement && !['range', 'checkbox', 'radio', 'button'].includes(target.type)))
      )
        return;
      e.preventDefault();
      void undo();
    });
    onUnitsChange((units) => active?.handle.setUnits(units));
  }
  applyStatus(snapshot.status);
  setTabs({ hasTrack: snapshot.hasTrack, hasTimes: snapshot.track.hasTimes });
  select('view');
  await showFile(snapshot.viewer, name, {
    steps: snapshot.status.steps,
    formatName: FORMAT_NAMES[snapshot.format],
  });
  if (!initial || initial === 'view') return;
  const entry = availableTools({ hasTrack: snapshot.hasTrack, hasTimes: snapshot.track.hasTimes }).find(
    (a) => a.tool.id === initial,
  );
  // The geotag landing page asks for photos next, so its first control (Add photos) takes focus.
  if (entry?.enabled) await enter(initial, { focus: initial === 'photos' });
  else if (entry) {
    const text =
      entry.tool.needs === 'times'
        ? fill(words.openedInViewBecause, { reason: unavailableReason(entry.tool) })
        : fill(words.openedInView, { verb: entry.tool.verb });
    init.toast.show(text, 'status', { forMs: UNDO_TOAST_MS });
  }
}

/** Forgets the file: the panel is hidden by the viewer, the history is dropped, the guard is lifted. */
export async function close(): Promise<void> {
  leave();
  endFile();
  entering++;
  current = null;
  pendingFiles = null;
  status = null;
  window.removeEventListener('beforeunload', warnBeforeLeaving);
  select('view');
  if (init) await init.session.request({ type: 'close' }).catch(() => undefined);
}

/** The mode a URL hash names, for the viewer page. */
export const toolFromLocation = (): WorkspaceToolId | null => toolFromHash(location.hash);
