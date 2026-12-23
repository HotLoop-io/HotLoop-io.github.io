// Fails when hotloop.io says an older release than the one that is live.
//
//   node scripts/release-fresh.mjs
//
// The site's own audit (seo-audit.mjs) pins the version constants in src/lib/products.ts to the
// newest published release note in this repo, so the site can never disagree with itself. It
// cannot see a release nobody wrote a note for. That is how the site sat on 4.19.10 while 4.21.1
// was the live release: the product repo's release checklist had no step for this repo, so
// nothing ever noticed. This asks the public chart indexes what is live, and compares.
//
// The indexes are served from hotloop.io itself, so no token and no private repo is read. A
// release is live when its chart is in the index, which is the last thing a release publishes.
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.SITE_URL || 'https://hotloop.io';

// product folder in src/content/releases, chart index path, and the release line's name
const LINES = [
  { dir: 'core', index: '/hotloop/index.yaml', name: 'HotLoop core' },
  { dir: 'flow', index: '/hotloop-flow/index.yaml', name: 'Flow' },
  { dir: 'cascade', index: '/hotloop-cascade/index.yaml', name: 'Cascade' },
  { dir: 'codesys', index: '/hotloop-codesys/index.yaml', name: 'HotLoop for CODESYS' },
];

const cmp = (a, b) => a.localeCompare(b, undefined, { numeric: true });
const failures = [];

for (const { dir, index, name } of LINES) {
  const res = await fetch(BASE + index, { headers: { 'cache-control': 'no-cache' } });
  if (!res.ok) { failures.push(`${name}: ${BASE}${index} answered ${res.status}, so what is live could not be read`); continue; }
  const versions = [...(await res.text()).matchAll(/^\s+version:\s*"?(\d+\.\d+\.\d+)"?\s*$/gm)].map((m) => m[1]);
  if (versions.length === 0) { failures.push(`${name}: no version found in ${BASE}${index}`); continue; }
  const live = versions.sort(cmp).at(-1);
  const notes = readdirSync(resolve(root, 'src/content/releases', dir))
    .filter((f) => /^\d+\.\d+\.\d+\.md$/.test(f))
    .map((f) => f.replace(/\.md$/, ''))
    .sort(cmp);
  const mine = notes.at(-1);
  if (cmp(live, mine) > 0) failures.push(`${name}: ${live} is live and the newest note on this site is ${mine}. Add src/content/releases/${dir}/${live}.md and bump the version constant in src/lib/products.ts.`);
  else console.log(`${name}: ${mine} on the site, ${live} live`);
  // The install snippets pin CHART_VERSION, the newest core chart the index serves. A release that builds amd64 only stays out
  // of the index until its multi-arch build, so CHART_VERSION can trail CURRENT, and it must never trail the index itself.
  if (dir === 'core') {
    const pinned = /export const CHART_VERSION = '([\d.]+)'/.exec(readFileSync(resolve(root, 'src/lib/products.ts'), 'utf8'))?.[1];
    if (!pinned) failures.push('HotLoop core: CHART_VERSION is missing from src/lib/products.ts');
    else if (cmp(live, pinned) > 0) failures.push(`HotLoop core: the chart index serves ${live} and the install snippets pin ${pinned}. Bump CHART_VERSION in src/lib/products.ts.`);
    else if (cmp(pinned, live) > 0) failures.push(`HotLoop core: the install snippets pin ${pinned} and the chart index only serves ${live}, so helm install would not find it. Lower CHART_VERSION in src/lib/products.ts.`);
  }
}

// HotLoop Transmitter has no chart and no index. Its files are served from
// hotloop.io/hotloop-transmitter/<version>/, so a release is live when the next version's
// checksum file answers. Ask for the next patch, minor and major after the newest note.
{
  const notes = readdirSync(resolve(root, 'src/content/releases/transmitter'))
    .filter((f) => /^\d+\.\d+\.\d+\.md$/.test(f)).map((f) => f.replace(/\.md$/, '')).sort(cmp);
  const mine = notes.at(-1);
  const [a, b, c] = mine.split('.').map(Number);
  const live = [];
  for (const v of [`${a}.${b}.${c + 1}`, `${a}.${b + 1}.0`, `${a + 1}.0.0`]) {
    const r = await fetch(`${BASE}/hotloop-transmitter/${v}/SHA256SUMS`, { method: 'HEAD' });
    if (r.ok) live.push(v);
  }
  if (live.length) failures.push(`Transmitter: ${live.at(-1)} is live and the newest note on this site is ${mine}. Add src/content/releases/transmitter/${live.at(-1)}.md and bump TRANSMITTER.version in src/lib/products.ts.`);
  else console.log(`Transmitter: ${mine} on the site, nothing newer live`);
}

if (failures.length) {
  console.error('hotloop.io is behind:\n' + failures.map((f) => '  ' + f).join('\n'));
  process.exit(1);
}
