// Writes a big synthetic export for size checks (not committed): node tests/fixtures/history/make-big.mjs <records|semantic> <MB> <out>
// `records` makes a Records.json of about <MB> megabytes (roughly 150 bytes a record), `semantic` a semanticSegments file.
import { createWriteStream } from 'node:fs';
const [kind, mb, out] = process.argv.slice(2);
const target = Number(mb) * 1024 * 1024;
const stream = createWriteStream(out);
const start = Date.UTC(2015, 0, 1);
let written = 0;
let i = 0;
const write = (text) => {
  written += text.length;
  return stream.write(text);
};
async function main() {
  write(kind === 'records' ? '{"locations":[' : '{"semanticSegments":[');
  while (written < target) {
    const t = start + i * 20_000;
    const lat = 48 + Math.sin(i / 5000) * 2 + (i % 7) * 1e-4;
    const lon = 11 + Math.cos(i / 5000) * 3;
    const item =
      kind === 'records'
        ? `{"latitudeE7":${Math.round(lat * 1e7)},"longitudeE7":${Math.round(lon * 1e7)},"accuracy":20,"source":"WIFI","deviceTag":-1234567890,"timestamp":"${new Date(t).toISOString()}"}`
        : `{"startTime":"${new Date(t).toISOString().replace('Z', '+00:00')}","endTime":"${new Date(t + 600_000).toISOString().replace('Z', '+00:00')}","timelinePath":[{"point":"${lat.toFixed(6)}°, ${lon.toFixed(6)}°","time":"${new Date(t).toISOString().replace('Z', '+00:00')}"},{"point":"${(lat + 0.001).toFixed(6)}°, ${(lon + 0.001).toFixed(6)}°","time":"${new Date(t + 300_000).toISOString().replace('Z', '+00:00')}"}]}`;
    if (!write((i ? ',' : '') + item)) await new Promise((r) => stream.once('drain', r));
    i++;
  }
  write(']}');
  stream.end();
}
await main();
