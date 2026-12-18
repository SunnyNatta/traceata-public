// The part of the workspace that ships with the page: the drop card, the file input, the worker session, errors.
// Everything else (panel, shell, charts, map) is imported once a file has been read, or when the card is hovered or
// focused.
import { attachDropZone } from '../../tools/dropZone';
import { need } from '../../tools/dom';
import { readBytes } from '../../tools/readFile';
import type { Snapshot } from '../../workspace/protocol';
import { createSession } from '../../workspace/session';
import { createToast } from '../../workspace/toast';
import { toolFromHash } from '../../workspace/tools';
import { MAX_BYTES, type ViewerError } from '../read';

const MESSAGES: Record<ViewerError['reason'] | 'rejected', string> = {
  'too-big': 'This file is larger than 100 MB, which is more than the viewer can open.',
  'not-gpx': "This doesn't look like a GPX file. Other formats aren't supported yet.",
  unreadable: "This GPX file couldn't be read. It may be damaged or cut short.",
  empty: 'This GPX file has no track, route or waypoints to show.',
  rejected: "This GPX file couldn't be read. It may be damaged or cut short.",
};
const PROGRESS_FROM_BYTES = 2 * 1024 * 1024;

type Shell = typeof import('../../workspace/shell');
type Viewer = typeof import('./viewer');

export function runLoader(): void {
  const wrap = document.querySelector<HTMLElement>('[data-gpxv-wrap]');
  if (!wrap) return;
  const stage = need<HTMLElement>(wrap, '[data-gpxv-stage]');
  const overlay = need<HTMLElement>(stage, '[data-gpxv-dropover]');
  const toast = createToast(stage);
  const session = createSession();
  const deepLinks = wrap.hasAttribute('data-deep-links');
  const initial = toolFromHash(`#${wrap.dataset.initialTool ?? ''}`);

  let loaded = false;
  let latest = 0;

  const zone = attachDropZone(stage, stage, {
    onFiles: (files) => void open(files[0]),
    onDrag: (over) => {
      overlay.hidden = !(over && loaded);
    },
  });
  const { drop, pick, reading, readingText, progress, error, errorText } = zone.parts;

  let shell: Promise<Shell> | null = null;
  const loadShell = () =>
    (shell ??= import('../../workspace/shell').then((s) => {
      s.start({ wrap, stage, session, toast, deepLinks });
      return s;
    }));
  let viewer: Promise<Viewer> | null = null;
  const loadViewer = () => (viewer ??= import('./viewer'));

  const setState = (state: 'empty' | 'loading' | 'loaded') => {
    stage.dataset.state = state;
    wrap.dataset.state = state;
    loaded = state === 'loaded';
  };
  const setFraction = (fraction: number) => progress.style.setProperty('--tool-fraction', String(fraction));

  /** Shows what went wrong where the visitor is looking: the card when empty, a toast when a file is showing. */
  const fail = (reason: ViewerError['reason'] | 'rejected') => {
    const text = MESSAGES[reason];
    drop.removeAttribute('data-busy');
    reading.hidden = true;
    if (loaded) {
      toast.show(text, 'error');
      return;
    }
    setState('empty');
    errorText.textContent = text;
    error.hidden = false;
  };

  async function open(file: File | undefined) {
    zone.reset();
    if (!file) return;
    const mine = ++latest;
    if (loaded) {
      const sh = await loadShell();
      if ((await sh.confirmLeave('open', file.name)) === 'cancel') return;
      if (mine !== latest) return;
    }
    error.hidden = true;
    toast.hide();
    const big = file.size > PROGRESS_FROM_BYTES;
    const label = `Reading ${file.name}…`;
    if (loaded) {
      toast.show(label, 'status');
    } else {
      setState('loading');
      drop.dataset.busy = '';
      readingText.textContent = label;
      progress.hidden = !big;
      setFraction(0);
      reading.hidden = false;
    }
    if (file.size > MAX_BYTES) {
      fail('too-big');
      return;
    }
    let snapshot: Snapshot;
    try {
      const bytes = await readBytes(file, big ? setFraction : undefined);
      if (mine !== latest) return;
      const reply = await session.request({ type: 'open', name: file.name, bytes }, [bytes]);
      if (mine !== latest) return;
      if (reply.type === 'error') {
        fail(reply.reason);
        return;
      }
      if (reply.type !== 'snapshot') {
        fail('unreadable');
        return;
      }
      snapshot = reply.snapshot;
    } catch {
      if (mine === latest) fail('unreadable');
      return;
    }
    const sh = await loadShell();
    toast.hide();
    drop.removeAttribute('data-busy');
    reading.hidden = true;
    setState('loaded');
    await sh.show(snapshot, file.name, initial ?? (deepLinks ? sh.toolFromLocation() : null));
  }

  for (const button of stage.querySelectorAll<HTMLButtonElement>('[data-gpxv-action]')) {
    button.addEventListener('click', async () => {
      const action = button.dataset.gpxvAction;
      if (action === 'open') {
        zone.choose();
        return;
      }
      const sh = await loadShell();
      if (action === 'download') {
        await sh.download();
        return;
      }
      if ((await sh.confirmLeave('close')) === 'cancel') return;
      await sh.close();
      (await loadViewer()).close();
      toast.hide();
      setState('empty');
      pick.focus();
    });
  }

  // Start fetching the panel, charts and map code while the visitor picks a file.
  const warm = () => void loadShell().then(() => loadViewer().then((v) => v.warmMap()));
  drop.addEventListener('pointerenter', warm, { once: true });
  drop.addEventListener('focusin', warm, { once: true });
}
