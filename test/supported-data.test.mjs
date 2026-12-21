import test from 'node:test';
import assert from 'node:assert/strict';
import { directions, statuses, totals, testedVersion, supportPath } from '../src/supported-data.mjs';
import { directionForHash, matches, selection } from '../public/assets/js/supported-data.js';
import { layout, esc } from '../src/layout.mjs';
import page from '../src/pages/supported-data.mjs';
import guides from '../src/pages/directions.mjs';
import faq from '../src/pages/faq.mjs';

const [iphone, android] = directions.map(d => d.rows);
const find = (rows, id) => rows.find(item => item.id === id);
const choose = (rows, ...ids) => selection(rows.map(row => ({
  ...row, status: row.code[0], checked: ids.includes(row.id),
})));

test('each direction has unique IDs, valid product codes and explanations for partial support', () => {
  for (const { rows } of directions) {
    assert.equal(new Set(rows.map(r => r.id)).size, rows.length);
    for (const { id, category, name, code, notes } of rows) {
      assert.match(id, /^[a-z0-9-]+$/);
      assert.ok(category && name);
      assert.match(code, /^[YPN]{3}$/);
      assert.equal(notes.length, 3);
      [...code].forEach((status, i) => {
        if (status === 'P') assert.ok(notes[i], id);
      });
    }
  }
});

test('all three product totals count combined checks once per direction', () => {
  assert.deepEqual([iphone.length, android.length], [42, 43]);
  assert.deepEqual([iphone, android].map(rows => rows.filter(row => row.code === 'YNN').length), [15, 16]);
  assert.deepEqual([0, 1, 2].map(i => totals(iphone, i)), [[32, 1, 9], [11, 4, 27], [16, 3, 23]]);
  assert.deepEqual([0, 1, 2].map(i => totals(android, i)), [[32, 0, 11], [13, 3, 27], [12, 5, 26]]);
});

test('direction-specific ratings and omissions stay distinct', () => {
  for (const [id, fromIphone, fromAndroid] of [
    ['labels', 'PNN', 'NNN'], ['merge', undefined, 'NYN'], ['reactions', 'YPN', 'YNN'],
    ['quoted', 'YYY', 'YPP'], ['ticks', 'YNY', undefined], ['media-gallery', undefined, 'YNN'],
    ['polls', 'NYN', undefined], ['polls-events', undefined, 'NNN'],
    ['calls', 'YYY', 'YYY'], ['calls-in-chat', 'YNN', 'YNN'],
  ]) {
    assert.equal(find(iphone, id)?.code, fromIphone, id);
    assert.equal(find(android, id)?.code, fromAndroid, id);
  }
  assert.match(find(iphone, 'labels').notes[0], /user-created.*hasn’t verified WhatsApp Business/);
  assert.match(find(iphone, 'calls').notes[0], /group call participants/);
  assert.doesNotMatch(find(android, 'calls').notes[0], /participants/);
  assert.match(find(android, 'quoted').notes[0], /photos.*albums/);
  assert.match(find(android, 'stickers-animated').notes[2], /blank/);
});

test('both tables are complete without JavaScript and keep notes in their product cells', () => {
  const html = layout(page);
  assert.match(html, /id="support-check" hidden/);
  assert.ok(html.includes(testedVersion));
  for (const { id, rows } of directions) {
    const table = html.split(`<table data-direction="${id}">`)[1].split('</table>')[0];
    assert.equal(table.match(/scope="col"/g).length, 4);
    const body = table.split('<tbody>')[1].split('</tbody>')[0];
    const entries = [...body.matchAll(/<tr data-item="([^"]+)"[^>]*>(.*?)<\/tr>/gs)];
    assert.equal(entries.length, rows.length);
    entries.forEach(([, key, tr], index) => {
      const row = rows[index];
      assert.equal(key, row.id);
      assert.ok(tr.includes(`<th scope="row">${esc(row.name)}</th>`));
      const cells = [...tr.matchAll(/<td data-status="(.)">(.*?)<\/td>/gs)];
      assert.equal(cells.map(c => c[1]).join(''), row.code);
      cells.forEach(([, code, content], i) => {
        const icon = content.match(/^<svg aria-hidden="true" focusable="false"[^>]*><path d="[^"]+"\/><\/svg>/);
        assert.ok(icon, key);
        assert.equal(content.slice(icon[0].length), `<strong class="support-rating">${statuses[code]}</strong>` +
          (row.notes[i] ? `<span class="support-note">${esc(row.notes[i])}</span>` : ''));
      });
    });
  }
});

test('only table fragments change direction, including history navigation', () => {
  const ids = directions.map(d => d.id);
  for (const id of ids) {
    for (const current of ids) assert.equal(directionForHash('#' + id, current, ids), id);
    for (const hash of ['', '#main', '#comparison', '#support-results', '#support-search', '#unknown']) {
      assert.equal(directionForHash(hash, id, ids), id);
    }
  }
});

