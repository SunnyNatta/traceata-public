// Wires a FileDropZone: the input, dropping anywhere on the surface, and the drag state. The caller
// decides what a chosen file does.
import { need } from './dom';

export type DropZone = {
  /** The card's parts, for the caller to show reading, progress and errors. */
  parts: {
    drop: HTMLElement;
    pick: HTMLButtonElement;
    input: HTMLInputElement;
    reading: HTMLElement;
    readingText: HTMLElement;
    progress: HTMLElement;
    error: HTMLElement;
    errorText: HTMLElement;
  };
  /** Opens the file picker. */
  choose(): void;
  /** Lets the same file be chosen twice in a row. */
  reset(): void;
};

export type DropOptions = {
  multiple?: boolean;
  onFiles(files: File[]): void;
  /** Called while a file is dragged over the surface (`true`) and when it leaves or drops (`false`). */
  onDrag?(over: boolean): void;
};

/** `surface` is where a drop counts; `root` holds the card (they are the same element for a plain card). */
export function attachDropZone(root: ParentNode, surface: HTMLElement, options: DropOptions): DropZone {
  const drop = need<HTMLElement>(root, '[data-drop]');
  const pick = need<HTMLButtonElement>(drop, '[data-drop-pick]');
  const input = need<HTMLInputElement>(drop, '[data-drop-input]');
  const parts = {
    drop,
    pick,
    input,
    reading: need<HTMLElement>(drop, '[data-drop-reading]'),
    readingText: need<HTMLElement>(drop, '[data-drop-reading-text]'),
    progress: need<HTMLElement>(drop, '[data-drop-progress]'),
    error: need<HTMLElement>(drop, '[data-drop-error]'),
    errorText: need<HTMLElement>(drop, '[data-drop-error-text]'),
  };

  // iOS greys out files the picker is filtered for by extension, so let it show every file there; the reader checks
  // the contents anyway.
  const isIos =
    /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIos) input.removeAttribute('accept');
  input.multiple = options.multiple === true;

  const files = (list: FileList | null | undefined) => {
    const all = Array.from(list ?? []);
    return options.multiple ? all : all.slice(0, 1);
  };

  // The button opens the picker from the component's own script, which doesn't wait for the page's words. So a file may
  // already be chosen by now: take it once the caller has finished setting up.
  const take = () => {
    const chosen = files(input.files);
    if (chosen.length > 0) options.onFiles(chosen);
  };
  input.addEventListener('change', take);
  if (input.files?.length) queueMicrotask(take);

  let depth = 0;
  const hasFiles = (e: DragEvent) => !!e.dataTransfer?.types.includes('Files');
  const end = () => {
    depth = 0;
    drop.classList.remove('is-over');
    options.onDrag?.(false);
  };
  surface.addEventListener('dragenter', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    depth++;
    drop.classList.add('is-over');
    options.onDrag?.(true);
  });
  surface.addEventListener('dragover', (e) => {
    if (hasFiles(e)) e.preventDefault();
  });
  surface.addEventListener('dragleave', () => {
    if (--depth <= 0) end();
  });
  surface.addEventListener('drop', (e) => {
    e.preventDefault();
    end();
    const chosen = files(e.dataTransfer?.files);
    if (chosen.length > 0) options.onFiles(chosen);
  });

  return {
    parts,
    choose: () => input.click(),
    reset: () => {
      input.value = '';
    },
  };
}
