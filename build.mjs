#!/usr/bin/env node
// WaMover static site builder — zero dependencies (Node 18+).
//   node build.mjs          → build into ./dist
//   node build.mjs --serve  → build, then serve http://localhost:4321 (clean URLs like Vercel)
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import site from './site.config.mjs';
import { layout, esc } from './src/layout.mjs';
import { renderMarkdown, parseFrontMatter } from './src/markdown.mjs';
import { articlePage, blogIndexPage } from './src/blog.mjs';
import { supportPath } from './src/supported-data.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    e.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}
function write(rel, content) {
  const f = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}
// "/" → index.html, "/faq" → faq.html, "/blog/x" → blog/x.html (Vercel cleanUrls serves them without .html)
const fileFor = (p) => (p === '/' ? 'index.html' : p.replace(/^\//, '') + '.html');

async function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  copyDir(path.join(ROOT, 'public'), DIST);

  const pages = [];   // { path, lastmod, noindex, priority }

  // 1. Hand-written pages (src/pages/*.mjs — each exports default page object or array)
  const pageDir = path.join(ROOT, 'src/pages');
  for (const f of fs.readdirSync(pageDir).filter((f) => f.endsWith('.mjs')).sort()) {
    const mod = await import(pathToFileURL(path.join(pageDir, f)).href);
    const list = [].concat(mod.default);
    for (const pg of list) {
      write(pg.file || fileFor(pg.path), layout(pg));
      if (!pg.noindex) pages.push({ path: pg.path, lastmod: pg.updated, priority: pg.priority ?? 0.7 });
    }
  }

  // 2. Blog posts (content/blog/*.md)
  const blogDir = path.join(ROOT, 'content/blog');
  const posts = fs.readdirSync(blogDir).filter((f) => f.endsWith('.md')).map((f) => {
    const raw = fs.readFileSync(path.join(blogDir, f), 'utf8');
    const { data, body } = parseFrontMatter(raw);
    const slug = data.slug || f.replace(/\.md$/, '');
    const rendered = renderMarkdown(body);
    return { ...data, slug, path: `/blog/${slug}`, ...rendered, words: body.split(/\s+/).length };
  }).filter((p) => !p.draft).sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  for (const post of posts) {
    write(fileFor(post.path), layout(articlePage(post, posts)));
    pages.push({ path: post.path, lastmod: post.updated || post.date, priority: 0.6 });
  }
  write('blog.html', layout(blogIndexPage(posts)));
  pages.push({ path: '/blog', lastmod: posts[0]?.date, priority: 0.6 });

  // 3. sitemap.xml / robots.txt / llms.txt
  // Omit unknown dates instead of substituting the Windows release date.
  const sm = pages.sort((a, b) => a.path.localeCompare(b.path)).map((p) => {
    const lastmod = p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : '';
    return `  <url><loc>${site.url}${p.path}</loc>${lastmod}<priority>${p.priority}</priority></url>`;
  }).join('\n');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);
  write('robots.txt', `User-agent: *\nAllow: /\n\n# AI search & answer engines are welcome to read and cite our guides\nUser-agent: GPTBot\nAllow: /\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: ChatGPT-User\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\nUser-agent: Bingbot\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
  write('llms.txt', llmsTxt(posts));

  // 4. RSS feed for the blog
  write('blog/rss.xml', rss(posts));

  console.log(`Built ${pages.length} indexable pages → dist/`);
}

function llmsTxt(posts) {
  return `# WaMover

> WaMover is a Windows desktop app intended for WhatsApp transfers between iPhone and Android.

Key facts:
- Platform: ${site.app.windows.requirements}. A Mac version is in development.
- Current version: ${site.app.version} (released ${site.app.released}).
- Support: ${site.email}
- WaMover is not affiliated with WhatsApp LLC or Meta.

## Product pages
- [What WhatsApp data transfers?](${site.url}${supportPath}): Check supported items, limitations and comparisons for each direction.
- [WhatsApp transfer troubleshooter](${site.url}/whatsapp-transfer-troubleshooter): Check migration errors and recovery options before retrying.
- [Home](${site.url}/): What WaMover does and how it compares with the official transfer methods.
- [iPhone to Android](${site.url}/iphone-to-android): Moving WhatsApp from an iPhone to an Android phone.
- [Android to iPhone](${site.url}/android-to-iphone): Moving WhatsApp from an Android phone to an iPhone.
- [Download](${site.url}/download): System requirements, installation and checksum.
- [User guide](${site.url}/guide): Step-by-step instructions and troubleshooting.
- [FAQ](${site.url}/faq): Common questions.

## Guides
${posts.map((p) => `- [${p.title}](${site.url}${p.path}): ${p.description}`).join('\n')}
`;
}

function rss(posts) {
  const items = posts.map((p) => `  <item><title>${esc(p.title)}</title><link>${site.url}${p.path}</link><guid>${site.url}${p.path}</guid><pubDate>${new Date(p.date + 'T08:00:00Z').toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>WaMover Guides</title><link>${site.url}/blog</link><description>Practical guides for moving WhatsApp between iPhone and Android.</description>\n${items}\n</channel></rss>\n`;
}

function serve(port = 4321) {
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };
  http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/download/windows') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('Local preview: on Vercel this redirects to the GitHub Releases installer.'); }
    let f = path.join(DIST, p);
    if (p.endsWith('/')) f = path.join(f, 'index.html');
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, p.replace(/\/$/, '') + '.html');
    if (!fs.existsSync(f)) { res.writeHead(404, { 'content-type': types['.html'] }); return res.end(fs.readFileSync(path.join(DIST, '404.html'))); }
    res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
    res.end(fs.readFileSync(f));
  }).listen(port, () => console.log(`Preview: http://localhost:${port}`));
}

await build();
if (process.argv.includes('--serve')) serve();
