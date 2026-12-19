// The photo location tool in the browser: reads the start of each chosen photo, lists them with where and when they
// were taken, opens an opt-in map, and makes cleaned copies in a worker. Photos never leave the device. Names and
// EXIF text come from files, so rows are built with createElement and textContent, never innerHTML.
import { formatCoordinate, orientationTransform, photoInfo, type PhotoInfo } from '../../photos/exif';
import {
  CLEAN_FAILED_MESSAGE,
  cleanedMessage,
  cleaningProgress,
  downloadLabel,
  limitMessages,
  readingProgress,
  SHARE_FAILED_MESSAGE,
  SHARE_LIMIT_MESSAGE,
  summaryText,
  TOO_BIG_MESSAGE,
  unsupportedNote,
} from '../../photos/messages';
import {
  admitFiles,
  cleanedArchiveName,
  compareRows,
  downloadState,
  formatAltitude,
  formatTaken,
  HEAD_BYTES,
  MAX_SHARE,
  uniqueNames,
  type RemoveMode,
  type Units,
} from '../../photos/rows';
import { downloadBlob } from '../download';
import { attachDropZone } from '../dropZone';
import { need } from '../dom';
import { zipStore } from '../zip';
import type { PreviewMap, PreviewPin } from '../previewMap';
import type { CleanReply, CleanRequest } from './worker';

const LOCALE = 'en';
const READ_AT_ONCE = 4;
const SVG = 'http://www.w3.org/2000/svg';

type Located = Extract<PhotoInfo, { ok: true }>;
type Thumb = { src: string; transform: string };
type Row = {
  id: number;
  file: File;
  info: PhotoInfo;
  el: HTMLLIElement;
  check: HTMLInputElement | null;
  where: HTMLElement | null;
  altitude: number | null;
  done: HTMLElement;
  note: HTMLElement;
  thumb: Thumb | null;
  taken: string | null;
};
type Cleaned = { bytes: Uint8Array<ArrayBuffer>; modified: Date };

const isLocated = (row: Row): row is Row & { info: Located & { location: NonNullable<Located['location']> } } =>
  row.info.ok && row.info.location !== null;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const nextTurn = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

