import site from '../../site.config.mjs';
import { icon, downloadButtons, breadcrumbs, appSchema, faqHtml, faqSchema } from '../layout.mjs';

const w = site.app.windows;
const installFaqs = [
  { q: 'Windows says “Windows protected your PC”. Is that safe?', a: 'That message is Microsoft SmartScreen. It appears for newer apps that haven’t built up a download history yet. If you downloaded WaMover from wamover.gurubox.ai, click <strong>More info</strong>, check that the app name is WaMover, then click <strong>Run anyway</strong>. You can also compare the file’s SHA-256 checksum with the one on this page.' },
  { q: 'Why is the installer so large?', a: 'It includes the Apple Mobile Device drivers that Windows needs to recognise an iPhone over USB, so you don’t have to install iTunes or anything else separately.' },
  { q: 'How do I uninstall WaMover?', a: 'Open Windows Settings › Apps › Installed apps, find WaMover, and choose Uninstall.' },
  { q: 'I only have a Mac. What can I do?', a: `A Mac version is in development. <a href="mailto:${site.email}?subject=WaMover%20for%20Mac">Email us</a> and we’ll let you know the day it’s ready.` },
];

export default [
  {
    path: '/download', priority: 0.9,
    title: 'Download WaMover for Windows',
    description: `Download WaMover ${site.app.version} for ${w.requirements}. Move WhatsApp chats between iPhone and Android with both phones connected to your PC.`,
    schema: [appSchema(), breadcrumbs([['/', 'Home'], ['/download', 'Download']]).schema, faqSchema(installFaqs)],
    body: `
<section class="wm-section hero-surface">
  <div class="wm-container wm-split">
    <div class="wm-stack">
      ${breadcrumbs([['/', 'Home'], ['/download', 'Download']]).html}
      <h1 class="wm-hero wm-hero-sm">Download WaMover</h1>
      <p class="wm-lead">Free to download. Install it on the Windows PC you’ll plug both phones into.</p>
      ${downloadButtons()}
    </div>
    <div class="wm-card wm-dl-card">
      <div class="wm-dl-head"><img src="/assets/img/windows-app-icon-256.png" alt="" width="56" height="56"><div><p class="wm-h3">WaMover for Windows</p><p class="wm-small">Version ${site.app.version} · Released ${site.app.released}</p></div></div>
      <dl class="wm-specs">
        <div><dt>System</dt><dd>${w.requirements}</dd></div>
        <div><dt>File size</dt><dd>${w.size}</dd></div>
        <div><dt>Also needed</dt><dd>A USB cable for each phone</dd></div>
        <div><dt>SHA-256</dt><dd><code class="wm-hash">${w.sha256}</code></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="wm-section">
  <div class="wm-container wm-stack">
    <p class="wm-eyebrow">Install</p>
    <h2 class="wm-h1">Installing takes about two minutes</h2>
    <ol class="wm-steps">
      <li class="wm-card"><span class="wm-step">1</span><div><h3 class="wm-h3">Run the installer</h3><p class="wm-muted">Open the downloaded file from your browser’s download bar or your Downloads folder.</p></div></li>
      <li class="wm-card"><span class="wm-step">2</span><div><h3 class="wm-h3">If SmartScreen appears, click “More info” then “Run anyway”</h3><p class="wm-muted">WaMover is a new app, so Windows may not recognise it yet. This is normal; the explanation is below.</p></div></li>
      <li class="wm-card"><span class="wm-step">3</span><div><h3 class="wm-h3">Follow the setup wizard</h3><p class="wm-muted">The installer adds WaMover and the iPhone USB drivers. Allow the driver installation when Windows asks.</p></div></li>
      <li class="wm-card"><span class="wm-step">4</span><div><h3 class="wm-h3">Open WaMover and plug in your phones</h3><p class="wm-muted">The <a href="/guide">user guide</a> walks you through the move itself.</p></div></li>
    </ol>
  </div>
</section>

<section class="wm-section canvas">
  <div class="wm-container wm-prose-width wm-stack">
    <h2 class="wm-h1" id="installation-questions">Installation questions</h2>
    ${faqHtml(installFaqs)}
  </div>
</section>`,
  },
  {
    path: '/thank-you', noindex: true,
    title: 'Your WaMover download is starting',
    description: 'Your download of WaMover for Windows is starting.',
    bodyClass: 'wm-thanks',
    body: `
<section class="wm-section hero-surface">
  <div class="wm-container wm-stack wm-center wm-prose-width">
    <div class="wm-card-icon wm-center-self">${icon('download')}</div>
    <h1 class="wm-h1">Your download is starting</h1>
    <p class="wm-lead">If nothing happens in a few seconds, <a href="${w.href}" id="wm-direct-dl">click here to download WaMover</a>.</p>
    <p class="wm-small">${w.requirements} · ${w.size} · Version ${site.app.version}</p>
  </div>
</section>
<section class="wm-section">
  <div class="wm-container wm-stack">
    <h2 class="wm-h2">While it downloads</h2>
    <div class="wm-grid">
      <div class="wm-card wm-stack"><span class="wm-step">1</span><h3 class="wm-h3">Find two data cables</h3><p class="wm-muted">One for each phone. The cables that came in the box are the most reliable.</p></div>
      <div class="wm-card wm-stack"><span class="wm-step">2</span><h3 class="wm-h3">Update WhatsApp on both phones</h3><p class="wm-muted">Get the latest version from the App Store and Google Play.</p></div>
      <div class="wm-card wm-stack"><span class="wm-step">3</span><h3 class="wm-h3">Charge both phones</h3><p class="wm-muted">Above 50% is a good rule. Keep them plugged in during the move.</p></div>
    </div>
    <aside class="wm-note"><p><strong>Seeing “Windows protected your PC”?</strong> Click <em>More info</em>, then <em>Run anyway</em>. It appears because WaMover is a new app. <a href="/download#installation-questions">Why this happens</a>.</p></aside>
    <p>Need a hand? <a href="/guide">Read the user guide</a> or email <a href="mailto:${site.email}">${site.email}</a>.</p>
  </div>
</section>
<script>
  (function(){ var u=navigator.userAgent; if(/Android|iPhone|iPad|iPod|Mobile/i.test(u)||(navigator.maxTouchPoints>1&&/Macintosh/.test(u))) return; var go=function(){ window.location.href='${w.href}'; }; setTimeout(go, 900); })();
</script>`,
  },
];
