// Shared page shell: <head> (SEO + social + structured data), header, footer, and reusable blocks.
import site from '../site.config.mjs';
import { supportPath } from './supported-data.mjs';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ASSET_V = site.app.version; // cache-busting query for CSS/JS

// Line icons (24 viewBox, 1.7 stroke) — same style as the design kit
export const icon = (name, cls = 'wm-icon') => {
  const p = {
    phone: '<path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM10 18h4"/>',
    arrows: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    usb: '<path d="M12 3v14M9 6l3-3 3 3M8 11v2a2 2 0 0 0 2 2h2M16 9v4a2 2 0 0 1-2 2h-2"/><circle cx="12" cy="19" r="2"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    reset: '<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    share: '<path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    warning: '<path d="M12 4 2.5 20h19L12 4ZM12 10v4M12 17h.01"/>',
    chat: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12h5"/>',
    shield: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  }[name];
  return `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true" focusable="false">${p}</svg>`;
};

// Primary download button. JS turns it into a "send to your computer" sheet on phones.
export function downloadButtons({ secondary = true, size = '', showTransfers = false } = {}) {
  const mac = site.app.mac.available
    ? `<a class="wm-btn secondary ${size}" href="${site.app.mac.href}" data-dl="mac"><img class="wm-btn-icon" src="/assets/img/macos-app-icon-128.png" alt="" width="20" height="20">Download for Mac</a>`
    : `<a class="wm-btn secondary ${size}" href="mailto:${site.email}?subject=${encodeURIComponent('Tell me when WaMover for Mac is ready')}&body=${encodeURIComponent('Hi, please email me when the Mac version of WaMover is available.')}" data-mac-waitlist><img class="wm-btn-icon" src="/assets/img/macos-app-icon-128.png" alt="" width="20" height="20">Mac: get notified</a>`;
  return `<div class="wm-actions">
    <a class="wm-btn ${size}" href="/thank-you" data-dl="windows"><img class="wm-btn-icon" src="/assets/img/windows-app-icon-256.png" alt="" width="20" height="20">Download for Windows</a>
    ${showTransfers ? `<a class="wm-btn secondary" href="${supportPath}">See What Transfers ${icon('chevron', 'wm-icon wm-btn-icon')}</a>` : ''}
    ${secondary ? mac : ''}
  </div>`;
}

export const ctaBox = (title = 'Get WaMover for Windows', text = 'See the installer details and check your phones before trying WaMover.') => `
<aside class="wm-cta-box">
  <div class="wm-cta-box-text">
    <p class="wm-h2">${title}</p>
    <p class="wm-muted">${text}</p>
  </div>
  ${downloadButtons({ secondary: false })}
  <p class="wm-small">${site.app.windows.requirements} · Version ${site.app.version}</p>
</aside>`;

const NAV = [
  ['/iphone-to-android', 'iPhone to Android'],
  ['/android-to-iphone', 'Android to iPhone'],
  ['/guide', 'How it works'],
  ['/blog', 'Guides'],
  ['/faq', 'FAQ'],
];

