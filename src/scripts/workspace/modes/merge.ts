// The Merge mode: the list of files to join, their order, how to join them, and a live preview on the map.
// Loaded the first time the Merge tab opens. The rules are in gpx/merge.ts and the words in gpx/mergeText.ts; this
// builds the rows and wires the controls.
import { distanceMeasure, joinMeasure, kickerDate, number, type Units } from '../../gpx/format';
import {
  checkLimits,
  defaultName,
  insertByStart,
  isDuplicate,
  JOIN_MODES,
  mergeLabel,
  mergeSummary,
  OPEN_ID,
  overlapNotes,
  sortByStart,
  type JoinMode,
  type SourceSummary,
} from '../../gpx/merge';
import {
  ADD_HINT,
  alreadyAdded,
  boundsOfLines,
  duplicatesNote,
  JOIN_HINTS,
  limitMessage,
  movedMessage,
  NEED_ONE_MORE,
  overlapNote,
  removedMessage,
  summaryLine,
} from '../../gpx/mergeText';
import { MULTI_TRACK_COLORS } from '../../gpx/ui/palette';
import { need } from '../../tools/dom';
import type { AddedFile, Overlay, ToolContext, ToolHandle } from '../contract';
import { READ_MESSAGES, type ReadFailure } from '../messages';
import { addSource, nextSourceId } from '../sources';

const OVERLAP_FAQ = '/merge-gpx-files/#why-do-two-of-my-files-overlap';

type Row = {
  id: string;
  /** What the row is called: the file's title, or its file name when it has none. */
  name: string;
  fileName: string;
  size: number;
  open: boolean;
  summary: SourceSummary;
  failure: ReadFailure | null;
  /** Milliseconds of the first point; the list is ordered by it. */
  start: number | null;
};

const EMPTY: SourceSummary = {
  title: '',
  start: null,
  end: null,
  distance: 0,
  points: 0,
  first: null,
  last: null,
  waypoints: [],
  lines: [],
};

function template(): HTMLTemplateElement {
  return need<HTMLTemplateElement>(document, 'template[data-gpxw-template="merge"]');
}

function iconButton(action: 'up' | 'down' | 'remove', label: string): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'gpxw-icon';
  button.dataset.action = action;
  button.setAttribute('aria-label', label);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', '18');
  svg.setAttribute('height', '18');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute(
    'd',
    action === 'up' ? 'M3.5 10 8 5.5l4.5 4.5' : action === 'down' ? 'M3.5 6 8 10.5 12.5 6' : 'm4 4 8 8m0-8-8 8',
  );
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.8');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  button.append(svg);
  return button;
}

