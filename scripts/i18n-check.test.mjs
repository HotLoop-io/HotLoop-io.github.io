// Proves the english_rewrite flag in scripts/i18n-check.mjs on a throwaway copy of the repo with two release entries:
//   node scripts/i18n-check.test.mjs
// A flagged English entry whose code spans, links, versions and structure differ from its translations passes; the same
// entry without the flag fails on each of those checks; a flagged entry still fails the checks the flag does not cover.
import { cpSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const codes = [...readFileSync(join(repo, 'src/i18n/locales.ts'), 'utf8').matchAll(/\{ code: '([^']+)', path: '([^']*)'/g)].map((m) => ({ code: m[1], path: m[2] })).filter((l) => l.code !== 'en');

const fm = (lines) => ['---', ...lines, '---', ''].join('\n');
const old = (extra = []) => fm(['product: flow', 'version: "9.9.9"', 'date: 2026-12-01', 'published: true', 'summary: "Old copy that mentions `old-span` and version 9.9.8 in its summary."', 'highlights:', '  - "One highlight."', '  - "Two highlights."', 'breaking: []', ...extra]) +
  'Old body for HotLoop Flow with `old-span` and 9.9.8.\n\n## What changed\n\n- One\n- Two\n\nSee [notes](https://example.com/old).\n';
const rewrite = (extra) => fm(['product: flow', 'version: "9.9.9"', 'date: 2026-12-01', 'published: true', 'summary: "New sales copy for HotLoop Flow."', 'highlights:', '  - "Only one highlight."', 'breaking: []', ...extra]) +
  'New body with no spans, no links and no versions.\n';
const translation = (lang) => fm([`lang: ${lang}`, 'product: flow', 'version: "9.9.9"', 'summary: "Old copy that mentions `old-span` and version 9.9.8 in its summary, translated."', 'highlights:', '  - "One highlight, translated."', '  - "Two highlights, translated."', 'breaking: []']) +
  'Old body for HotLoop Flow with `old-span` and 9.9.8, translated.\n\n## What changed\n\n- One\n- Two\n\nSee [notes](https://example.com/old).\n';

function run(english) {
  const root = mkdtempSync(join(tmpdir(), 'i18n-check-'));
  try {
    for (const p of ['src/i18n', 'src/data', 'src/lib/products.ts', 'astro.config.mjs', 'scripts/i18n-check.mjs']) cpSync(join(repo, p), join(root, p), { recursive: true });
    mkdirSync(join(root, 'src/content/releases/flow'), { recursive: true });
    writeFileSync(join(root, 'src/content/releases/flow/9.9.9.md'), english);
    for (const { code, path } of codes) {
      mkdirSync(join(root, 'src/content/releases-i18n', path, 'flow'), { recursive: true });
      writeFileSync(join(root, 'src/content/releases-i18n', path, 'flow/9.9.9.md'), translation(path));
    }
    const r = spawnSync('node', [join(root, 'scripts/i18n-check.mjs')], { encoding: 'utf8', env: { ...process.env, I18N_CHECK_ROOT: root } });
    return { status: r.status, out: (r.stdout || '') + (r.stderr || '') };
  } finally { rmSync(root, { recursive: true, force: true }); }
}
const releaseErrors = (out) => out.split('\n').filter((l) => /release flow\/9\.9\.9/.test(l));
const fail = (m) => { console.error('FAIL ' + m); process.exitCode = 1; };

const plain = run(rewrite([]));
const kinds = ['structure differs', 'code` spans differ', 'link or URL differs', 'version number differs'];
for (const k of kinds) if (!releaseErrors(plain.out).some((l) => l.includes(k))) fail(`unflagged rewrite should fail on "${k}"`);

const flagged = run(rewrite(['english_rewrite: true']));
if (releaseErrors(flagged.out).length) fail('flagged rewrite should pass, got: ' + releaseErrors(flagged.out).slice(0, 3).join(' | '));

// the flag does not cover the other checks: a flagged entry whose summary is a dash-bearing copy of nothing still needs its translations.
const oldFlagged = run(old(['english_rewrite: true']));
if (releaseErrors(oldFlagged.out).length) fail('flagged entry that still matches its translations should pass');
const missing = run(rewrite(['english_rewrite: true']).replace('version: "9.9.9"', 'version: "9.9.8"'));
if (!missing.out.includes('has no translation')) fail('flagged entry with no translation should still fail on the missing translation');

if (!process.exitCode) console.log('i18n-check.test: ok (flagged rewrite passes, unflagged fails on structure, code spans, links and versions, missing translations still fail)');
