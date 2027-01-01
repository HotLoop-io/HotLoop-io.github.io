// The sales-voice gate on the built site. Every English page's copy goes through Beacon's Vale rules
// (sales-voice-gate/vale-gate, from Eric's gate) and the build fails when a page breaks one:
//
//   node scripts/voice-gate.mjs [dist] [--write-baseline]
//
// Two kinds of rule. The wording rules (hedges, dead CTAs, disclaimers, "aligned" on a standard, banned words,
// Raspberry Pi in HotLoop copy, speed claims buyers argue with) fail on any hit. The reading rules (grade 8,
// sentences of 20 words) are a ratchet: sales-voice-gate/baseline.json holds each page's count, a page may go
// down and never up, and a new page starts at its own count of zero or fails. Page length is printed only.
// Vale is the pinned release below, fetched once into node_modules/.cache and checked against its published sha256.
// Translated pages and the legal text are not scanned: the rules are English rules.
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync, rmSync, existsSync, chmodSync } from 'node:fs';
import { join, relative, sep, resolve, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const writeBase = args.includes('--write-baseline');
const dist = resolve(ROOT, args.find((a) => !a.startsWith('--')) || 'dist');
const VALE = { version: '3.27.0', sha256: 'c80d62f6bce87b81843ac5b512a26e63213927b957adba0a64fc594570da2000' };
// GuideChain (Language Guide 2 and 10.3, runs of short flat sentences) is a ratchet too; every other SalesVoice.Guide* rule (Hold notes, negative framing, jargon, post-quantum positioning) fails on any hit.
// Reading rules and the rules added from the guide's sections 4, 5, 11 and 13 to 15 are ratchets: a page may go down and never up, and a new page starts at zero.
const RATCHETED = ['Grade', 'SentenceLength', 'GuideChain', 'GuideBanned', 'GuidePrice', 'GuideInternalTerms', 'GuidePlumbing', 'GuideTransitions', 'GuideNames', 'GuideDash', 'GuideReleaseCount', 'GuideTrane', 'GuideHotLoopOwnership'];
const ZERO = Object.fromEntries(RATCHETED.map((k) => [k, 0]));
const READING = new Set(RATCHETED.map((k) => 'SalesVoice.' + k));
const INFO = new Set(['SalesVoice.HeroLength', 'SalesVoice.PageLength', 'SalesVoice.GuideHeading', 'SalesVoice.GuideSupportHours', 'SalesVoice.GuideOpenSource', 'SalesVoice.GuideFailoverTime']); // warnings a human reviews
// GuideBrand (EmberNET against EmberNet) waits for Patrick's call between the guide's casing and his 2026-10-21 spelling rule; its hits are dropped.
const OFF = new Set(['SalesVoice.GuideBrand']);
const SKIP = new Set(['license', 'terms', '404', 'privacy', 'es', 'fr', 'it', 'de', 'nb', 'bg', 'el', 'ko', 'ja', 'vi', 'hi', 'zh-hans', 'ar']);

async function vale() {
  if (process.env.VALE) return process.env.VALE;
  const onPath = spawnSync('vale', ['--version'], { encoding: 'utf8' });
  if (onPath.status === 0 && onPath.stdout.includes(VALE.version)) return 'vale';
  const dir = join(ROOT, 'node_modules/.cache/vale', VALE.version);
  const bin = join(dir, 'vale');
  if (existsSync(bin)) return bin;
  mkdirSync(dir, { recursive: true });
  const url = `https://github.com/vale-cli/vale/releases/download/v${VALE.version}/vale_${VALE.version}_Linux_64-bit.tar.gz`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`voice-gate: could not fetch Vale ${VALE.version}: HTTP ${r.status}`);
  const buf = Buffer.from(await r.arrayBuffer());
  const sum = createHash('sha256').update(buf).digest('hex');
  if (sum !== VALE.sha256) throw new Error(`voice-gate: Vale tarball sha256 ${sum} is not the pinned ${VALE.sha256}`);
  writeFileSync(join(dir, 'vale.tgz'), buf);
  const t = spawnSync('tar', ['xzf', join(dir, 'vale.tgz'), '-C', dir, 'vale'], { encoding: 'utf8' });
  if (t.status !== 0) throw new Error('voice-gate: could not unpack Vale: ' + t.stderr);
  chmodSync(bin, 0o755);
  return bin;
}

const walk = (d, o = []) => { for (const e of readdirSync(d)) { const p = join(d, e); statSync(p).isDirectory() ? walk(p, o) : o.push(p); } return o; };

