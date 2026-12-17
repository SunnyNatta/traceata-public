// The part of the viewer that ships with the page: the drop card, the file input, the worker, errors.
// Everything else (panel, charts, map) is imported once a file has been read, or when the card is
// hovered or focused.
import type { ViewerError, WorkerMessage } from '../read';
import { MAX_BYTES } from '../read';
import type { WorkerRequest } from '../worker';
import { readBytes } from './readFile';
import { need } from './state';

const MESSAGES: Record<ViewerError['reason'], string> = {
  'too-big': 'This file is larger than 100 MB, which is more than the viewer can open.',
  'not-gpx': "This doesn't look like a GPX file. Other formats aren't supported yet.",
  unreadable: "This GPX file couldn't be read. It may be damaged or cut short.",
  empty: 'This GPX file has no track, route or waypoints to show.',
};
const PROGRESS_FROM_BYTES = 2 * 1024 * 1024;
const TOAST_MS = 6000;

type Viewer = typeof import('./viewer');

export function runLoader(): void {
  const wrap = document.querySelector<HTMLElement>('[data-gpxv-wrap]');
  if (!wrap) return;
  const stage = need<HTMLElement>(wrap, '[data-gpxv-stage]');
  const drop = need<HTMLElement>(stage, '[data-gpxv-drop]');
  const pick = need<HTMLButtonElement>(drop, '[data-gpxv-pick]');
  const input = need<HTMLInputElement>(drop, '[data-gpxv-input]');
  const reading = need<HTMLElement>(drop, '[data-gpxv-reading]');
  const readingText = need<HTMLElement>(drop, '[data-gpxv-reading-text]');
  const progress = need<HTMLElement>(drop, '[data-gpxv-progress]');
  const error = need<HTMLElement>(drop, '[data-gpxv-error]');
  const errorText = need<HTMLElement>(drop, '[data-gpxv-error-text]');
  const toast = need<HTMLElement>(stage, '[data-gpxv-toast]');
  const toastText = need<HTMLElement>(toast, '[data-gpxv-toast-text]');
  const overlay = need<HTMLElement>(stage, '[data-gpxv-dropover]');

  // iOS greys out .gpx files when the picker is filtered by extension, so let it show every file there;
  // the reader checks the contents anyway.
  const isIos =
    /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIos) input.removeAttribute('accept');

  let viewer: Promise<Viewer> | null = null;
  const loadViewer = () => (viewer ??= import('./viewer'));
  let worker: Worker | null = null;
  let toastTimer = 0;
  let loaded = false;

  const setState = (state: 'empty' | 'loading' | 'loaded') => {
    stage.dataset.state = state;
    wrap.dataset.state = state;
    loaded = state === 'loaded';
  };

  const hideToast = () => {
    window.clearTimeout(toastTimer);
    toast.hidden = true;
  };
  const showToast = (text: string, kind: 'error' | 'status') => {
    window.clearTimeout(toastTimer);
    toastText.textContent = text;
    toast.dataset.kind = kind;
    toast.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    toast.hidden = false;
    if (kind === 'error') toastTimer = window.setTimeout(hideToast, TOAST_MS);
  };

  const setFraction = (fraction: number) => progress.style.setProperty('--gpxv-fraction', String(fraction));

  /** Shows what went wrong where the visitor is looking: the card when empty, a toast when a file is showing. */
  const fail = (reason: ViewerError['reason']) => {
    const text = MESSAGES[reason];
    drop.removeAttribute('data-busy');
    reading.hidden = true;
    if (loaded) {
      showToast(text, 'error');
      return;
    }
    setState('empty');
    errorText.textContent = text;
    error.hidden = false;
  };

  function open(file: File | undefined) {
    if (!file) return;
    error.hidden = true;
    hideToast();
    const big = file.size > PROGRESS_FROM_BYTES;
    const label = `Reading ${file.name}…`;
    if (loaded) {
      showToast(label, 'status');
    } else {
      setState('loading');
      drop.dataset.busy = '';
      readingText.textContent = label;
      progress.hidden = !big;
      setFraction(0);
      reading.hidden = false;
    }
    worker?.terminate();
    if (file.size > MAX_BYTES) {
      fail('too-big');
      return;
    }
    const w = new Worker(new URL('../worker.ts', import.meta.url), { type: 'module' });
    worker = w;
    const done = () => {
      // It lets the same file be opened twice in a row.
      input.value = '';
      w.terminate();
      if (worker === w) worker = null;
    };
    w.onmessage = async (e: MessageEvent<WorkerMessage>) => {
      done();
      const { response } = e.data;
      if (!response.ok) {
        fail(response.reason);
        return;
      }
      const v = await loadViewer();
      hideToast();
      drop.removeAttribute('data-busy');
      reading.hidden = true;
      setState('loaded');
      await v.show(response, file.name);
    };
    w.onerror = () => {
      done();
      fail('unreadable');
    };
    readBytes(file, big ? setFraction : undefined).then(
      (bytes) => {
        if (worker !== w) return; // another file was chosen meanwhile
        w.postMessage({ name: file.name, bytes } satisfies WorkerRequest, [bytes]);
      },
      () => {
        done();
        fail('unreadable');
      },
    );
  }

  pick.addEventListener('click', () => input.click());
  input.addEventListener('change', () => {
    open(input.files?.[0]);
  });

  for (const button of stage.querySelectorAll<HTMLButtonElement>('[data-gpxv-action]')) {
    button.addEventListener('click', async () => {
      if (button.dataset.gpxvAction === 'open') {
        input.click();
        return;
      }
      (await loadViewer()).close();
      hideToast();
      setState('empty');
      pick.focus();
    });
  }
  need<HTMLButtonElement>(toast, '[data-gpxv-toast-close]').addEventListener('click', hideToast);

  // Dropping anywhere on the stage works, also once a file is showing.
  let depth = 0;
  const hasFiles = (e: DragEvent) => !!e.dataTransfer?.types.includes('Files');
  const endDrag = () => {
    depth = 0;
    overlay.hidden = true;
    drop.classList.remove('is-over');
  };
  stage.addEventListener('dragenter', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    depth++;
    drop.classList.add('is-over');
    overlay.hidden = !loaded;
  });
  stage.addEventListener('dragover', (e) => {
    if (hasFiles(e)) e.preventDefault();
  });
  stage.addEventListener('dragleave', () => {
    if (--depth <= 0) endDrag();
  });
  stage.addEventListener('drop', (e) => {
    e.preventDefault();
    endDrag();
    open(e.dataTransfer?.files[0]);
  });

  // Start fetching the panel, charts and map code while the visitor picks a file.
  const warm = () => void loadViewer().then((v) => v.warmMap());
  drop.addEventListener('pointerenter', warm, { once: true });
  drop.addEventListener('focusin', warm, { once: true });
}
