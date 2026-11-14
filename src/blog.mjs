// Blog article + index templates
import site from '../site.config.mjs';
import { esc, breadcrumbs, faqSchema, ctaBox, icon } from './layout.mjs';

const fmtDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function articlePage(post, all) {
  const bc = breadcrumbs([['/', 'Home'], ['/blog', 'Guides'], [post.path, post.title]]);
  const minutes = Math.max(3, Math.round(post.words / 230));
  const related = all.filter((p) => p.slug !== post.slug).slice(0, 3);
  const updated = post.updated || post.date;
  const article = {
    '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.description,
    datePublished: post.date, dateModified: updated, inLanguage: 'en', mainEntityOfPage: site.url + post.path,
    image: site.url + (post.image || '/og/og-default.png'),
    author: { '@type': post.authorType || 'Organization', name: post.author || site.author.name, url: site.url + '/about' },
    publisher: { '@type': 'Organization', name: 'WaMover', logo: { '@type': 'ImageObject', url: site.url + '/assets/img/logo-400.png' } },
  };
  const body = `
<article class="wm-article">
  <header class="wm-section hero-surface wm-article-head">
    <div class="wm-container wm-prose-width wm-stack">
      ${bc.html}
      <p class="wm-eyebrow">${esc(post.category || 'Guide')}</p>
      <h1 class="wm-h1 wm-article-title">${esc(post.title)}</h1>
      <p class="wm-lead">${esc(post.description)}</p>
      <p class="wm-small wm-byline">By ${esc(post.author || site.author.name)} · Updated <time datetime="${updated}">${fmtDate(updated)}</time> · ${minutes} min read</p>
    </div>
  </header>
  <div class="wm-container wm-article-grid">
    <aside class="wm-toc" aria-label="On this page">
      <p class="wm-footer-h">On this page</p>
      <ol>${post.toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join('')}</ol>
    </aside>
    <div class="wm-prose">
      ${post.summary ? `<div class="wm-answer"><p class="wm-footer-h">Short answer</p><p>${post.summary}</p></div>` : ''}
      ${post.html}
      ${ctaBox()}
      <div class="wm-author">
        <img src="/assets/img/logo-400.png" alt="" width="56" height="56" loading="lazy">
        <div><p class="wm-h3">${esc(post.author || site.author.name)}</p><p class="wm-small">${esc(post.authorBio || site.author.bio)}</p>
        <p class="wm-small">Spotted something out of date? Email <a href="mailto:${site.email}">${site.email}</a> and we'll fix it.</p></div>
      </div>
    </div>
  </div>
  ${related.length ? `<section class="wm-section canvas"><div class="wm-container wm-stack"><h2 class="wm-h2">Keep reading</h2><div class="wm-grid">${related.map(card).join('')}</div></div></section>` : ''}
</article>`;
  return {
    path: post.path, title: post.seoTitle || post.title, description: post.description, ogType: 'article',
    updated, body, schema: [article, bc.schema, faqSchema(post.faq)],
    head: `<meta property="article:published_time" content="${post.date}"><meta property="article:modified_time" content="${updated}">`,
  };
}

const card = (p) => `<a class="wm-card wm-post-card" href="${p.path}">
  <p class="wm-eyebrow">${esc(p.category || 'Guide')}</p>
  <p class="wm-h3">${esc(p.title)}</p>
  <p class="wm-small">${esc(p.description)}</p>
  <span class="wm-link-more">Read guide ${icon('chevron')}</span>
</a>`;

export function blogIndexPage(posts) {
  const bc = breadcrumbs([['/', 'Home'], ['/blog', 'Guides']]);
  return {
    path: '/blog', title: 'WhatsApp transfer guides for iPhone and Android',
    description: 'Plain-English guides to moving WhatsApp between iPhone and Android: what the official tools can and can’t do, and how to fix stuck transfers.',
    schema: [bc.schema, { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'WaMover Guides', url: site.url + '/blog' }],
    body: `<section class="wm-section hero-surface"><div class="wm-container wm-stack">
      ${bc.html}
      <h1 class="wm-h1">WhatsApp transfer guides</h1>
      <p class="wm-lead">Switching phones should not mean losing years of conversations. These guides explain what works, what doesn’t, and why, in plain English.</p>
    </div></section>
    <section class="wm-section"><div class="wm-container"><div class="wm-grid">${posts.map(card).join('')}</div></div></section>`,
  };
}