// One markdown file per page, named for its site so the site rules apply (hotloop.io__<slug>.page.md).
const work = join(ROOT, 'node_modules/.cache/voice-gate-copy');
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });
const pages = new Map();
for (const f of walk(dist).filter((f) => f.endsWith('index.html'))) {
  const rel = relative(dist, dirname(f));
  const route = rel === '' ? 'home' : rel;
  if (SKIP.has(route.split(sep)[0])) continue;
  const root = parse(readFileSync(f, 'utf8'));
  const main = root.querySelector('main') || root;
  main.querySelectorAll('script,style,svg,nav,footer,header').forEach((e) => e.remove());
  const lines = [];
  const buttons = [];
  for (const el of main.querySelectorAll('h1,h2,h3,p,li,button,a')) {
    if (el.tagName !== 'A' && el.querySelector('a') && el.tagName === 'LI') continue;
    const text = el.text.replace(/\s+/g, ' ').trim();
    if (!text) continue;
    // A button label is a label, not a sentence: it goes to its own file so the wording rules still read it
    // while the reading rules (grade, sentence length, chains) measure prose only. Counting every label as a
    // one-word sentence made a page's grade fall when a button was added and rise when one was removed.
    if (el.tagName === 'BUTTON' || (el.tagName === 'A' && /\bbtn\b/.test(el.getAttribute('class') || ''))) { buttons.push(text + '\n'); continue; }
    lines.push((el.tagName === 'H1' ? '# ' : /^H[23]$/.test(el.tagName) ? '## ' : '') + text + '\n');
  }
  const base = `hotloop.io__${route.split(sep).join('-')}`;
  const name = `${base}.page.md`;
  writeFileSync(join(work, name), lines.join('\n'));
  pages.set(name, route);
  if (buttons.length) { writeFileSync(join(work, `${base}.btn.md`), buttons.join('\n')); pages.set(`${base}.btn.md`, route); }
}

const bin = await vale();
const cfg = join(ROOT, 'sales-voice-gate/vale-gate/.vale.ini');
const run = spawnSync(bin, ['--config', cfg, '--output=JSON', work], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
if (!run.stdout || (run.status !== 0 && run.status !== 1)) {
  console.error('voice-gate: Vale did not run: ' + (run.stderr || run.error || run.status));
  process.exit(2);
}
const result = JSON.parse(run.stdout);

const wording = [];
const counts = {};
const info = {};
for (const [file, alerts] of Object.entries(result)) {
  const name = file.split(sep).pop();
  const route = pages.get(name);
  for (const a of alerts) {
    if (OFF.has(a.Check)) continue;
    if (READING.has(a.Check)) {
      (counts[route] ??= { ...ZERO })[a.Check.split('.')[1]]++;
    } else if (INFO.has(a.Check)) {
      info[a.Check] = (info[a.Check] || 0) + 1;
    } else {
      wording.push(`${route}: ${a.Check.split('.')[1]} "${a.Match}" line ${a.Line}: ${a.Message}`);
    }
  }
}

const baseFile = join(ROOT, 'sales-voice-gate/baseline.json');
if (writeBase) {
  const sorted = Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(baseFile, JSON.stringify(sorted, null, 2) + '\n');
  console.log(`voice-gate: baseline written for ${Object.keys(sorted).length} pages`);
}
const base = existsSync(baseFile) ? JSON.parse(readFileSync(baseFile, 'utf8')) : {};
const worse = [];
for (const route of new Set(pages.values())) {
  const now = counts[route] || { ...ZERO };
  const was = { ...ZERO, ...(base[route] || {}) };
  for (const k of RATCHETED) if (now[k] > was[k]) worse.push(`${route}: ${k} ${was[k]} -> ${now[k]}`);
}
const problems = [...wording.map((w) => 'WORDING ' + w), ...(writeBase ? [] : worse.map((w) => 'READING ' + w))];
if (problems.length) {
  console.error(`voice-gate: ${problems.length} problem(s) in the copy:`);
  for (const p of problems) console.error('  FAIL  ' + p);
  process.exit(1);
}
const lower = [...pages.values()].filter((r) => { const n = { ...ZERO, ...(counts[r] || {}) }; const w = { ...ZERO, ...(base[r] || {}) }; return RATCHETED.some((k) => n[k] < w[k]); });
console.log(`voice-gate: ${pages.size} English pages clean (wording rules at zero, reading counts at or under the baseline; ${lower.length} page(s) improved; page-length notes ${info['SalesVoice.PageLength'] || 0}, hero-length notes ${info['SalesVoice.HeroLength'] || 0})`);
