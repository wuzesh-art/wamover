import site from '../../site.config.mjs';
import { icon, downloadButtons, faqHtml, faqSchema, appSchema } from '../layout.mjs';
import { highlights, sharedRows, supportPath, testedVersion } from '../supported-data.mjs';

const benefits = {
  starred: 'Find the messages you marked for later.',
  archived: 'Keep archived conversations out of your main chat list.',
  reactions: 'See how people reacted to messages.',
  voice: 'Follow the waveform as you listen.',
  'calls-in-chat': 'See where calls happened in a conversation. Recordings are excluded.',
  'albums-hd': 'See grouped photos and HD badges. A badge doesn’t guarantee original quality.',
};
const features = highlights(sharedRows('Y'), Object.keys(benefits));

const faqs = [
  { q: 'Do I have to factory reset my new phone?', a: 'It depends on the method and the phones. Move to iOS runs during iPhone setup. WhatsApp also documents a separate in-app transfer to an iPhone. Android Switch or Samsung Smart Switch can offer a later import on some Android phones.' },
  { q: 'Which official route should I check?', a: 'See the <a href="/blog/transfer-whatsapp-android-to-iphone-after-setup">Android-to-iPhone guide</a> or the <a href="/blog/transfer-whatsapp-iphone-to-android-after-setup">iPhone-to-Android guide</a> for device requirements and chat protection steps.' },
  { q: 'Where can I get WaMover?', a: 'See the <a href="/download">Windows download</a> for the current installer and checksum.' },
];

export default {
  path: '/',
  updated: '2026-12-15',
  priority: 1.0,
  title: 'WaMover for Windows | WhatsApp transfer',
  ogTitle: 'WaMover for Windows | WhatsApp transfer',
  description: 'Explore WaMover for Windows when switching between iPhone and Android. Find installer details and check the official WhatsApp transfer options for your phones.',
  schema: [appSchema(), faqSchema(faqs)],
  body: `
<section class="wm-section hero-surface wm-hero-section" aria-labelledby="hero-title">
  <div class="wm-container wm-split">
    <div class="wm-stack">
      <p class="wm-eyebrow">For Windows · Mac coming soon</p>
      <h1 class="wm-hero" id="hero-title">WaMover for WhatsApp phone switches</h1>
      <p class="wm-lead">Get the WaMover Windows installer and check the transfer options for your phones.</p>
      <p>Choose a transfer direction in the Windows app and check each phone’s connection before starting. See the <a href="/guide#steps">connection guide</a>.</p>
      ${downloadButtons()}
      <p><a class="wm-link-more" href="${supportPath}">See what transfers ${icon('chevron')}</a></p>
      <ul class="wm-checks wm-small">
        <li>${icon('check')}${site.app.windows.requirements}</li>
        <li>${icon('check')}iPhone → Android and Android → iPhone</li>
      </ul>
    </div>
    <div class="wm-logo-stage">
      <img src="/assets/img/wamover-mark-332x372.png" alt="WaMover mascot: a knitted blue crab holding a chat bubble and a phone" width="332" height="372" fetchpriority="high">
    </div>
  </div>
</section>

<section class="wm-section canvas" aria-labelledby="details-title">
  <div class="wm-container wm-stack">
    <h2 class="wm-h2" id="details-title">Details you’ll recognize on your new phone</h2>
    <p>Our team checked these features on real phones in both directions with ${testedVersion}.</p>
    <div class="wm-grid wm-grid-2">
      ${features.map(({ id, name }) => `<div><h3 class="wm-h3">${name}</h3><p class="wm-muted">${benefits[id]}</p></div>`).join('')}
    </div>
    <p><a href="${supportPath}#comparison">See the test scope and limits</a></p>
  </div>
</section>

<section class="wm-section" aria-labelledby="pick-title">
  <div class="wm-container wm-stack">
    <p class="wm-eyebrow">Where are you moving?</p>
    <h2 class="wm-h1" id="pick-title">Pick your switch</h2>
    <div class="wm-grid wm-grid-2">
      <a class="wm-card wm-direction" href="/iphone-to-android">
        <span class="wm-direction-flow"><span>iPhone</span>${icon('arrows')}<span>Android</span></span>
        <span class="wm-h2">iPhone to Android</span>
        <span class="wm-muted">Check the Windows app and the official import options for your Android phone.</span>
        <span class="wm-link-more">See how it works ${icon('chevron')}</span>
      </a>
      <a class="wm-card wm-direction" href="/android-to-iphone">
        <span class="wm-direction-flow"><span>Android</span>${icon('arrows')}<span>iPhone</span></span>
        <span class="wm-h2">Android to iPhone</span>
        <span class="wm-muted">Check the Windows app, Move to iOS and WhatsApp’s in-app transfer.</span>
        <span class="wm-link-more">See how it works ${icon('chevron')}</span>
      </a>
    </div>
  </div>
</section>

<section class="wm-section canvas" aria-labelledby="compare-title">
  <div class="wm-container wm-stack wm-prose-width">
    <h2 class="wm-h2" id="compare-title">Official WhatsApp transfer options</h2>
    <p>Stuck on a QR code or missing a backup? <a href="/whatsapp-transfer-troubleshooter">Use the WhatsApp transfer troubleshooter</a> before you retry.</p>
    <p><a href="/blog/transfer-whatsapp-android-to-iphone-after-setup">Android to iPhone</a>. Move to iOS runs during device setup. WhatsApp’s in-app transfer can run after device setup if you start it on Android before registering WhatsApp on the iPhone.</p>
    <p><a href="/blog/transfer-whatsapp-iphone-to-android-after-setup">iPhone to Android</a>. Check WhatsApp’s in-app transfer before activating WhatsApp on Android. Android Switch or Samsung Smart Switch can offer a later import on some devices. Use the same number and protect destination chats before importing.</p>
    <p>For WaMover device and installer questions, email <a href="mailto:${site.email}">${site.email}</a>.</p>
  </div>
</section>

<section class="wm-section canvas" aria-labelledby="faq-title">
  <div class="wm-container wm-stack wm-prose-width">
    <p class="wm-eyebrow">FAQ</p>
    <h2 class="wm-h1" id="faq-title">Questions people ask before switching</h2>
    ${faqHtml(faqs)}
    <p><a href="/faq">See all questions</a></p>
  </div>
</section>

<section class="wm-section hero-surface wm-final-cta" aria-labelledby="cta-title">
  <div class="wm-container wm-stack wm-center">
    <h2 class="wm-h1" id="cta-title">New phone, same chats.</h2>
    <p class="wm-lead">See installer details on the <a href="/download">Windows download page</a>.</p>
    ${downloadButtons()}
  </div>
</section>`,
};
