// Small, dependency-free Markdown renderer for blog posts.
// Supports: front matter, ## / ### headings (auto ids), paragraphs, - / 1. lists, > quotes,
// tables, `code`, **bold**, *italic*, [links](url), ![img](src), ---, raw HTML blocks,
// and shortcodes: [[cta]] (download box), [[note]]...[[/note]] (tip box).
import { esc, ctaBox } from './layout.mjs';

export function parseFrontMatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i < 0) continue;
    const k = line.slice(0, i).trim();
    let v = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
    if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    data[k] = v;
  }
  return { data, body: raw.slice(m[0].length) };
}

export const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function inline(s) {
  // protect code spans first
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(`<code>${esc(c)}</code>`); return `\u0000${codes.length - 1}\u0000`; });
  s = s.replace(/&(?![a-z#0-9]+;)/gi, '&amp;').replace(/<(?![a-z/!])/gi, '&lt;');
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
    const ext = /^https?:\/\//.test(u) && !u.includes('wamover.gurubox.ai');
    return `<a href="${u}"${ext ? ' rel="noopener" target="_blank"' : ''}>${t}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[+i]);
}

export function renderMarkdown(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  const toc = [];
  const faq = [];
  let i = 0, inFaq = false, curQ = null;

  const pushFaqAnswer = (html) => { if (inFaq && curQ) curQ.a.push(html.replace(/<[^>]+>/g, '').trim()); };

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (line.trim() === '[[cta]]') { out.push(ctaBox()); i++; continue; }
    if (line.trim() === '[[note]]') {
      const buf = []; i++;
      while (i < lines.length && lines[i].trim() !== '[[/note]]') buf.push(lines[i++]);
      i++;
      out.push(`<aside class="wm-note">${renderMarkdown(buf.join('\n')).html}</aside>`);
      continue;
    }
    let h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length, text = h[2].trim(), id = slugify(text);
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      if (level === 2) { toc.push({ id, text }); inFaq = /frequently asked|faq/i.test(text); curQ = null; }
      if (level === 3 && inFaq) { curQ = { q: text, a: [] }; faq.push(curQ); }
      i++; continue;
    }
    if (/^---+$/.test(line.trim())) { out.push('<hr>'); i++; continue; }
    if (/^\s*</.test(line)) {           // raw HTML block until blank line
      const buf = [];
      while (i < lines.length && lines[i].trim()) buf.push(lines[i++]);
      out.push(buf.join('\n')); continue;
    }
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>${renderMarkdown(buf.join('\n')).html}</blockquote>`); continue;
    }
    if (/^\|/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      out.push(`<div class="wm-table-wrap"><table><thead><tr>${head.map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c, j) => j === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    const ul = /^\s*[-*]\s+/, ol = /^\s*\d+[.)]\s+/;
    if (ul.test(line) || ol.test(line)) {
      const ordered = ol.test(line), re = ordered ? ol : ul, items = [];
      while (i < lines.length && (re.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))) {
        if (re.test(lines[i])) items.push(lines[i].replace(re, '')); else items[items.length - 1] += ' ' + lines[i].trim();
        i++;
      }
      const html = `<${ordered ? 'ol' : 'ul'}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`;
      out.push(html); pushFaqAnswer(html); continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|>|\||\s*[-*]\s|\s*\d+[.)]\s|---+$|\[\[)/.test(lines[i]) && !/^\s*</.test(lines[i])) buf.push(lines[i++].trim());
    const html = `<p>${inline(buf.join(' '))}</p>`;
    out.push(html); pushFaqAnswer(html);
  }
  return { html: out.join('\n'), toc, faq: faq.map((f) => ({ q: f.q, a: f.a.join(' ') })) };
}
