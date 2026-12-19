// The Export mode: the format to save the open file as, what does not carry over, and the download. Loaded the first
// time the Export tab opens. The writers run in the worker; this wires the controls to it. Nothing here changes the
// open file or its history.
import type { ExportPlan } from '../../formats/convert';
import { FORMAT_EXTENSIONS, FORMAT_MIME, FORMAT_NAMES, FORMATS, type FormatId } from '../../formats/types';
import { need } from '../../tools/dom';
import { downloadBlob } from '../../tools/download';
import { outputFileName } from '../../tools/fileName';
import type { ToolContext, ToolHandle } from '../contract';

const FAILED = "That couldn't be saved. Try another format.";
const PLAN_FAILED = "What carries over couldn't be checked, but you can still download.";

const template = () => need<HTMLTemplateElement>(document, 'template[data-gpxw-template="export"]');
const formatOf = (value: string): FormatId | null => FORMATS.find((f) => f === value) ?? null;

export function mount(ctx: ToolContext): ToolHandle {
  const { file, root } = ctx;
  let disposed = false;
  let plan: ExportPlan | null = null;
  // A GPX is most often exported to look at elsewhere (KML); anything else most often goes to GPX.
  let format: FormatId = file.format === 'gpx' ? 'kml' : 'gpx';

  root.replaceChildren(template().content.cloneNode(true));
  const radios = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="gpxv-export-format"]'));
  const needsTimes = need<HTMLElement>(root, '[data-export-needs-times]');
  const notesList = need<HTMLUListElement>(root, '[data-export-notes]');
  const statusEl = need<HTMLElement>(root, '[data-export-status]');

  const available = (f: FormatId) => plan?.[f].available ?? true;

  function render() {
    for (const radio of radios) {
      const f = formatOf(radio.value);
      radio.checked = f === format;
      if (f === 'tcx') radio.disabled = !available('tcx');
    }
    needsTimes.hidden = available('tcx');
    notesList.replaceChildren(
      ...(plan?.[format].notes ?? []).map((note) => {
        const item = document.createElement('li');
        item.textContent = note;
        return item;
      }),
    );
    ctx.setPrimaryAction({ label: `Download ${FORMAT_NAMES[format]}`, run: download, enabled: available(format) });
  }

  async function download() {
    statusEl.textContent = '';
    let reply;
    try {
      reply = await ctx.request({ type: 'export', format });
    } catch {
      reply = null;
    }
    if (disposed) return;
    if (reply?.type !== 'exported') {
      statusEl.textContent = FAILED;
      return;
    }
    console.log(
      'DBG',
      JSON.stringify(Object.keys(reply.data)),
      'bytes' in reply.data ? reply.data.bytes.byteLength : -1,
    );
    const type = FORMAT_MIME[format];
    const blob = 'text' in reply.data ? new Blob([reply.data.text], { type }) : new Blob([reply.data.bytes], { type });
    const name = outputFileName(file.title, '', FORMAT_EXTENSIONS[format]);
    downloadBlob(blob, name);
    ctx.saved(reply.status);
    statusEl.textContent = `Saved ${name}.`;
  }

  root.addEventListener('change', (event) => {
    const target = event.target;
    const picked = target instanceof HTMLInputElement && target.checked ? formatOf(target.value) : null;
    if (!picked) return;
    format = picked;
    statusEl.textContent = '';
    render();
  });

  ctx.setApplyEnabled(false);
  render();
  void (async () => {
    let reply;
    try {
      reply = await ctx.request({ type: 'exportPlan' });
    } catch {
      reply = null;
    }
    if (disposed) return;
    if (reply?.type !== 'plan') {
      statusEl.textContent = PLAN_FAILED;
      return;
    }
    plan = reply.plan;
    if (!available(format)) format = 'gpx';
    render();
  })();

  return {
    settings: () => null,
    stepLabel: () => 'Exported',
    setUnits() {},
    unmount() {
      disposed = true;
    },
  };
}