const search = (rows, query) => rows.filter(row =>
  matches({ ...row, note: row.notes[0] || '' }, query)).map(row => row.id);

test('common search terms cover both directions and normalize case, spaces and hyphens', () => {
  for (const rows of [iphone, android]) {
    for (const [id, terms] of Object.entries({
      voice: ['  Voice-NOTES ', 'audio messages', 'voice recordings'],
      starred: ['starred', 'favorites', 'favourites', 'favorite messages', 'favourite messages'],
      archived: ['archived conversations', 'archived messages'],
      reactions: ['emoji replies', 'message reactions'],
      'stickers-animated': ['animated stickers', 'gif stickers'],
      'calls-in-chat': ['chat calls', 'call records'],
      'pin-mute': ['pinned conversations', 'pinned chats'],
      receipts: ['read receipts'], disappearing: ['disappearing chats'],
      'video-notes': ['video messages', 'video circles'],
      'albums-hd': ['high‑quality photos', 'HD   photos'],
      quoted: ['message replies', 'quoted messages'],
    })) {
      for (const term of terms) assert.ok(search(rows, term).includes(id), term);
    }
    for (const term of ['call logs', 'call records']) assert.deepEqual(search(rows, term), ['calls', 'calls-in-chat']);
    for (const term of ['contact cards', 'shared contacts']) assert.deepEqual(search(rows, term), ['vcard', 'vcard-multi']);
  }
});

test('search preserves original notes and IDs without creating missing rows', () => {
  assert.deepEqual(search(iphone, 'blue ticks'), ['ticks', 'receipts']);
  assert.deepEqual(search(android, 'blue ticks'), ['receipts']);
  assert.deepEqual(search(iphone, 'media-gallery'), []);
  assert.deepEqual(search(android, 'media-gallery'), ['media-gallery']);
  assert.deepEqual(search(iphone, 'waveform'), ['voice']);
  assert.deepEqual(search(android, 'calls-in-chat'), ['calls-in-chat']);
  assert.deepEqual(search(iphone, '<strong>'), []);
  assert.equal(search(android, ' ').length, 43);
});

test('sensitive items retain their limits in the checker source', () => {
  for (const rows of [iphone, android]) {
    for (const [id, pattern] of Object.entries({
      'view-once': /can’t replay/, revoked: /stays deleted/, disappearing: /expired content/,
      'live-location': /may stop/, 'albums-hd': /original image quality/,
      'media-download': /available at the source/, 'vcard': /address book/, 'vcard-multi': /address book/,
      calls: /Recordings are excluded/, 'calls-in-chat': /Recordings are excluded/,
    })) assert.match(find(rows, id).notes[0], pattern);
  }
});

test('empty, partial, unsupported and merge results never recommend a download', () => {
  for (const result of [choose(iphone), choose(iphone, 'labels'), choose(iphone, 'polls'),
    choose(android, 'merge'), choose(android, 'starred', 'merge')]) assert.equal(result.download, false);
  assert.equal(choose(iphone, 'starred', 'voice').download, true);
});

test('mixed selections put limitations first and count only selected rows', () => {
  const first = choose(iphone, 'starred', 'voice', 'labels', 'polls');
  const second = choose(android, 'starred', 'quoted', 'merge', 'polls-events');
  for (const result of [first, second]) {
    assert.equal(result.count, 4);
    assert.equal(result.download, false);
    assert.deepEqual(Object.keys(result.groups), ['N', 'P', 'Y']);
  }
  assert.deepEqual(Object.values(first.groups).map(g => g.length), [1, 1, 2]);
  assert.deepEqual(Object.values(second.groups).map(g => g.length), [2, 0, 2]);
});

test('guides link to their own table and show only their own highlights', () => {
  for (const guide of guides) assert.ok(guide.body.includes(`${supportPath}#${guide.path.slice(1)}`));
  assert.match(guides[0].body, /group call participants.*Check marks.*sent messages/);
  assert.doesNotMatch(guides[0].body, /Media gallery/);
  assert.match(guides[1].body, /quoted text.*albums.*Media gallery/);
  assert.doesNotMatch(guides[1].body, /group call participants/);
});

test('FAQ schema matches visible questions and answers in order', () => {
  const schema = faq.schema.find(s => s['@type'] === 'FAQPage');
  const visible = [...faq.body.matchAll(/<summary><span>(.*?)<\/span>.*?class="wm-faq-a"><p>(.*?)<\/p>/gs)]
    .map(([, q, a]) => [q, a.replace(/<[^>]+>/g, '')]);
  assert.equal(new Set(visible.map(([q]) => q)).size, visible.length);
  assert.deepEqual(visible, schema.mainEntity.map(q => [q.name, q.acceptedAnswer.text]));
});
