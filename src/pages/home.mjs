import site from '../../site.config.mjs';
import { icon, downloadButtons, faqHtml, faqSchema, appSchema } from '../layout.mjs';
import { directions, highlights, sharedRows, supportPath, testedVersion, totals } from '../supported-data.mjs';

const supported = totals(directions[0].rows, 0)[0];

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
  updated: '2026-12-21',
  priority: 1.0,
  title: 'WhatsApp Transfer Between iPhone and Android | WaMover',
  description: `Transfer WhatsApp between iPhone and Android with WaMover for Windows. See ${supported} items tested in each direction, including starred messages, voice notes and reactions.`,
  head: `<style>
    .wm-root .wm-hero-section a.wm-btn[data-mac-waitlist] {
      background: none; border: 0; min-height: 36px; padding: 0;
      font-size: .9375rem; font-weight: 500; text-decoration: underline;
    }
    @media (max-width: 879px) {
      .wm-section.wm-hero-section { padding-block: 24px; }
      .wm-hero-section .wm-split, .wm-hero-section .wm-stack { gap: 16px; }
      .wm-hero-section .wm-split .wm-logo-stage { width: 128px; }
    }
  </style>`,
  schema: [appSchema(), faqSchema(faqs)],
  body: `
<section class="wm-section hero-surface wm-hero-section" aria-labelledby="hero-title">
  <div class="wm-container wm-split">
    <div class="wm-stack">
      <p class="wm-eyebrow">${testedVersion}</p>
      <h1 class="wm-hero" id="hero-title">Transfer WhatsApp Between iPhone and Android</h1>
      <p class="wm-lead">Keep starred messages, voice notes, reactions and archived chats when you switch phones.</p>
      <p>Our team tested <strong>${supported} supported items</strong> on real phones in each direction.</p>
      ${downloadButtons({ showTransfers: true })}
      <p class="wm-small">${site.app.windows.requirements} · <a href="/guide#steps">How to connect your phones</a></p>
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
