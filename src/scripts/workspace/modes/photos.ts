// The Photos mode: add JPEG photos to the open track and see each one where you were when you took it, matched by
// time (the maths is in photos/match.ts). Loaded the first time the Photos tab opens. Photos are read, never changed or
// uploaded; the list stays while the visitor moves between tabs and goes when another file opens. The only step this
// mode applies is Add as waypoints. File names and EXIF text come from the files, so rows are built with
// createElement and textContent, never innerHTML.
import type { Units } from '../../gpx/format';
import { nearestPointIndex } from '../../gpx/split';
import { sliderText } from '../../gpx/trim';
import { formatTaken } from '../../photos/rows';
import type { PhotoInfo } from '../../photos/exif';
import { limitMessages, readingProgress, unsupportedNote } from '../../photos/messages';
import {
  buildTimeIndex,
  correctionFrom,
  defaultZone,
  joinCorrection,
  limitCorrection,
  placePhoto,
  placementSummary,
  splitCorrection,
  zoneOptions,
  type PhotoPlacement,
  type PlacementTrack,
  type PhotoWaypoint,
} from '../../photos/match';
import { geotagPosition } from '../../photos/geotag';
import {
  GEOTAG_ARCHIVE_SUFFIX,
  GEOTAG_FAILED_MESSAGE,
  geotagDoneMessage,
  geotagFailedNote,
  geotagLabel,
  geotagProgress,
  tooMuchDataNote,
} from '../../photos/geotagMessages';
import { SHARE_FAILED_MESSAGE, SHARE_LIMIT_MESSAGE, TOO_BIG_MESSAGE } from '../../photos/messages';
import { placementNote, placementSummaryLine, waypointsLabel } from '../../photos/placeMessages';
import { readHead, thumbnailFor, type Thumb } from '../../photos/read';
import { admitFiles, compareRows, downloadState, MAX_SHARE, uniqueNames } from '../../photos/rows';
import { need } from '../../tools/dom';
import { downloadBlob } from '../../tools/download';
import { outputFileName } from '../../tools/fileName';
import { canShareFiles } from '../../tools/share';
import { createGeotagWriter } from '../../tools/photos/geotagClient';
import { ZipError, zipStore } from '../../tools/zip';
import type { Overlay, PhotoPin, ToolContext, ToolHandle } from '../contract';

const LOCALE = 'en';
const READ_AT_ONCE = 4;
const UNSORTED = "The track's times aren't in order; photos were placed by sorted time.";
const NO_TIME = 'No time taken in this photo';
const OWN_LOCATION = 'Has its own location';
const FROM_PHOTO = '(from the photo)';
const TOO_FAR = 'That is more than a week from the track. Check the time zone of the camera first.';
const NOTHING_TO_ADD = 'Add photos that have a time to add them as waypoints.';

type Entry = {
  id: string;
  file: File;
  info: PhotoInfo;
  thumb: Thumb | null;
  /** An object URL for the photo itself, made when its popup first opens. */
  fullUrl: string | null;
  /** Whether the geotagged download includes this photo (when it can). */
  include: boolean;
};

/** What the mode keeps for the open file while the visitor is on other tabs. */
type Kept = {
  entries: Entry[];
  urls: string[];
  zone: number;
  correction: number;
  nextId: number;
  /** Photos with a location of their own are geotagged too, with the track's position. */
  replace: boolean;
};

let kept: Kept | null = null;

/** The photos the visitor has added for the open file, with the clock settings, or null when there are none. */
export function placedPhotoSources(): {
  files: { id: string; file: File; info: PhotoInfo }[];
  zone: number;
  correction: number;
} | null {
  if (!kept || kept.entries.length === 0) return null;
  return {
    files: kept.entries.map(({ id, file, info }) => ({ id, file, info })),
    zone: kept.zone,
    correction: kept.correction,
  };
}

const template = () => need<HTMLTemplateElement>(document, 'template[data-gpxw-template="photos"]');
const nextTurn = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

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

/** The state for this file, made on first use and let go when another file opens or the workspace closes. */
function keptFor(ctx: ToolContext, zone: number): Kept {
  if (kept) return kept;
  const state: Kept = { entries: [], urls: [], zone, correction: 0, nextId: 1, replace: false };
  kept = state;
  ctx.onFileEnd(() => {
    for (const url of state.urls) URL.revokeObjectURL(url);
    if (kept === state) kept = null;
  });
  return state;
}

