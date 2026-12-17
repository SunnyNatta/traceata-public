// Tier 1 coverage gate: line coverage over the files in tier1-files.txt must be at least
// MIN_PERCENT and not below the recorded baseline. Reads coverage/coverage-summary.json
// (run `npm run test:coverage` first). `--update-baseline` records the current value.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const MIN_PERCENT = 90;
const here = new URL('.', import.meta.url).pathname;
const root = resolve(here, '../..');
const baselinePath = resolve(here, 'baseline.json');

const tier1 = readFileSync(resolve(here, 'tier1-files.txt'), 'utf8')
  .split('\n')
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'));

let summary;
try {
  summary = JSON.parse(readFileSync(resolve(root, 'coverage/coverage-summary.json'), 'utf8'));
} catch {
  console.error('No coverage/coverage-summary.json. Run `npm run test:coverage` first.');
  process.exit(1);
}

let covered = 0;
let total = 0;
const missing = [];
for (const file of tier1) {
  const entry = summary[resolve(root, file)];
  if (!entry) {
    missing.push(file);
    continue;
  }
  covered += entry.lines.covered;
  total += entry.lines.total;
  console.log(`${entry.lines.pct.toFixed(1).padStart(6)}%  ${file}`);
}

if (missing.length) {
  console.error(`Tier 1 files with no coverage data (untested or misspelled):\n  ${missing.join('\n  ')}`);
  process.exit(1);
}

const pct = total === 0 ? 100 : (covered / total) * 100;
const baseline = JSON.parse(readFileSync(baselinePath, 'utf8')).linePercent;
console.log(`Tier 1 lines: ${pct.toFixed(2)}% (min ${MIN_PERCENT}%, baseline ${baseline}%)`);

if (process.argv.includes('--update-baseline')) {
  writeFileSync(baselinePath, JSON.stringify({ linePercent: Number(pct.toFixed(2)) }, null, 2) + '\n');
  console.log('Baseline updated.');
  process.exit(0);
}
if (pct < MIN_PERCENT) {
  console.error(`FAIL: Tier 1 line coverage ${pct.toFixed(2)}% is below ${MIN_PERCENT}%.`);
  process.exit(1);
}
if (pct + 0.01 < baseline) {
  console.error(`FAIL: Tier 1 line coverage dropped from ${baseline}% to ${pct.toFixed(2)}%. Add tests, or state the reason and run with --update-baseline.`);
  process.exit(1);
}
console.log('OK');
