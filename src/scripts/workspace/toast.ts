// The stage's toast: an error that goes away by itself, or a status line with an optional Undo.
import { need } from '../tools/dom';

const ERROR_MS = 6000;

export type Toast = {
  show(text: string, kind: 'error' | 'status', options?: { undo?: () => void; forMs?: number }): void;
  hide(): void;
};

export function createToast(stage: HTMLElement): Toast {
  const toast = need<HTMLElement>(stage, '[data-gpxv-toast]');
  const text = need<HTMLElement>(toast, '[data-gpxv-toast-text]');
  const undo = need<HTMLButtonElement>(toast, '[data-gpxv-toast-undo]');
  let timer = 0;
  let onUndo: (() => void) | null = null;

  const hide = () => {
    window.clearTimeout(timer);
    toast.hidden = true;
    undo.hidden = true;
    onUndo = null;
  };
  need<HTMLButtonElement>(toast, '[data-gpxv-toast-close]').addEventListener('click', hide);
  undo.addEventListener('click', () => {
    const run = onUndo;
    hide();
    run?.();
  });

  return {
    show(message, kind, options = {}) {
      window.clearTimeout(timer);
      text.textContent = message;
      toast.dataset.kind = kind;
      toast.setAttribute('role', kind === 'error' ? 'alert' : 'status');
      onUndo = options.undo ?? null;
      undo.hidden = !options.undo;
      toast.hidden = false;
      const ms = options.forMs ?? (kind === 'error' ? ERROR_MS : 0);
      if (ms > 0) timer = window.setTimeout(hide, ms);
    },
    hide,
  };
}