function header(current) {
  const links = NAV.map(([h, t]) => `<a href="${h}"${current === h || (h !== '/' && current.startsWith(h + '/')) ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<a class="wm-skip" href="#main">Skip to content</a>
<header class="wm-header">
  <div class="wm-container wm-header-inner">
    <a class="wm-brand" href="/" aria-label="WaMover home">
      <img class="wm-only-light" src="/assets/img/wamover-lockup-light-280.png" alt="WaMover" width="140" height="42">
      <img class="wm-only-dark" src="/assets/img/wamover-lockup-dark-280.png" alt="WaMover" width="140" height="42">
    </a>
    <nav class="wm-nav" aria-label="Main">${links}</nav>
    <div class="wm-header-actions">
      <a class="wm-btn wm-btn-sm" href="/download" data-header-dl>Download</a>
      <details class="wm-menu">
        <summary aria-label="Open menu">${icon('menu')}</summary>
        <nav class="wm-menu-panel" aria-label="Mobile">${links}<a href="/download">Download</a><a href="/contact">Contact support</a></nav>
      </details>
    </div>
  </div>
</header>`;
}

function footer() {
  const y = new Date().getFullYear();
  return `<footer class="wm-footer">
  <div class="wm-container">
    <div class="wm-footer-grid">
      <div class="wm-stack wm-footer-brand">
        <img class="wm-only-light" src="/assets/img/wamover-lockup-light-280.png" alt="WaMover" width="112" height="34" loading="lazy">
        <img class="wm-only-dark" src="/assets/img/wamover-lockup-dark-280.png" alt="WaMover" width="112" height="34" loading="lazy">
        <p>Move WhatsApp chats between iPhone and Android. ${site.tagline}</p>
        <p><a href="mailto:${site.email}">${site.email}</a></p>
      </div>
      <div><p class="wm-footer-h">Product</p><ul>
        <li><a href="${supportPath}">What transfers</a></li>
        <li><a href="/download">Download</a></li><li><a href="/iphone-to-android">iPhone to Android</a></li>
        <li><a href="/android-to-iphone">Android to iPhone</a></li><li><a href="/guide">User guide</a></li></ul></div>
      <div><p class="wm-footer-h">Help</p><ul>
        <li><a href="/faq">FAQ</a></li><li><a href="/blog">Guides</a></li><li><a href="/contact">Contact support</a></li></ul></div>
      <div><p class="wm-footer-h">Company</p><ul>
        <li><a href="/about">About</a></li><li><a href="/privacy">Privacy policy</a></li><li><a href="/terms">Terms of use</a></li></ul></div>
    </div>
    <div class="wm-footer-legal">
      <p>© ${y} ${site.company}. WaMover is a product of <a href="https://www.gurubox.ai/">${site.company}</a>.</p>
      <p>WhatsApp is a trademark of WhatsApp LLC. iPhone is a trademark of Apple Inc. Android is a trademark of Google LLC. WaMover is not affiliated with, endorsed by, or sponsored by any of them.</p>
    </div>
  </div>
</footer>
<div class="wm-sheet" id="wm-sheet" hidden role="dialog" aria-modal="true" aria-labelledby="wm-sheet-title">
  <div class="wm-sheet-card">
    <button class="wm-sheet-close" type="button" data-sheet-close aria-label="Close">${icon('close')}</button>
    <p class="wm-eyebrow">You're on a phone</p>
    <p class="wm-h2" id="wm-sheet-title">WaMover runs on a Windows computer</p>
    <p class="wm-muted">Both phones plug into the computer during the move. Send yourself the link and open it on your PC.</p>
    <div class="wm-sheet-actions">
      <a class="wm-btn" data-sheet-email href="#">${icon('mail', 'wm-icon wm-btn-icon')}Email me the link</a>
      <button class="wm-btn secondary" type="button" data-sheet-share>${icon('share', 'wm-icon wm-btn-icon')}Share link</button>
      <button class="wm-btn ghost" type="button" data-sheet-copy>${icon('copy', 'wm-icon wm-btn-icon')}<span>Copy link</span></button>
    </div>
    <p class="wm-small">Link: <span class="wm-sheet-url">${site.url.replace('https://', '')}/download</span></p>
  </div>
</div>`;
}

export function breadcrumbs(items) {
  // items: [[href, label], ...] last is current
  const html = `<nav class="wm-breadcrumbs" aria-label="Breadcrumb"><ol>${items.map(([h, t], i) => i === items.length - 1 ? `<li aria-current="page">${esc(t)}</li>` : `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ol></nav>`;
  const schema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([h, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: site.url + (h === '/' ? '/' : h) })) };
  return { html, schema };
}

export const faqSchema = (faqs) => faqs.length ? ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })) }) : null;

export const faqHtml = (faqs) => `<div class="wm-faq">${faqs.map((f) => `<details><summary><span>${f.q}</span>${icon('chevron')}</summary><div class="wm-faq-a"><p>${f.a}</p></div></details>`).join('')}</div>`;

export const appSchema = () => ({
  '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'WaMover',
  applicationCategory: 'UtilitiesApplication', operatingSystem: site.app.windows.requirements,
  softwareVersion: site.app.version, datePublished: site.app.released, fileSize: site.app.windows.size,
  downloadUrl: site.url + '/download', url: site.url + '/',
  description: 'Windows desktop app intended for WhatsApp transfers between iPhone and Android.',
  publisher: { '@type': 'Organization', name: site.company, url: site.url },
});

export function layout(pg) {
  const url = site.url + (pg.path === '/' ? '/' : pg.path);
  const title = pg.title.includes('WaMover') || pg.title.length > 52 ? pg.title : `${pg.title} | WaMover`;
  const og = site.url + (pg.ogImage || '/og/og-default.png');
  const base = [
    { '@context': 'https://schema.org', '@type': 'Organization', '@id': site.url + '/#org', name: 'WaMover', url: site.url + '/', logo: site.url + '/assets/img/logo-400.png', email: site.email, parentOrganization: { '@type': 'Organization', name: site.company } },
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': site.url + '/#website', name: 'WaMover', url: site.url + '/', inLanguage: 'en' },
  ];
  const schemas = [...(pg.path === '/' ? base : []), ...(pg.schema || [])].filter(Boolean);
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(pg.description)}">
<link rel="canonical" href="${url}">
${pg.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#15202e" media="(prefers-color-scheme: dark)">
<meta name="color-scheme" content="light dark">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="${pg.ogType || 'website'}">
<meta property="og:site_name" content="WaMover">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(pg.ogTitle || title)}">
<meta property="og:description" content="${esc(pg.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="WaMover: move WhatsApp chats between iPhone and Android">
<meta name="twitter:card" content="summary_large_image">
${pg.head || ''}
<link rel="alternate" type="application/rss+xml" title="WaMover Guides" href="/blog/rss.xml">
<link rel="stylesheet" href="/assets/css/tokens.css?v=${ASSET_V}">
<link rel="stylesheet" href="/assets/css/wamover-web.css?v=${ASSET_V}">
<link rel="stylesheet" href="/assets/css/site.css?v=${ASSET_V}">
<script>(function(){try{var m=window.matchMedia('(prefers-color-scheme: dark)');var a=function(){document.documentElement.setAttribute('data-theme',m.matches?'dark':'light')};a();m.addEventListener?m.addEventListener('change',a):m.addListener(a);}catch(e){}})();</script>
${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
<script src="/assets/js/site.js?v=${ASSET_V}" defer></script>
</head>
<body class="wm-root ${pg.bodyClass || ''}">
${header(pg.path)}
<main id="main">
${pg.body}
</main>
${footer()}
</body>
</html>
`;
}
