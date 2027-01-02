// The part of the workspace that ships with the page: the drop card, the file input, the worker session, errors.
// Everything else (panel, shell, charts, map) is imported once a file has been read, or when the card is hovered or
// focused.
import { fill } from '../../../i18n/copy';
import { ui } from '../../../i18n/ui/workspace';
import { attachDropZone } from '../../tools/dropZone';
import { need } from '../../tools/dom';
import { readBytes } from '../../tools/readFile';
import type { Snapshot } from '../../workspace/protocol';
import type { FormatId } from '../../formats/types';
import { PHOTOS_FIRST_MESSAGE, readMessage, type ReadFailure } from '../../workspace/messages';
import { sniffFormat } from '../../photos/jpeg';
import { isPhotoDrop } from '../../photos/rows';
import { createSession } from '../../workspace/session';
import { addSource } from '../../workspace/sources';
import type { AddedFile } from '../../workspace/contract';
import { createToast } from '../../workspace/toast';
import { toolFromHash } from '../../workspace/tools';
import { checkLimits, chooseInitialFile } from '../merge';
import { MAX_BYTES } from '../read';

const PROGRESS_FROM_BYTES = 2 * 1024 * 1024;
const NOTICE_MS = 9000;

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
    multiple: true,
    onFiles: (files) => void route(files),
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
  const showProblem = (text: string) => {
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
  const fail = (reason: ReadFailure, format?: FormatId) => showProblem(readMessage(reason, format));

  /** Whether every file is a picture, by its first bytes (the name can say anything). */
  async function arePhotos(files: File[]): Promise<boolean> {
    const formats = await Promise.all(
      files.map((file) =>
        file
          .slice(0, 16)
          .arrayBuffer()
          .then((bytes) => sniffFormat(new Uint8Array(bytes)))
          .catch(() => 'other' as const),
      ),
    );
    return isPhotoDrop(formats);
  }

  /** One file opens it; several open Merge, or are added to the one that is open. Photos go to the Photos tab. */
  async function route(files: File[]) {
    zone.reset();
    if (files.length === 0) return;
    if (await arePhotos(files)) {
      if (!loaded) {
        showProblem(PHOTOS_FIRST_MESSAGE);
        return;
      }
      await (await loadShell()).addPhotos(files);
      return;
    }
    if (loaded) {
      const sh = await loadShell();
      if (files.length >= 2 || sh.takesFiles()) {
        await sh.addFiles(files);
        return;
      }
    } else if (files.length >= 2) {
      await openMany(files);
      return;
    }
    await open(files[0]);
  }

  /** Several files on an empty workspace: read them all, open the earliest and enter Merge with the rest. */
  async function openMany(files: File[]) {
    const mine = ++latest;
    error.hidden = true;
    toast.hide();
    setState('loading');
    drop.dataset.busy = '';
    progress.hidden = true;
    reading.hidden = false;
    const limit = checkLimits(
      { count: 0, bytes: 0 },
      files.map((f) => f.size),
    );
    const taking = files.slice(0, limit.accepted);
    const added: AddedFile[] = [];
    try {
      for (const [i, file] of taking.entries()) {
        readingText.textContent = fill(ui.read.readingOf, { name: file.name, index: i + 1, count: taking.length });
        added.push(await addSource((body, transfer) => session.request(body, transfer), file));
        if (mine !== latest) return;
      }
      const readable = added.filter((a) => a.result.ok);
      const firstFailure = added.find((a) => !a.result.ok)?.result;
      if (readable.length === 0) {
        if (firstFailure && !firstFailure.ok) fail(firstFailure.reason, firstFailure.format);
        else fail('unreadable');
        return;
      }
      const at = chooseInitialFile(readable.map((a) => ({ start: a.result.ok ? a.result.summary.start : null })));
      const chosen = readable[at];
      const reply = await session.request({ type: 'promote', id: chosen.id });
      if (mine !== latest) return;
      if (reply.type !== 'snapshot') {
        if (reply.type === 'error') fail(reply.reason, reply.format);
        else fail('unreadable');
        return;
      }
      const sh = await loadShell();
      toast.hide();
      drop.removeAttribute('data-busy');
      reading.hidden = true;
      setState('loaded');
      await sh.show(reply.snapshot, chosen.name, 'merge', {
        size: chosen.size,
        files: { added: added.filter((a) => a.id !== chosen.id), limit },
      });
    } catch {
      if (mine === latest) fail('unreadable');
    }
  }

  async function open(file: File | undefined) {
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
    const label = fill(ui.read.reading, { name: file.name });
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
    let notice: string | null;
    try {
      const bytes = await readBytes(file, big ? setFraction : undefined);
      if (mine !== latest) return;
      const reply = await session.request({ type: 'open', name: file.name, bytes }, [bytes]);
      if (mine !== latest) return;
      if (reply.type === 'error') {
        fail(reply.reason, reply.format);
        return;
      }
      if (reply.type !== 'snapshot') {
        fail('unreadable');
        return;
      }
      snapshot = reply.snapshot;
      notice = reply.opened?.notice ?? null;
    } catch {
      if (mine === latest) fail('unreadable');
      return;
    }
    const sh = await loadShell();
    toast.hide();
    drop.removeAttribute('data-busy');
    reading.hidden = true;
    setState('loaded');
    await sh.show(snapshot, file.name, initial ?? (deepLinks ? sh.toolFromLocation() : null), { size: file.size });
    // One time, once the file is showing: what the reader left out of a file that is not GPX.
    if (notice) toast.show(notice, 'status', { forMs: NOTICE_MS });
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
