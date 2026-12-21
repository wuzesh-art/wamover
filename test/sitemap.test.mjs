import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parseFrontMatter } from '../src/markdown.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://wamover.gurubox.ai';
const paths = [
  '/', '/about', '/android-to-iphone', '/blog', '/contact', '/download', '/faq',
  '/guide', '/iphone-to-android', '/privacy', '/terms',
  '/whatsapp-transfer-supported-data', '/whatsapp-transfer-troubleshooter',
  '/blog/move-to-ios-whatsapp-not-showing',
  '/blog/transfer-data-android-to-iphone-after-setup',
  '/blog/transfer-whatsapp-android-to-iphone-after-setup',
  '/blog/transfer-whatsapp-iphone-to-android-after-setup',
  '/blog/whatsapp-google-drive-icloud-backup-switch',
];

// build.mjs replaces its own dist/. Only run it inside a fresh, private copy.
const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'wamover-sitemap-'));
test.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
for (const name of ['build.mjs', 'package.json', 'site.config.mjs', 'src', 'content', 'public']) {
  fs.cpSync(path.join(root, name), path.join(cwd, name), { recursive: true });
}
function build(prelude = '') {
  execFileSync(process.execPath, ['--input-type=module', '-e', prelude + "\nawait import('./build.mjs');"], { cwd });
  return fs.readFileSync(path.join(cwd, 'dist/sitemap.xml'), 'utf8');
}
const xml = build();
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => {
  const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
  const date = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
  return [loc, date];
});
const dates = new Map(entries);
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' });
function checkDate(date, label) {
  assert.match(date, /^\d{4}-\d{2}-\d{2}$/, label);
  assert.equal(new Date(date).toISOString().slice(0, 10), date, label);
  assert.ok(date <= today, label + ' is in the future');
}

test('sitemap keeps the public URLs exactly once and excludes the thank-you page', () => {
  assert.equal(xml.match(/<loc>/g)?.length, dates.size);
  assert.equal(entries.length, dates.size);
  assert.ok(!dates.has(origin + '/thank-you'));
  assert.deepEqual(new Set(dates.keys()), new Set(paths.map(p => origin + p)));
});

test('lastmod dates are real, not in the future and reflect explicit page updates', async () => {
  assert.equal(xml.match(/<lastmod>/g)?.length, entries.length);
  for (const [url, date] of entries) checkDate(date, url);
  for (const file of fs.readdirSync(path.join(root, 'src/pages')).filter(f => f.endsWith('.mjs'))) {
    const pages = (await import('../src/pages/' + file)).default;
    for (const page of [].concat(pages).filter(p => !p.noindex)) {
      checkDate(page.updated, page.path);
      assert.equal(dates.get(origin + page.path), page.updated, page.path);
    }
  }
  // Earliest supported dates from the reviewed changes, not fixed future values.
  for (const [minimum, routes] of [
    ['2026-12-02', ['/about', '/contact', '/download']],
    ['2026-12-05', ['/guide']],
    ['2026-12-21', ['/android-to-iphone', '/iphone-to-android', '/faq', '/whatsapp-transfer-troubleshooter']],
  ]) {
    for (const route of routes) assert.ok(dates.get(origin + route) >= minimum, route);
  }
});

test('articles use their metadata and the index follows the latest publication', () => {
  const dir = path.join(root, 'content/blog');
  const published = [];
  for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.md'))) {
    const { data } = parseFrontMatter(fs.readFileSync(path.join(dir, file), 'utf8'));
    if (data.draft) continue;
    const url = origin + '/blog/' + (data.slug || path.basename(file, '.md'));
    checkDate(data.date, url);
    const modified = data.updated ?? data.date;
    checkDate(modified, url);
    assert.ok(modified >= data.date, url);
    assert.equal(dates.get(url), modified, url);
    published.push(data.date);
  }
  assert.equal(dates.get(origin + '/blog'), published.sort().at(-1));
});

test('rebuilding on another day with a different app release preserves sitemap dates', () => {
  const later = build(`
    const tomorrow = Date.now() + 86400000;
    globalThis.Date = class extends Date {
      constructor(...args) { super(...(args.length ? args : [tomorrow])); }
      static now() { return tomorrow; }
    };
    const { default: site } = await import('./site.config.mjs');
    site.app.released = '2000-01-01';
  `);
  assert.equal(later, xml);
});

test('a missing page date is omitted instead of borrowing the app release', () => {
  const missing = build(`
    const { default: page } = await import('./src/pages/faq.mjs');
    delete page.updated;
  `);
  const faq = missing.split('<url>').find(block => block.startsWith('<loc>' + origin + '/faq</loc>'));
  assert.ok(faq);
  assert.doesNotMatch(faq, /<lastmod>/);
});
