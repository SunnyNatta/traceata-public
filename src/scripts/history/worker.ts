// Holds an opened history off the main thread: decodes and parses the file, then answers the page's questions from a
// HistorySession. The border data loads the first time a file is opened. Nothing leaves the worker but answers.
import { toCountries, type Country } from '../../data/countries';
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/history';
import { distanceMeasure } from '../gpx/format';
import { parseHistory } from './parse';
import type { Reply, Request } from './protocol';
import { HistorySession } from './session';
import { dateRange } from './summaries';
import { deviceZone, dayStart } from './zone';

const scope = self as unknown as {
  onmessage: unknown;
  postMessage: (message: Reply, transfer?: Transferable[]) => void;
};

let session: HistorySession | null = null;
let countries: Promise<Country[]> | null = null;
const loadCountries = () =>
  (countries ??= import('../../data/countries/countries.json').then((m) => toCountries(m.default)));

const send = (reply: Reply, transfer: Transferable[] = []) => scope.postMessage(reply, transfer);

async function open(id: number, bytes: ArrayBuffer) {
  session = null;
  try {
    const borders = await loadCountries();
    const text = new TextDecoder().decode(bytes);
    const result = parseHistory(text, Date.now(), (records) => send({ id, type: 'progress', records }));
    if (!result.ok) {
      send({ id, type: 'failed', reason: result.reason });
      return;
    }
    const next = new HistorySession(result.data, { countries: borders, zone: deviceZone, random: Math.random });
    const span = dateRange(result.data);
    if (!span) {
      send({ id, type: 'failed', reason: 'unknown-shape' });
      return;
    }
    session = next;
    const years = next.years();
    send({
      id,
      type: 'opened',
      opened: {
        span,
        years,
        months: Object.fromEntries(years.map((y) => [y.year, next.months(y.year)])),
        skipped: result.data.skipped,
      },
    });
  } catch (error) {
    // The engine gives up with a RangeError when a file is too much for the memory it may use.
    send({ id, type: 'failed', reason: error instanceof RangeError ? 'out-of-memory' : 'not-json' });
  }
}

scope.onmessage = async (event: MessageEvent<Request>) => {
  const request = event.data;
  const { id } = request;
  if (request.type === 'open') {
    await open(id, request.bytes);
    return;
  }
  if (!session) return;
  switch (request.type) {
    case 'overview':
      send({ id, type: 'overview', overview: session.overview(request.selection) });
      break;
    case 'points': {
      const points = session.mapPointsFor(request.selection);
      send({ id, type: 'points', points }, [points.lon.buffer, points.lat.buffer]);
      break;
    }
    case 'day': {
      const { units } = request;
      const format = (m: number) => {
        const d = distanceMeasure(m, units, intlTag());
        return fill(ui.dayDistance, { value: d.value, unit: d.unit });
      };
      send({ id, type: 'day', day: session.day(request.key, format) });
      break;
    }
    case 'trips':
      send({ id, type: 'trips', trips: session.trips(request.selection) });
      break;
    case 'focus':
      send({
        id,
        type: 'focus',
        focus: session.focus({
          from: dayStart(request.startDay, deviceZone),
          to: dayStart(request.endDay + 1, deviceZone),
        }),
      });
      break;
    case 'gpx':
      send({ id, type: 'gpx', result: session.gpx(request.request, request.hideHome) });
      break;
    default: {
      const never: never = request;
      return never;
    }
  }
};
