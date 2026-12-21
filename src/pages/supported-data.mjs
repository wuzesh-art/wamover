import site from '../../site.config.mjs';
import { breadcrumbs, esc } from '../layout.mjs';
import { directions, products, statuses, supportPath as path, testedVersion, totals } from '../supported-data.mjs';

const title = 'What WhatsApp Data Transfers Between iPhone and Android?';
const description = 'Check which WhatsApp messages, media and chat settings WaMover supports in each direction. Compare features and see what to save before switching phones.';
const bc = breadcrumbs([['/', 'Home'], [path, 'Supported data']]);
const protect = 'Back up important chats on both phones and check what you can recover. WaMover can replace chats on the new phone and can’t merge two histories.';
const links = directions.map(d => `<a href="#${d.id}">${d.name}</a>`).join(' · ');
const marks = { Y: 'm4 10 4 4 8-8', P: 'M4 10h12', N: 'm5 5 10 10M15 5 5 15' };

function statusCell(code, note) {
  const mark = `<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 20 20"><path d="${marks[code]}"/></svg>`;
  return `<td data-status="${code}">${mark}<strong class="support-rating">${statuses[code]}</strong>${note ? `<span class="support-note">${esc(note)}</span>` : ''}</td>`;
}

function comparison({ id, name, rows }) {
  const counts = products.map((product, i) => `<div><strong>${product}</strong> ${totals(rows, i).join(' / ')}</div>`);
  return `<section class="wm-stack support-table" aria-labelledby="${id}">
    <h2 class="wm-h2" id="${id}">${name} · ${rows.length} checks</h2>
    <div>
      <p>Supported / Partial / Not supported</p>
      <div class="support-totals">${counts.join('')}</div>
    </div>
    <p class="wm-small">${protect} <a href="/${id}">Read the ${name} guide</a>.</p>
    <p class="support-swipe wm-small">Swipe left to compare all three products.</p>
    <div class="wm-table-wrap" role="region" aria-labelledby="${id}" tabindex="0">
      <table data-direction="${id}">
        <caption class="wm-sr">WhatsApp transfer support from ${name}</caption>
        <thead><tr><th scope="col">Item</th>${products.map(p => `<th scope="col">${p}</th>`).join('')}</tr></thead>
        <tbody>
          ${rows.map(row => `<tr data-item="${row.id}" data-category="${esc(row.category)}">
            <th scope="row">${esc(row.name)}</th>
            ${[...row.code].map((code, i) => statusCell(code, row.notes[i])).join('')}
          </tr>`).join('\n          ')}
        </tbody>
      </table>
    </div>
    <p class="wm-small">Scroll inside the table to see more. <a href="#comparison">How to read the results</a> · <a href="#main">Back to top</a></p>
  </section>`;
}

export default {
  path, title, description, updated: '2026-12-21',
  schema: [bc.schema, {
    '@context': 'https://schema.org', '@type': 'WebPage', name: title, description,
    url: site.url + path, inLanguage: 'en-US',
  }],
  head: '<link rel="stylesheet" href="/assets/css/supported-data.css?v=2"><script type="module" src="/assets/js/supported-data.js?v=2"></script>',
  body: `
<section class="wm-section hero-surface support-intro">
  <div class="wm-container wm-stack">
    ${bc.html}
    <h1 class="wm-h1">${title}</h1>
    <p>See how ${testedVersion} handles starred messages, archived chats, voice message waveforms and in-chat call history.</p>
    <div id="support-check" hidden>
      <div class="wm-card">
        <fieldset>
          <legend class="wm-h3">Which way are you switching?</legend>
          <div class="support-options">${directions.map((d, i) => `<label><input type="radio" name="direction" value="${d.id}" autocomplete="off"${i ? '' : ' checked'}>${d.name}</label>`).join('')}</div>
        </fieldset>
        <p id="support-change" role="status"></p>
        <div class="support-filters">
          <label>Find an item<input id="support-search" type="search" placeholder="Try “waveform”" autocomplete="off" spellcheck="false"></label>
          <label>Category<select id="support-category" autocomplete="off"><option value="">All categories</option></select></label>
        </div>
        <div class="support-tools">
          <button type="button" id="support-all">Select visible</button>
          <button type="button" id="support-clear">Clear all</button>
          <a href="#support-results">Results (<span id="support-count">0</span>)</a>
        </div>
        <fieldset>
          <legend class="wm-sr">Choose items to check</legend>
          <div id="support-items"></div>
        </fieldset>
        <p class="wm-small" role="status" id="support-match"></p>
      </div>
      <section class="wm-card wm-stack" id="support-results" tabindex="-1" aria-labelledby="support-title">
        <div class="support-result-header">
          <h2 class="wm-h2" id="support-title">Your WaMover results</h2>
          <div class="support-tools">
            <span id="support-direction"></span>
            <a href="#support-search">Edit selection</a>
          </div>
        </div>
        <div role="status" aria-atomic="true">
          <p id="support-summary"></p>
          <div class="support-counts" hidden>${Object.entries(statuses).map(([code, status]) =>
            `<div data-status="${code}"><strong id="total-${code}"></strong>${status}</div>`).join('')}</div>
        </div>
        <p class="wm-note">${protect}</p>
        <div id="support-list"></div>
        <div class="wm-stack" id="support-next">
          <a id="support-guide"></a>
          <a id="support-download" class="wm-btn" href="/download" hidden>View Windows download</a>
        </div>
        <p class="wm-small">This checker uses the tables below. It doesn’t read your phone, chats or backups. Your choices stay on this page.</p>
      </section>
    </div>
    <p>Jump to a comparison table · ${links}</p>
    <p>Having trouble switching? <a href="/whatsapp-transfer-troubleshooter">Try the transfer troubleshooter</a>.</p>
  </div>
</section>
<section class="wm-section support-comparison">
  <div class="wm-container wm-stack">
    <h2 class="wm-h1" id="comparison">How to read the comparison</h2>
    <p>Our team transferred ${totals(directions[0].rows, 0)[0]} supported items in each direction on real phones and checked the results on the receiving phones. ${testedVersion} includes these features. Results can vary by device, app version and available source data.</p>
    <p>Competitor A and Competitor B are anonymized products from our comparison records. We don’t publish their names or versions. The comparison is dated October 26, 2026. Our team confirmed WaMover’s scope on December 21, 2026.</p>
    <p><strong>Supported</strong> means the listed item transfers as described. <strong>Partial</strong> means only part transfers or a detail changes. <strong>Not supported</strong> means the item or behavior doesn’t carry over as listed.</p>
    <p>Each row counts once, even when it groups several details. Checks cover data, how it appears and how features work. The lists differ by direction. The counts don’t measure success rates or how much of your history will transfer. An unlisted item has no rating.</p>
    <p>These checks don’t establish full WhatsApp Business support. WaMover can’t import directly from iCloud or Google Drive. Keep the old phone intact until you’ve checked your chats and media on the new one.</p>
    ${directions.map(comparison).join('')}
  </div>
</section>`,
};