type Row = {
  li: HTMLLIElement;
  where: HTMLElement;
  note: HTMLElement;
  show: HTMLButtonElement | null;
  /** The "Include" label and its checkbox, for a photo that can be geotagged. */
  includeLabel: HTMLLabelElement | null;
  include: HTMLInputElement | null;
};

export function mount(ctx: ToolContext): ToolHandle {
  const { root, file } = ctx;
  const source = file.track;
  const track: PlacementTrack = {
    lon: source.lon,
    lat: source.lat,
    time: source.time,
    ele: source.ele,
    cumulative: source.cumulative,
  };
  const count = track.lon.length;
  const timeIndex = buildTimeIndex(track.time);
  const first = timeIndex.order[0];
  const deviceOffset = first === undefined ? 0 : -new Date(track.time[first]).getTimezoneOffset();
  const state = keptFor(ctx, defaultZone(file.startOffsetMinutes, deviceOffset));
  let units: Units = ctx.units;
  let disposed = false;
  let frame = 0;
  let queue: Promise<void> = Promise.resolve();
  let activeId: string | null = null;
  let picking: { id: string; index: number; stop: AbortController } | null = null;
  const rows = new Map<string, Row>();
  let placements = new Map<string, PhotoPlacement>();

  root.replaceChildren(template().content.cloneNode(true));
  const addButton = need<HTMLButtonElement>(root, '[data-photos-add]');
  const input = need<HTMLInputElement>(root, '[data-photos-input]');
  const statusEl = need<HTMLElement>(root, '[data-photos-status]');
  const notesEl = need<HTMLUListElement>(root, '[data-photos-notes]');
  const zoneSelect = need<HTMLSelectElement>(root, '[data-photos-zone]');
  const minutes = need<HTMLInputElement>(root, '[data-photos-minutes]');
  const seconds = need<HTMLInputElement>(root, '[data-photos-seconds]');
  const direction = need<HTMLSelectElement>(root, '[data-photos-direction]');
  const list = need<HTMLUListElement>(root, '[data-photos-list]');
  const pickBox = need<HTMLElement>(root, '[data-photos-pick]');
  const pickTitle = need<HTMLElement>(root, '[data-photos-pick-title]');
  const guide = need<HTMLElement>(root, '[data-photos-guide]');
  const place = need<HTMLInputElement>(root, '[data-photos-place]');
  const placeText = need<HTMLElement>(root, '[data-photos-place-text]');
  const setButton = need<HTMLButtonElement>(root, '[data-photos-set]');
  const pickCancel = need<HTMLButtonElement>(root, '[data-photos-pick-cancel]');
  const replaceBox = need<HTMLInputElement>(root, '[data-photos-replace]');
  const downloadButton = need<HTMLButtonElement>(root, '[data-photos-download]');
  const shareButton = need<HTMLButtonElement>(root, '[data-photos-share]');
  const geotagStatus = need<HTMLElement>(root, '[data-photos-geotag-status]');
  const geotagNotes = need<HTMLUListElement>(root, '[data-photos-geotag-notes]');

  const urlFor = (blob: Blob): string => {
    const url = URL.createObjectURL(blob);
    state.urls.push(url);
    return url;
  };

  // ---- The track on the map -------------------------------------------------------------------------------------

  const segments: [number, number][][] = [];
  for (const [n, start] of source.segmentStarts.entries()) {
    const end = source.segmentStarts[n + 1] ?? count;
    const line: [number, number][] = [];
    for (let i = start; i < end; i++) line.push([track.lon[i], track.lat[i]]);
    segments.push(line);
  }

  function drawOverlay() {
    const overlay: Overlay = {
      lines: segments.map((coords) => ({ coords, style: 'kept' as const })),
      circles: [],
      points: picking ? [{ coord: [track.lon[picking.index], track.lat[picking.index]], kind: 'stop' }] : [],
      markers:
        count > 0
          ? [
              { coord: [track.lon[0], track.lat[0]], kind: 'start' },
              { coord: [track.lon[count - 1], track.lat[count - 1]], kind: 'finish' },
            ]
          : [],
    };
    ctx.overlay(overlay);
  }

  // ---- Clock controls -------------------------------------------------------------------------------------------

  zoneSelect.replaceChildren(
    ...zoneOptions().map((z) => {
      const option = el('option', undefined, z.label);
      option.value = String(z.minutes);
      return option;
    }),
  );

  function writeCorrection() {
    const parts = splitCorrection(state.correction);
    minutes.value = String(parts.minutes);
    seconds.value = String(parts.seconds);
    direction.value = parts.direction;
  }
  const readCorrection = () =>
    limitCorrection(
      joinCorrection({
        minutes: minutes.valueAsNumber,
        seconds: seconds.valueAsNumber,
        direction: direction.value === 'behind' ? 'behind' : 'ahead',
      }),
    );

  // ---- Placement and the list -----------------------------------------------------------------------------------

  const timeOf = (entry: Entry): string | null => (entry.info.ok ? formatTaken(entry.info.taken, LOCALE) : null);

  function recompute() {
    placements = new Map(
      state.entries.map((entry) => {
        const info = entry.info;
        const placed: PhotoPlacement = info.ok
          ? placePhoto(
              { taken: info.taken, location: info.location },
              { zoneMinutes: state.zone, correctionSeconds: state.correction },
              track,
              timeIndex,
            )
          : { kind: 'none' };
        return [entry.id, placed];
      }),
    );
  }

  const placementOf = (id: string): PhotoPlacement => placements.get(id) ?? { kind: 'none' };

  /** Where the photo sits, if it is on the map. */
  function coordsOf(placed: PhotoPlacement): [number, number] | null {
    if (placed.kind === 'time') return [placed.placement.lon, placed.placement.lat];
    if (placed.kind === 'own') return [placed.lon, placed.lat];
    return null;
  }

  function buildRow(entry: Entry): Row {
    const li = el('li', 'gpxw-photo-row');
    li.dataset.id = entry.id;
    const box = el('span', 'gpxw-photo-thumb');
    if (entry.thumb) {
      const img = el('img');
      img.alt = '';
      img.width = 64;
      img.height = 64;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.src = entry.thumb.src;
      if (entry.thumb.transform !== 'none') img.style.transform = entry.thumb.transform;
      // An embedded thumbnail can be damaged even when the photo isn't: show the photo itself then.
      img.addEventListener(
        'error',
        () => {
          img.style.transform = '';
          img.src = urlFor(entry.file);
        },
        { once: true },
      );
      box.append(img);
    }
    const body = el('div', 'gpxw-photo-body');
    const name = el('p', 'gpxw-photo-name', entry.file.name);
    name.title = entry.file.name;
    body.append(name);
    const info = entry.info;
    if (info.ok) {
      const taken = timeOf(entry);
      const own = typeof info.taken?.offsetMinutes === 'number';
      body.append(el('p', 'gpxw-photo-meta', taken === null ? NO_TIME : own ? `${taken} ${FROM_PHOTO}` : taken));
    }
    const where = el('p', 'gpxw-photo-meta');
    const note = el('p', 'gpxw-photo-note');
    note.hidden = true;
    body.append(where, note);
    let show: HTMLButtonElement | null = null;
    let includeLabel: HTMLLabelElement | null = null;
    let include: HTMLInputElement | null = null;
    if (!info.ok) {
      note.textContent = unsupportedNote(info.reason);
      note.hidden = false;
    } else {
      const actions = el('div', 'gpxw-photo-actions');
      show = el('button', undefined, 'Show on map');
      show.type = 'button';
      show.dataset.act = 'show';
      show.setAttribute('aria-label', `Show on map: ${entry.file.name}`);
      actions.append(show);
      if (info.taken) {
        const here = el('button', undefined, 'This photo was taken here');
        here.type = 'button';
        here.dataset.act = 'here';
        here.setAttribute('aria-label', `This photo was taken here: ${entry.file.name}`);
        actions.append(here);
      }
      body.append(actions);
      includeLabel = el('label', 'gpxw-check gpxw-photo-include');
      include = el('input');
      include.type = 'checkbox';
      include.checked = entry.include;
      include.dataset.include = '';
      const includeText = el('span', undefined, 'Include');
      include.setAttribute('aria-label', `Include ${entry.file.name} in the geotagged copies`);
      includeLabel.append(include, includeText);
      includeLabel.hidden = true;
      body.append(includeLabel);
    }
    li.append(box, body);
    return { li, where, note, show, includeLabel, include };
  }

  function updateRow(entry: Entry, row: Row) {
    const placed = placementOf(entry.id);
    const found = placed.kind === 'none' ? null : placed.placement;
    row.li.dataset.placed = placed.kind;
    if (found) row.li.dataset.at = String(found.index);
    else delete row.li.dataset.at;
    if (activeId === entry.id) row.li.dataset.active = '';
    else delete row.li.dataset.active;
    row.where.textContent =
      placed.kind === 'own'
        ? OWN_LOCATION
        : found
          ? `Placed at ${sliderText(track, found.index, units, file.startOffsetMinutes)}`
          : '';
    const far = found ? placementNote(found) : null;
    if (entry.info.ok) {
      row.note.textContent = far ?? '';
      row.note.hidden = far === null;
    }
    if (row.show) row.show.hidden = coordsOf(placed) === null;
    if (row.includeLabel) row.includeLabel.hidden = geotagPosition(placed, state.replace) === null;
  }

  const rank = (entry: Entry) => (entry.info.ok ? 0 : 1);

  function sortedEntries(): Entry[] {
    return state.entries.toSorted(
      (a, b) =>
        rank(a) - rank(b) ||
        compareRows(
          { name: a.file.name, located: false, taken: a.info.ok ? a.info.taken : null },
          { name: b.file.name, located: false, taken: b.info.ok ? b.info.taken : null },
        ),
    );
  }

  function layoutList() {
    for (const entry of state.entries) if (!rows.has(entry.id)) rows.set(entry.id, buildRow(entry));
    list.replaceChildren(...sortedEntries().flatMap((entry) => rows.get(entry.id)?.li ?? []));
  }

  function pinsOf(): PhotoPin[] {
    return state.entries.flatMap((entry): PhotoPin[] => {
      const placed = placementOf(entry.id);
      const at = coordsOf(placed);
      if (!at) return [];
      const taken = timeOf(entry);
      return [
        {
          id: entry.id,
          lon: at[0],
          lat: at[1],
          label: taken === null ? entry.file.name : `${entry.file.name}, taken ${taken}`,
          image: entry.thumb,
          own: placed.kind === 'own',
        },
      ];
    });
  }

  function collectWaypoints(): PhotoWaypoint[] {
    return state.entries.flatMap((entry): PhotoWaypoint[] => {
      const placed = placementOf(entry.id);
      const at = coordsOf(placed);
      if (!at || placed.kind === 'none' || placed.instant === null) return [];
      return [
        {
          name: entry.file.name,
          time: placed.instant,
          lon: at[0],
          lat: at[1],
          ele: placed.placement?.ele ?? null,
        },
      ];
    });
  }

  let reading: string | null = null;
  function writeStatus() {
    if (reading !== null) {
      statusEl.textContent = reading;
      return;
    }
    const analysed = state.entries.filter((entry) => entry.info.ok);
    if (state.entries.length === 0) {
      statusEl.textContent = 'No photos added yet.';
      return;
    }
    statusEl.textContent = placementSummaryLine(placementSummary(analysed.map((entry) => placementOf(entry.id))));
  }

  function updateAction() {
    const ready = collectWaypoints().length > 0;
    ctx.setApplyEnabled(ready, ready ? undefined : NOTHING_TO_ADD);
    ctx.setPrimaryAction({
      label: 'Add as waypoints',
      enabled: ready,
      appliesStep: true,
      run: () => {
        const waypoints = collectWaypoints();
        if (waypoints.length === 0) return;
        return ctx.applyStep({ waypoints }, waypointsLabel(waypoints.length));
      },
    });
  }

  /** Everything that follows from the photos, the zone or the correction: rows, pins, summary, the action. */
  function render() {
    frame = 0;
    if (disposed) return;
    recompute();
    for (const entry of state.entries) {
      const row = rows.get(entry.id);
      if (row) updateRow(entry, row);
    }
    ctx.photos.setPins(pinsOf());
    writeStatus();
    updateAction();
    updateGeotag();
  }
  const schedule = () => {
    if (frame === 0) frame = window.requestAnimationFrame(render);
  };

  // ---- Adding photos --------------------------------------------------------------------------------------------

  function showNotes(messages: readonly string[]) {
    const all = timeIndex.sorted ? messages : [...messages, UNSORTED];
    notesEl.replaceChildren(...all.map((m) => el('li', undefined, m)));
    notesEl.hidden = all.length === 0;
  }

  async function readPhotos(files: File[]) {
    const mine = state;
    const admitted = admitFiles(mine.entries.length, files);
    showNotes(limitMessages(admitted));
    const taking = admitted.accepted.flatMap((i) => files[i] ?? []);
    if (taking.length === 0) return;
    let done = 0;
    let next = 0;
    const created: Entry[] = [];
    const say = () => {
      reading = readingProgress(done, taking.length);
      if (!disposed) writeStatus();
    };
    say();
    await Promise.all(
      Array.from({ length: READ_AT_ONCE }, async () => {
        while (next < taking.length) {
          const photo = taking[next++];
          if (!photo) break;
          const { info, head } = await readHead(photo);
          const thumb = thumbnailFor(photo, info, head, (blob) => {
            const url = URL.createObjectURL(blob);
            mine.urls.push(url);
            return url;
          });
          created.push({ id: String(mine.nextId++), file: photo, info, thumb, fullUrl: null, include: true });
          done++;
          say();
          if (done % 25 === 0) await nextTurn();
        }
      }),
    );
    reading = null;
    // Another file opened while these were read: they belong to a file that is gone, and their URLs were revoked.
    if (kept !== mine) return;
    mine.entries.push(...created);
    if (disposed) return;
    layoutList();
    render();
  }

  function addPhotos(files: File[]) {
    queue = queue.then(() => readPhotos(files));
  }

  // The input is emptied before it opens (so the same photo can be chosen twice), not after a choice: a browser may
  // drop what a file object points at when its input is cleared.
  addButton.addEventListener('click', () => {
    input.value = '';
    input.click();
  });
  input.addEventListener('change', () => addPhotos(Array.from(input.files ?? [])));

  // ---- Zone and correction --------------------------------------------------------------------------------------

  zoneSelect.addEventListener('change', () => {
    state.zone = Number(zoneSelect.value);
    schedule();
  });
  for (const control of [minutes, seconds, direction]) {
    control.addEventListener('input', () => {
      state.correction = readCorrection();
      schedule();
    });
  }
  // Once the visitor leaves a field, it reads as minutes and seconds again (90 seconds becomes 1 minute 30).
  for (const control of [minutes, seconds, direction]) control.addEventListener('change', writeCorrection);

  // ---- Where a photo was taken ----------------------------------------------------------------------------------

  function writePlace() {
    if (!picking) return;
    const text = sliderText(track, picking.index, units, file.startOffsetMinutes);
    place.value = String(picking.index);
    place.setAttribute('aria-valuetext', text);
    placeText.textContent = text;
  }

  function stopPicking(focus: boolean) {
    const was = picking;
    if (!was) return;
    picking = null;
    was.stop.abort();
    ctx.onMapPress(null);
    pickBox.hidden = true;
    guide.textContent = '';
    drawOverlay();
    if (focus) rows.get(was.id)?.li.querySelector<HTMLButtonElement>('[data-act="here"]')?.focus();
  }

  function startPicking(id: string) {
    const entry = state.entries.find((e) => e.id === id);
    if (!entry || !entry.info.ok || !entry.info.taken) return;
    stopPicking(false);
    const placed = placementOf(id);
    const stop = new AbortController();
    picking = { id, index: placed.kind === 'none' || !placed.placement ? 0 : placed.placement.index, stop };
    pickTitle.textContent = `Where was ${entry.file.name} taken?`;
    guide.textContent = `Press the place on the track where ${entry.file.name} was taken.`;
    pickBox.hidden = false;
    place.max = String(Math.max(0, count - 1));
    writePlace();
    drawOverlay();
    ctx.onMapPress((lon, lat) => {
      const nearest = nearestPointIndex(track.lon, track.lat, lon, lat);
      if (nearest >= 0) choose(nearest);
    });
    // Escape cancels the picking, not the whole mode: capture it before the panel's own handler sees it.
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key !== 'Escape') return;
        e.preventDefault();
        e.stopPropagation();
        stopPicking(true);
      },
      { capture: true, signal: stop.signal },
    );
    place.focus();
  }

  /** The photo being placed was taken at this track point: the clock correction follows from it. */
  function choose(index: number) {
    const was = picking;
    if (!was) return;
    const entry = state.entries.find((e) => e.id === was.id);
    const taken = entry?.info.ok ? entry.info.taken : null;
    const pointTime = track.time[index];
    if (!entry || !taken || !Number.isFinite(pointTime)) return;
    const wanted = correctionFrom(taken, state.zone, pointTime);
    if (limitCorrection(wanted) !== wanted) {
      guide.textContent = TOO_FAR;
      return;
    }
    state.correction = wanted;
    writeCorrection();
    stopPicking(true);
    render();
    const parts = splitCorrection(wanted);
    statusEl.textContent = `Camera clock set to ${parts.minutes} minutes ${parts.seconds} seconds ${parts.direction}.`;
  }

  place.addEventListener('input', () => {
    if (!picking) return;
    picking.index = Number(place.value);
    writePlace();
    drawOverlay();
  });
  setButton.addEventListener('click', () => {
    if (picking) choose(picking.index);
  });
  pickCancel.addEventListener('click', () => stopPicking(true));

  // ---- The pin popup --------------------------------------------------------------------------------------------

  function popupFor(entry: Entry, placed: PhotoPlacement): HTMLElement {
    const box = el('div', 'gpxw-popup-box');
    const frameEl = el('div', 'gpxw-popup-frame');
    const img = el('img');
    img.alt = `Photo ${entry.file.name}`;
    img.width = 240;
    img.height = 180;
    entry.fullUrl ??= urlFor(entry.file);
    img.src = entry.fullUrl;
    frameEl.append(img);
    box.append(frameEl, el('b', undefined, entry.file.name));
    const taken = timeOf(entry);
    if (taken) box.append(el('p', undefined, taken));
    const found = placed.kind === 'none' ? null : placed.placement;
    if (found) box.append(el('p', undefined, sliderText(track, found.index, units, file.startOffsetMinutes)));
    return box;
  }

  function setActive(id: string | null) {
    if (activeId !== null) delete rows.get(activeId)?.li.dataset.active;
    activeId = id;
    if (id !== null) {
      const row = rows.get(id);
      if (row) row.li.dataset.active = '';
    }
  }

  function openPin(id: string, fromMap: boolean) {
    const entry = state.entries.find((e) => e.id === id);
    const placed = placementOf(id);
    if (!entry || coordsOf(placed) === null) return;
    setActive(id);
    ctx.photos.show(id, popupFor(entry, placed));
    if (fromMap) rows.get(id)?.li.scrollIntoView({ block: 'nearest' });
  }
  ctx.photos.onPress((id) => openPin(id, true));

  list.addEventListener('change', (event) => {
    const box =
      event.target instanceof HTMLInputElement && event.target.dataset.include !== undefined ? event.target : null;
    const id = box?.closest<HTMLElement>('.gpxw-photo-row')?.dataset.id;
    const entry = state.entries.find((e) => e.id === id);
    if (!box || !entry) return;
    entry.include = box.checked;
    updateGeotag();
  });

  list.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    // The include checkbox is not a request to open the photo.
    if (target?.closest('[data-include]') || target?.closest('.gpxw-photo-include')) return;
    const row = target?.closest<HTMLElement>('.gpxw-photo-row');
    const id = row?.dataset.id;
    if (!target || !id) return;
    const act = target.closest<HTMLElement>('[data-act]')?.dataset.act;
    if (act === 'here') startPicking(id);
    else openPin(id, false);
  });

  // ---- Geotagged copies -----------------------------------------------------------------------------------------

  const writer = createGeotagWriter();
  let busy = false;

  /** The photos the download would include, in list order, each with the position to write. */
  function geotagChosen(): { entry: Entry; position: NonNullable<ReturnType<typeof geotagPosition>> }[] {
    return sortedEntries().flatMap((entry) => {
      const position = entry.include ? geotagPosition(placementOf(entry.id), state.replace) : null;
      return position ? [{ entry, position }] : [];
    });
  }

  function say(message: string, error = false) {
    geotagStatus.classList.toggle('is-error', error);
    geotagStatus.textContent = message;
  }

  function updateGeotag() {
    const chosen = geotagChosen();
    const size = downloadState(chosen.map((c) => c.entry.file.size));
    downloadButton.textContent = geotagLabel(chosen.length);
    downloadButton.disabled = busy || size.kind !== 'ready';
    shareButton.disabled = busy || chosen.length === 0;
    if (!busy) {
      const tooBig = size.kind === 'too-big';
      // A message left by the last download stays until something changes the choice.
      if (tooBig) say(TOO_BIG_MESSAGE, true);
      else if (geotagStatus.textContent === TOO_BIG_MESSAGE) say('');
    }
  }

  /** Copies of the chosen photos with the location written in, made one at a time; failures are listed and left out. */
  async function writeChosen(): Promise<{ name: string; bytes: Uint8Array<ArrayBuffer>; modified: Date }[]> {
    const chosen = geotagChosen();
    const made: { name: string; bytes: Uint8Array<ArrayBuffer>; modified: Date }[] = [];
    const skipped: string[] = [];
    let failed = false;
    let done = 0;
    geotagNotes.hidden = true;
    for (const { entry, position } of chosen) {
      if (disposed) return [];
      say(geotagProgress(++done, chosen.length));
      let reply;
      try {
        reply = await writer.write(await entry.file.arrayBuffer(), position);
      } catch {
        reply = { ok: false, reason: 'damaged' } as const;
      }
      if (reply.ok) {
        made.push({
          name: entry.file.name,
          bytes: new Uint8Array(reply.bytes),
          modified: new Date(entry.file.lastModified),
        });
      } else if (reply.reason === 'too-big') {
        skipped.push(tooMuchDataNote(entry.file.name));
      } else {
        failed = true;
        skipped.push(geotagFailedNote(entry.file.name));
      }
    }
    geotagNotes.replaceChildren(...skipped.map((m) => el('li', undefined, m)));
    geotagNotes.hidden = skipped.length === 0;
    say(failed ? GEOTAG_FAILED_MESSAGE : '', failed);
    return made;
  }

  async function withBusy(task: () => Promise<void>) {
    busy = true;
    updateGeotag();
    try {
      await task();
    } finally {
      busy = false;
      const keep = geotagStatus.textContent;
      const wasError = geotagStatus.classList.contains('is-error');
      updateGeotag();
      if (keep && geotagStatus.textContent === '') say(keep, wasError);
    }
  }

  downloadButton.addEventListener('click', () =>
    withBusy(async () => {
      const made = await writeChosen();
      if (made.length === 0) return;
      if (made.length === 1 && made[0]) {
        downloadBlob(new Blob([made[0].bytes], { type: 'image/jpeg' }), made[0].name);
      } else {
        const names = uniqueNames(made.map((m) => m.name));
        try {
          const zip = zipStore(made.map((m, i) => ({ name: names[i] ?? m.name, data: m.bytes, modified: m.modified })));
          downloadBlob(zip, outputFileName(file.title, GEOTAG_ARCHIVE_SUFFIX, 'zip'));
        } catch (error) {
          if (!(error instanceof ZipError)) throw error;
          say(TOO_BIG_MESSAGE, true);
          return;
        }
      }
      say(geotagDoneMessage(made.length));
    }),
  );

  shareButton.hidden = !canShareFiles();
  shareButton.addEventListener('click', () =>
    withBusy(async () => {
      if (geotagChosen().length > MAX_SHARE) return say(SHARE_LIMIT_MESSAGE, true);
      const made = await writeChosen();
      if (made.length === 0) return;
      const names = uniqueNames(made.map((m) => m.name));
      const files = made.map(
        (m, i) => new File([m.bytes], names[i] ?? m.name, { type: 'image/jpeg', lastModified: m.modified.getTime() }),
      );
      try {
        await navigator.share({ files });
      } catch (error) {
        // Closing the sheet is not an error; anything else (often: too long since the tap) is worth saying.
        if (error instanceof DOMException && error.name === 'AbortError') return say('');
        return say(SHARE_FAILED_MESSAGE, true);
      }
      say(geotagDoneMessage(made.length));
    }),
  );

  replaceBox.addEventListener('change', () => {
    state.replace = replaceBox.checked;
    schedule();
  });

  // ---- Start ----------------------------------------------------------------------------------------------------

  zoneSelect.value = String(state.zone);
  replaceBox.checked = state.replace;
  writeCorrection();
  showNotes([]);
  drawOverlay();
  layoutList();
  render();

  return {
    settings: () => ({ waypoints: collectWaypoints() }),
    stepLabel: () => waypointsLabel(collectWaypoints().length),
    setUnits(next) {
      units = next;
      writePlace();
      schedule();
    },
    addPhotos,
    unmount() {
      disposed = true;
      writer.dispose();
      window.cancelAnimationFrame(frame);
      frame = 0;
      stopPicking(false);
      ctx.photos.setPins([]);
      ctx.photos.closePopup();
    },
  };
}