export function mount(ctx: ToolContext): ToolHandle {
  const { root, file } = ctx;
  let units: Units = ctx.units;
  let disposed = false;

  root.replaceChildren(template().content.cloneNode(true));
  const list = need<HTMLUListElement>(root, '[data-merge-list]');
  const addButton = need<HTMLButtonElement>(root, '[data-merge-add]');
  const input = need<HTMLInputElement>(root, '[data-merge-input]');
  const sortButton = need<HTMLButtonElement>(root, '[data-merge-sort]');
  const statusEl = need<HTMLElement>(root, '[data-merge-status]');
  const liveEl = need<HTMLElement>(root, '[data-merge-live]');
  const emptyEl = need<HTMLElement>(root, '[data-merge-empty]');
  const joinHint = need<HTMLElement>(root, '[data-merge-join-hint]');
  const nameInput = need<HTMLInputElement>(root, '[data-merge-name]');
  const summaryEl = need<HTMLElement>(root, '[data-merge-summary]');
  const joinInputs = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="gpxv-join"]'));

  let rows: Row[] = [];
  let mode: JoinMode = 'one-track';
  let nameEdited = false;
  /** Files being read; Apply waits for them so the order it sends is complete. */
  let reading = 0;
  let queue: Promise<void> = Promise.resolve();

  const displayName = (summary: SourceSummary, fileName: string) => summary.title || fileName;
  const okRows = () => rows.filter((r) => r.failure === null);
  const totalBytes = () => rows.reduce((n, r) => n + r.size, 0);
  const say = (text: string) => {
    liveEl.textContent = '';
    window.requestAnimationFrame(() => {
      if (!disposed) liveEl.textContent = text;
    });
  };

  // ---- Drawing -----------------------------------------------------------------------------------------------------

  function renderRows(focus?: { id: string; action: 'up' | 'down' | 'remove' | 'add' }) {
    const notes = overlapNotes(
      okRows().map((r) => ({ id: r.id, name: r.name, start: r.summary.start, end: r.summary.end })),
    );
    list.replaceChildren(
      ...rows.map((row, index) => {
        const item = document.createElement('li');
        item.className = 'gpxw-row';
        item.dataset.id = row.id;
        const swatch = document.createElement('span');
        swatch.className = 'gpxw-swatch';
        swatch.style.setProperty('--swatch', MULTI_TRACK_COLORS[index % MULTI_TRACK_COLORS.length]);
        swatch.setAttribute('aria-hidden', 'true');
        const main = document.createElement('div');
        main.className = 'gpxw-row-main';
        const name = document.createElement('span');
        name.className = 'gpxw-row-name';
        name.id = `gpxw-merge-row-${row.id}`;
        name.textContent = row.open ? `${row.name} (open now)` : row.name;
        const date = document.createElement('span');
        date.className = 'gpxw-row-date';
        date.textContent = row.failure
          ? row.fileName
          : row.summary.start === null
            ? 'No times'
            : kickerDate(row.summary.start);
        main.append(name, date);
        item.append(swatch, main);

        if (!row.failure) {
          const nums = document.createElement('span');
          nums.className = 'gpxw-row-nums';
          nums.textContent = `${joinMeasure(distanceMeasure(row.summary.distance, units))} · ${number(row.summary.points, 0)} points`;
          item.append(nums);
        }

        const buttons = document.createElement('div');
        buttons.className = 'gpxw-row-buttons';
        const up = iconButton('up', 'Move up');
        const down = iconButton('down', 'Move down');
        const remove = iconButton('remove', 'Remove');
        for (const button of [up, down, remove]) button.setAttribute('aria-describedby', name.id);
        up.disabled = index === 0;
        down.disabled = index === rows.length - 1;
        if (row.open) {
          remove.disabled = true;
          remove.title = 'This is the open file';
          remove.setAttribute('aria-description', 'This is the open file');
        }
        buttons.append(up, down, remove);
        item.append(buttons);

        const note = row.failure ? READ_MESSAGES[row.failure] : notes.get(row.id);
        if (note) {
          const p = document.createElement('p');
          p.className = 'gpxw-row-note';
          if (row.failure) p.textContent = note;
          else {
            const link = document.createElement('a');
            link.href = OVERLAP_FAQ;
            link.target = '_blank';
            link.rel = 'noopener';
            link.textContent = overlapNote(note);
            p.append(link);
          }
          item.append(p);
        }
        return item;
      }),
    );
    if (focus) restoreFocus(focus);
  }

  function restoreFocus(focus: { id: string; action: 'up' | 'down' | 'remove' | 'add' }) {
    if (focus.action === 'add') {
      addButton.focus();
      return;
    }
    const item = Array.from(list.children).find((c) => c instanceof HTMLElement && c.dataset.id === focus.id);
    const buttons = item ? Array.from(item.querySelectorAll<HTMLButtonElement>('.gpxw-icon')) : [];
    const wanted = buttons.find((b) => b.dataset.action === focus.action);
    // At either end the button that moved the row there is off, so its neighbour takes the focus.
    (wanted && !wanted.disabled ? wanted : buttons.find((b) => !b.disabled))?.focus();
  }

  function drawOverlay(): Overlay {
    const ok = okRows();
    const lines: Overlay['lines'] = [];
    const markers: Overlay['markers'] = [];
    ok.forEach((row, i) => {
      const color = MULTI_TRACK_COLORS[rows.indexOf(row) % MULTI_TRACK_COLORS.length];
      for (const line of row.summary.lines) {
        if (line.coords.length > 1) lines.push({ coords: line.coords, style: 'part', color, dashed: line.route });
      }
      const next = ok[i + 1];
      if (mode === 'one-line' && next && row.summary.last && next.summary.first) {
        lines.push({
          coords: [
            [row.summary.last[1], row.summary.last[0]],
            [next.summary.first[1], next.summary.first[0]],
          ],
          style: 'removed',
        });
      }
    });
    const first = ok.find((r) => r.summary.first)?.summary.first;
    const last = ok.findLast((r) => r.summary.last)?.summary.last;
    if (first) markers.push({ coord: [first[1], first[0]], kind: 'start' });
    if (last) markers.push({ coord: [last[1], last[0]], kind: 'finish' });
    return { lines, circles: [], points: [], markers };
  }

  function update() {
    const ok = okRows();
    emptyEl.textContent = ADD_HINT;
    emptyEl.hidden = rows.length !== 1;
    sortButton.disabled = rows.length < 2;
    joinHint.textContent = JOIN_HINTS[mode];
    if (!nameEdited) nameInput.value = defaultName(ok.map((r) => r.name));
    const summary = mergeSummary(
      rows.map((r) => ({ ...r.summary, ok: r.failure === null })),
      mode,
    );
    const note = duplicatesNote(summary);
    summaryEl.textContent = ok.length === 0 ? '' : [summaryLine(summary, units), note].filter(Boolean).join('. ');
    ctx.setApplyEnabled(ok.length >= 2 && reading === 0, ok.length >= 2 ? undefined : NEED_ONE_MORE);
    ctx.overlay(drawOverlay());
  }

  function refresh(focus?: { id: string; action: 'up' | 'down' | 'remove' | 'add' }) {
    renderRows(focus);
    update();
  }

  const frameAll = () => {
    const box = boundsOfLines(okRows().flatMap((r) => r.summary.lines.map((l) => l.coords)));
    if (box) ctx.fit(box);
  };

  // ---- The list ----------------------------------------------------------------------------------------------------

  function ingest(added: AddedFile[]) {
    const messages: string[] = [];
    let any = false;
    for (const f of added) {
      if (!f.result.ok) {
        rows = [...rows, rowOf(f, EMPTY, f.result.reason)];
        any = true;
        continue;
      }
      const summary = f.result.summary;
      const twin = rows.some((r) =>
        isDuplicate(
          { name: r.fileName, size: r.size, first: r.summary.first },
          { name: f.name, size: f.size, first: summary.first },
        ),
      );
      if (twin) {
        void ctx.request({ type: 'removeSource', id: f.id }).catch(() => undefined);
        messages.push(alreadyAdded(f.name));
        continue;
      }
      rows = insertByStart(rows, rowOf(f, summary, null));
      any = true;
    }
    if (messages.length > 0) statusEl.textContent = messages.join(' ');
    if (any) {
      refresh();
      frameAll();
    }
  }

  function rowOf(f: AddedFile, summary: SourceSummary, failure: ReadFailure | null): Row {
    return {
      id: f.id,
      name: displayName(summary, f.name),
      fileName: f.name,
      size: f.size,
      open: false,
      summary,
      failure,
      start: summary.start,
    };
  }

  function addFiles(files: File[]) {
    queue = queue.then(async () => {
      const limit = checkLimits(
        { count: rows.length, bytes: totalBytes() },
        files.map((f) => f.size),
      );
      statusEl.textContent = limitMessage(limit) ?? '';
      const taking = files.slice(0, limit.accepted);
      reading++;
      update();
      const added: AddedFile[] = [];
      try {
        for (const f of taking) {
          if (statusEl.textContent === '') statusEl.textContent = `Reading ${f.name}…`;
          const one = await addSource((body, transfer) => ctx.request(body, transfer), f, nextSourceId());
          if (disposed) return;
          added.push(one);
          if (statusEl.textContent === `Reading ${f.name}…`) statusEl.textContent = '';
        }
      } finally {
        reading--;
      }
      ingest(added);
    });
  }

  function move(id: string, delta: -1 | 1, action: 'up' | 'down') {
    const at = rows.findIndex((r) => r.id === id);
    const to = at + delta;
    if (at < 0 || to < 0 || to >= rows.length) return;
    const next = rows.slice();
    [next[at], next[to]] = [next[to], next[at]];
    rows = next;
    refresh({ id, action });
    say(movedMessage(rows[to].name, to + 1, rows.length));
  }

  function remove(id: string) {
    const at = rows.findIndex((r) => r.id === id);
    const row = rows[at];
    if (!row || row.open) return;
    rows = rows.filter((r) => r.id !== id);
    void ctx.request({ type: 'removeSource', id }).catch(() => undefined);
    refresh();
    // Focus goes to the next row's Remove, else the previous one's, else Add files (the open row can't be removed).
    const neighbour = rows[at] ?? rows[at - 1];
    const target = neighbour
      ? Array.from(list.children)
          .find((c) => c instanceof HTMLElement && c.dataset.id === neighbour.id)
          ?.querySelector<HTMLButtonElement>('[data-action="remove"]')
      : null;
    (target && !target.disabled ? target : addButton).focus();
    say(removedMessage(row.name));
  }

  list.addEventListener('click', (e) => {
    const button = e.target instanceof Element ? e.target.closest<HTMLButtonElement>('button[data-action]') : null;
    const id = button?.closest<HTMLElement>('[data-id]')?.dataset.id;
    if (!button || !id) return;
    if (button.dataset.action === 'up') move(id, -1, 'up');
    else if (button.dataset.action === 'down') move(id, 1, 'down');
    else if (button.dataset.action === 'remove') remove(id);
  });
  sortButton.addEventListener('click', () => {
    rows = sortByStart(rows);
    refresh();
    say('Sorted by time.');
  });
  addButton.addEventListener('click', () => input.click());
  input.addEventListener('change', () => {
    const chosen = Array.from(input.files ?? []);
    input.value = '';
    if (chosen.length > 0) addFiles(chosen);
  });
  for (const radio of joinInputs) {
    radio.addEventListener('change', () => {
      const picked = JOIN_MODES.find((m) => m === radio.value);
      if (!radio.checked || !picked) return;
      mode = picked;
      update();
    });
  }
  nameInput.addEventListener('input', () => {
    nameEdited = nameInput.value.trim() !== '';
    if (!nameEdited) update();
  });

  // ---- Start: the open file, then any files read before the mode opened --------------------------------------------

  ctx.setApplyEnabled(false);
  reading++;
  void ctx
    .request({ type: 'describeOpen' })
    .then((reply) => {
      if (disposed) return;
      const summary = reply.type === 'source' ? reply.summary : { ...EMPTY, title: file.title };
      rows = [
        {
          id: OPEN_ID,
          name: file.title || file.name,
          fileName: file.name,
          size: file.size,
          open: true,
          summary,
          failure: null,
          start: summary.start,
        },
      ];
      reading--;
      if (ctx.initial) {
        statusEl.textContent = limitMessage(ctx.initial.limit) ?? '';
        ingest(ctx.initial.added);
      }
      refresh();
    })
    .catch(() => {
      reading--;
    });

  return {
    settings() {
      return {
        order: okRows().map((r) => r.id),
        mode,
        name: nameInput.value.trim() || defaultName(okRows().map((r) => r.name)),
      };
    },
    stepLabel: () => mergeLabel(okRows().length),
    setUnits(next) {
      units = next;
      refresh();
    },
    addFiles,
    unmount() {
      disposed = true;
      void ctx.request({ type: 'clearSources' }).catch(() => undefined);
    },
  };
}