export function initPhotoLocations(root: HTMLElement = need(document, '[data-plr]')): void {
  const intro = need<HTMLElement>(root, '[data-plr-intro]');
  const work = need<HTMLElement>(root, '[data-plr-work]');
  const summary = need<HTMLElement>(root, '[data-plr-summary]');
  const cleanedLine = need<HTMLElement>(root, '[data-plr-cleaned]');
  const notes = need<HTMLElement>(root, '[data-plr-notes]');
  const list = need<HTMLElement>(root, '[data-plr-list]');
  const unitsBox = need<HTMLElement>(root, '[data-plr-units]');
  const mapBar = need<HTMLElement>(root, '[data-plr-map-bar]');
  const mapToggle = need<HTMLButtonElement>(root, '[data-plr-map-toggle]');
  const mapHint = need<HTMLElement>(root, '[data-plr-map-hint]');
  const mapBox = need<HTMLElement>(root, '[data-preview-map]');
  const mapCanvas = need<HTMLElement>(root, '[data-preview-map-canvas]');
  const mapNote = need<HTMLElement>(root, '[data-preview-map-note]');
  const download = need<HTMLButtonElement>(root, '[data-plr-download]');
  const share = need<HTMLButtonElement>(root, '[data-plr-share]');
  const status = need<HTMLElement>(root, '[data-plr-status]');
  const addButton = need<HTMLButtonElement>(root, '[data-plr-add]');
  const clearButton = need<HTMLButtonElement>(root, '[data-plr-clear]');

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const rows: Row[] = [];
  const objectUrls: string[] = [];
  const cache = new Map<string, Cleaned>();
  let nextId = 1;
  let map: PreviewMap | null = null;
  let busy = false;
  let queue: Promise<void> = Promise.resolve();

  const zone = attachDropZone(root, root, {
    multiple: true,
    onFiles: (files) => {
      queue = queue.then(() => addFiles(files));
    },
  });
  addButton.addEventListener('click', () => zone.choose());
  clearButton.addEventListener('click', clearAll);
  window.addEventListener('pagehide', revokeAll);

  const remove = (): RemoveMode =>
    root.querySelector<HTMLInputElement>('input[name="gpxv-plr-remove"]:checked')?.value === 'all' ? 'all' : 'location';
  const units = (): Units =>
    root.querySelector<HTMLInputElement>('input[name="gpxv-plr-units"]:checked')?.value === 'imperial'
      ? 'imperial'
      : 'metric';

  // ---- reading ----

  function showReading(done: number, total: number) {
    const text = readingProgress(done, total);
    if (rows.length === 0) {
      const { drop, reading, readingText, progress, error } = zone.parts;
      drop.dataset.busy = '';
      error.hidden = true;
      reading.hidden = false;
      readingText.textContent = text;
      progress.hidden = false;
      progress.style.setProperty('--tool-fraction', String(total === 0 ? 0 : done / total));
    } else {
      summary.textContent = text;
    }
  }

  function doneReading() {
    const { drop, reading } = zone.parts;
    drop.removeAttribute('data-busy');
    reading.hidden = true;
  }

  async function readHead(file: File): Promise<{ info: PhotoInfo; head: Uint8Array }> {
    try {
      const head = new Uint8Array(await file.slice(0, HEAD_BYTES).arrayBuffer());
      return { info: photoInfo(head, { partial: file.size > HEAD_BYTES }), head };
    } catch {
      return { info: { ok: false, format: 'other', reason: 'damaged' }, head: new Uint8Array() };
    }
  }

  async function addFiles(files: File[]) {
    zone.reset();
    const admitted = admitFiles(rows.length, files);
    const messages = limitMessages(admitted);
    notes.replaceChildren(...messages.map((m) => el('li', undefined, m)));
    notes.hidden = messages.length === 0;
    const taking = admitted.accepted.flatMap((i) => files[i] ?? []);
    if (taking.length === 0) {
      if (rows.length === 0) showError(messages[0] ?? '');
      return;
    }
    root.dataset.state = 'reading';
    zone.parts.error.hidden = true;
    let done = 0;
    let next = 0;
    showReading(0, taking.length);
    const created: Row[] = [];
    await Promise.all(
      Array.from({ length: READ_AT_ONCE }, async () => {
        while (next < taking.length) {
          const file = taking[next++];
          if (!file) break;
          const { info, head } = await readHead(file);
          created.push(buildRow(file, info, head));
          showReading(++done, taking.length);
          if (done % 25 === 0) await nextTurn();
        }
      }),
    );
    rows.push(...created);
    doneReading();
    intro.hidden = true;
    work.hidden = false;
    render();
    root.dataset.state = 'ready';
  }

  function showError(text: string) {
    const { drop, reading, error, errorText } = zone.parts;
    drop.removeAttribute('data-busy');
    reading.hidden = true;
    errorText.textContent = text;
    error.hidden = false;
  }

  // ---- rows ----

  function urlFor(blob: Blob): string {
    const url = URL.createObjectURL(blob);
    objectUrls.push(url);
    return url;
  }

  function thumbFor(file: File, info: PhotoInfo, head: Uint8Array): Thumb | null {
    if (!info.ok) return null;
    if (info.thumbnail) {
      const { start, length } = info.thumbnail;
      const bytes = head.slice(start, start + length);
      return {
        src: urlFor(new Blob([bytes], { type: 'image/jpeg' })),
        transform: orientationTransform(info.orientation),
      };
    }
    return { src: urlFor(file), transform: 'none' };
  }

  function buildRow(file: File, info: PhotoInfo, head: Uint8Array): Row {
    const id = nextId++;
    const li = el('li', 'plr-row');
    li.dataset.id = String(id);
    const thumb = thumbFor(file, info, head);
    const located = info.ok ? info.location : null;

    let check: HTMLInputElement | null = null;
    if (info.ok) {
      const label = el('label', 'plr-check');
      check = el('input');
      check.type = 'checkbox';
      check.checked = located !== null;
      check.setAttribute('aria-label', `Include ${file.name}`);
      check.addEventListener('change', updateAction);
      label.append(check);
      li.append(label);
    } else {
      li.append(el('span', 'plr-check'));
    }

    const box = el('span', 'plr-thumb');
    if (thumb) {
      const img = el('img');
      img.alt = '';
      img.width = 64;
      img.height = 64;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.src = thumb.src;
      if (thumb.transform !== 'none') img.style.transform = thumb.transform;
      // An embedded thumbnail can be damaged even when the photo isn't: show the photo itself then.
      img.addEventListener(
        'error',
        () => {
          img.style.transform = '';
          img.src = urlFor(file);
        },
        { once: true },
      );
      box.append(img);
    }
    li.append(box);

    const body = el('div', 'plr-body');
    const line = el('p', 'plr-line1');
    const name = el('span', 'plr-name', file.name);
    name.title = file.name;
    line.append(name);
    if (located) line.append(el('span', 'plr-badge', 'Location'));
    body.append(line);

    const taken = info.ok ? formatTaken(info.taken, LOCALE) : null;
    const camera = info.ok ? info.camera : null;
    const meta = [taken, camera].filter((x): x is string => x !== null);
    if (meta.length > 0) body.append(el('p', 'plr-meta', meta.join(' · ')));

    let where: HTMLElement | null = null;
    const note = el('p', 'plr-note');
    note.hidden = true;
    if (!info.ok) {
      note.textContent = unsupportedNote(info.reason);
      note.hidden = false;
    } else if (located) {
      where = el('p', 'plr-where');
      body.append(where);
    } else {
      body.append(el('p', 'plr-where is-none', 'No location'));
    }
    body.append(note);
    const done = el('p', 'plr-done', 'Cleaned');
    done.hidden = true;
    body.append(done);
    li.append(body);

    const row: Row = {
      id,
      file,
      info,
      el: li,
      check,
      where,
      altitude: located?.altitude ?? null,
      done,
      note,
      thumb,
      taken,
    };
    if (isLocated(row)) fillWhere(row);
    return row;
  }

  /** The coordinates, the altitude in the chosen units, and the link that opens the map. */
  function fillWhere(row: Row) {
    if (!row.where || !isLocated(row)) return;
    const { lat, lon } = row.info.location;
    const parts: HTMLElement[] = [el('span', undefined, formatCoordinate(lat, lon, LOCALE))];
    if (row.altitude !== null) parts.push(el('span', undefined, formatAltitude(row.altitude, units(), LOCALE)));
    const show = el('button', 'plr-show', 'Show on map');
    show.type = 'button';
    show.setAttribute('aria-label', `Show on map: ${row.file.name}`);
    show.addEventListener('click', () => openPin(row.id, true));
    row.where.replaceChildren(...parts, show);
  }

  const rank = (row: Row) => (row.info.ok ? 0 : 1);
  function render() {
    rows.sort(
      (a, b) =>
        rank(a) - rank(b) ||
        compareRows(
          { name: a.file.name, located: isLocated(a), taken: a.info.ok ? a.info.taken : null },
          { name: b.file.name, located: isLocated(b), taken: b.info.ok ? b.info.taken : null },
        ),
    );
    list.replaceChildren(...rows.map((r) => r.el));
    const located = rows.filter(isLocated);
    const text = summaryText(rows.length, located.length);
    summary.replaceChildren();
    summary.classList.toggle('is-none', text.none);
    if (text.none) summary.append(checkIcon());
    if (text.lead) summary.append(el('b', undefined, text.lead));
    summary.append(document.createTextNode(text.rest));
    mapBar.hidden = located.length === 0;
    unitsBox.hidden = !located.some((r) => r.altitude !== null);
    updateAction();
    if (map) refreshMap(false);
  }

  function checkIcon(): SVGElement {
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('d', 'M3 8.5 6.5 12 13 4.5');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.8');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
    return svg;
  }

  // ---- the map (opt-in) ----

  const pinOf = (row: Row): PreviewPin | null => {
    if (!isLocated(row)) return null;
    const { lat, lon } = row.info.location;
    return {
      id: String(row.id),
      lon,
      lat,
      label: row.taken ? `${row.file.name}, taken ${row.taken}` : row.file.name,
      image: row.thumb ?? undefined,
    };
  };

  function refreshMap(fit: boolean) {
    if (!map) return;
    const pins = rows.flatMap((r) => pinOf(r) ?? []);
    map.setPins(pins);
    if (fit && pins.length > 0) {
      const lons = pins.map((p) => p.lon);
      const lats = pins.map((p) => p.lat);
      map.fit([Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)]);
    }
  }

  async function openMap() {
    mapToggle.disabled = true;
    mapBox.hidden = false;
    root.dataset.mapOn = '';
    mapToggle.setAttribute('aria-expanded', 'true');
    mapToggle.textContent = 'Hide map';
    mapHint.hidden = true;
    const { createPreviewMap } = await import('../previewMap');
    const created = await createPreviewMap(mapCanvas, { reducedMotion: reducedMotion.matches });
    mapToggle.disabled = false;
    if (!created) {
      mapNote.hidden = false;
      return;
    }
    mapNote.hidden = true;
    if (mapBox.hidden) {
      created.destroy();
      return;
    }
    map = created;
    map.onPress((id) => openPin(Number(id), false));
    refreshMap(true);
  }

  function closeMap() {
    map?.destroy();
    map = null;
    mapBox.hidden = true;
    mapNote.hidden = true;
    root.removeAttribute('data-map-on');
    mapToggle.setAttribute('aria-expanded', 'false');
    mapToggle.textContent = 'Show photos on a map';
    mapHint.hidden = false;
    setActive(null);
  }

  mapToggle.addEventListener('click', () => {
    if (mapBox.hidden) void openMap();
    else closeMap();
  });

  function setActive(id: number | null) {
    for (const row of rows) row.el.classList.toggle('is-active', row.id === id);
  }

  /** Highlights a row and opens its pin's popup; from a list link the map scrolls into view, from a pin the row does. */
  function openPin(id: number, fromList: boolean) {
    const row = rows.find((r) => r.id === id);
    if (!row || !map || !isLocated(row)) return;
    setActive(id);
    map.showPopup(String(id), popupContent(row));
    if (fromList) mapBox.scrollIntoView({ block: 'nearest', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    else row.el.scrollIntoView({ block: 'nearest', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }

  function popupContent(row: Row & { info: Located & { location: NonNullable<Located['location']> } }): HTMLElement {
    const box = el('div', 'plr-popup');
    if (row.thumb) {
      const img = el('img');
      img.alt = '';
      img.width = 64;
      img.height = 64;
      img.src = row.thumb.src;
      img.style.cssText =
        'inline-size:64px;block-size:64px;object-fit:cover;border-radius:6px;float:inline-start;margin-inline-end:10px';
      if (row.thumb.transform !== 'none') img.style.transform = row.thumb.transform;
      box.append(img);
    }
    box.append(el('strong', undefined, row.file.name));
    if (row.taken) box.append(el('div', undefined, row.taken));
    const { lat, lon } = row.info.location;
    box.append(el('div', undefined, formatCoordinate(lat, lon, LOCALE)));
    return box;
  }

  // ---- cleaning ----

  let worker: Worker | null = null;
  let jobs = 0;
  const waiting = new Map<number, (reply: CleanReply) => void>();

  function cleanInWorker(bytes: ArrayBuffer, mode: RemoveMode): Promise<CleanReply> {
    if (!worker) {
      worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
      worker.addEventListener('message', (event: MessageEvent<CleanReply>) => {
        waiting.get(event.data.id)?.(event.data);
        waiting.delete(event.data.id);
      });
    }
    const id = ++jobs;
    const request: CleanRequest = { id, mode, bytes };
    return new Promise((resolve) => {
      waiting.set(id, resolve);
      worker?.postMessage(request, [bytes]);
    });
  }

  const checkedRows = () => rows.filter((r) => r.check?.checked === true);

  /** Cleaned copies of the checked photos, made one at a time. Rows that fail are marked and left out. */
  async function cleanChecked(): Promise<{ row: Row; cleaned: Cleaned }[]> {
    const mode = remove();
    const chosen = checkedRows();
    const out: { row: Row; cleaned: Cleaned }[] = [];
    let failed = false;
    let done = 0;
    for (const row of chosen) {
      status.classList.remove('is-error');
      status.textContent = cleaningProgress(++done, chosen.length);
      const key = `${row.id}:${mode}`;
      let cleaned = cache.get(key);
      if (!cleaned) {
        const reply = await cleanInWorker(await row.file.arrayBuffer(), mode);
        if (reply.ok) {
          cleaned = { bytes: new Uint8Array(reply.bytes), modified: new Date(row.file.lastModified) };
          cache.set(key, cleaned);
        }
      }
      if (cleaned) out.push({ row, cleaned });
      else {
        failed = true;
        row.note.textContent = unsupportedNote('damaged');
        row.note.hidden = false;
      }
    }
    status.textContent = '';
    if (failed) {
      status.classList.add('is-error');
      status.textContent = CLEAN_FAILED_MESSAGE;
    }
    return out;
  }

  function markCleaned(made: number) {
    cleanedLine.textContent = cleanedMessage(made);
    cleanedLine.hidden = false;
  }

  function updateAction() {
    const state = downloadState(checkedRows().map((r) => r.file.size));
    const count = state.kind === 'empty' ? 0 : state.count;
    download.textContent = downloadLabel(count);
    download.disabled = busy || state.kind !== 'ready';
    share.disabled = busy || state.kind === 'empty';
    if (!busy) {
      status.classList.toggle('is-error', state.kind === 'too-big');
      status.textContent = state.kind === 'too-big' ? TOO_BIG_MESSAGE : '';
    }
  }

  async function withBusy(task: () => Promise<void>) {
    busy = true;
    updateAction();
    try {
      await task();
    } finally {
      busy = false;
      const keep = status.textContent;
      updateAction();
      if (keep && status.textContent === '') status.textContent = keep;
    }
  }

  download.addEventListener('click', () =>
    withBusy(async () => {
      const made = await cleanChecked();
      if (made.length === 0) return;
      if (made.length === 1 && made[0]) {
        const { row, cleaned } = made[0];
        downloadBlob(new Blob([cleaned.bytes], { type: 'image/jpeg' }), row.file.name);
      } else {
        const names = uniqueNames(made.map((m) => m.row.file.name));
        const zip = zipStore(
          made.map((m, i) => ({
            name: names[i] ?? m.row.file.name,
            data: m.cleaned.bytes,
            modified: m.cleaned.modified,
          })),
        );
        downloadBlob(zip, cleanedArchiveName(remove()));
      }
      for (const { row } of made) row.done.hidden = false;
      markCleaned(made.length);
    }),
  );

  const canShareFiles = () => {
    try {
      return (
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [new File([new Uint8Array(1)], 'a.jpg', { type: 'image/jpeg' })] })
      );
    } catch {
      return false;
    }
  };
  share.hidden = !canShareFiles();
  share.addEventListener('click', () =>
    withBusy(async () => {
      if (checkedRows().length > MAX_SHARE) {
        status.classList.add('is-error');
        status.textContent = SHARE_LIMIT_MESSAGE;
        return;
      }
      const made = await cleanChecked();
      if (made.length === 0) return;
      const names = uniqueNames(made.map((m) => m.row.file.name));
      const files = made.map(
        (m, i) =>
          new File([m.cleaned.bytes], names[i] ?? m.row.file.name, {
            type: 'image/jpeg',
            lastModified: m.cleaned.modified.getTime(),
          }),
      );
      try {
        await navigator.share({ files });
      } catch (error) {
        // Closing the sheet is not an error. Anything else (often: too long since the tap) keeps the copies for the next press.
        if (error instanceof DOMException && error.name === 'AbortError') return;
        status.classList.add('is-error');
        status.textContent = SHARE_FAILED_MESSAGE;
        return;
      }
      for (const { row } of made) row.done.hidden = false;
      markCleaned(made.length);
    }),
  );

  for (const input of root.querySelectorAll<HTMLInputElement>('input[name="gpxv-plr-remove"]')) {
    input.addEventListener('change', () => {
      const mode = remove();
      for (const hint of root.querySelectorAll<HTMLElement>('[data-plr-hint]'))
        hint.hidden = hint.dataset.plrHint !== mode;
    });
  }
  for (const input of root.querySelectorAll<HTMLInputElement>('input[name="gpxv-plr-units"]')) {
    input.addEventListener('change', () => rows.filter(isLocated).forEach(fillWhere));
  }

  // ---- ending ----

  function revokeAll() {
    for (const url of objectUrls.splice(0)) URL.revokeObjectURL(url);
  }

  function clearAll() {
    closeMap();
    revokeAll();
    rows.length = 0;
    cache.clear();
    list.replaceChildren();
    notes.hidden = true;
    cleanedLine.hidden = true;
    status.textContent = '';
    work.hidden = true;
    intro.hidden = false;
    zone.reset();
    delete root.dataset.state;
  }
}
