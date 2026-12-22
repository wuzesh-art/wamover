import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import home from '../src/pages/home.mjs';
import guide from '../src/pages/guide.mjs';
import directions from '../src/pages/directions.mjs';

const scenes = {
  '/': 'home',
  '/iphone-to-android': 'copy-to-android',
  '/android-to-iphone': 'restore-iphone',
  '/guide': 'iphone-backup',
};

for (const page of [home, ...directions, guide]) {
  test(page.path + ' shows the matching Windows preview with sample data', async () => {
    const file = '/assets/img/desktop/' + scenes[page.path];
    const { body, head } = page;
    assert.match(head, /desktop-preview\.css/);
    assert.match(head, /desktop-preview\.js/);
    assert.equal(body.split('class="wm-preview-link"').length, 2);
    assert.ok(body.includes('href="' + file + '-light.webp"'));
    assert.ok(body.includes('src="' + file + '-light.webp"'));
    assert.ok(body.includes('srcset="' + file + '-dark.webp"'));
    assert.match(body, /width="2560" height="1600" alt="[^"]+"/);
    assert.match(body, /Windows preview with sample data/);
    for (const theme of ['light', 'dark']) {
      const data = await readFile(new URL('../public' + file + '-' + theme + '.webp', import.meta.url));
      assert.equal(data.toString('ascii', 0, 4), 'RIFF');
      assert.equal(data.toString('ascii', 8, 12), 'WEBP');
    }
  });
}
