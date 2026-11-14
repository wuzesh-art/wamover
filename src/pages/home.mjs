import site from '../../site.config.mjs';
import { icon, downloadButtons, faqHtml, faqSchema, appSchema } from '../layout.mjs';

const faqs = [
  { q: 'Do I have to factory reset my new phone?', a: 'No. The official tools only work while the new phone is being set up for the first time, which is why people are often told to erase it. WaMover works with phones that are already set up and in use.' },
  { q: 'Which directions does WaMover support?', a: 'iPhone to Android and Android to iPhone. You pick the direction in the app before the move starts.' },
  { q: 'What do I need before I start?', a: `A ${site.app.windows.requirements} computer, a USB cable for each phone, both phones charged, and WhatsApp installed on both phones with the same phone number.` },
  { q: 'Is there a Mac version?', a: `Not yet. A Mac version is in development. Email <a href="mailto:${site.email}">${site.email}</a> and we will tell you when it is ready.` },
  { q: 'Are my chats uploaded anywhere?', a: 'The move runs on your own computer, with both phones connected by cable. Your messages are not uploaded to WaMover servers. See our <a href="/privacy">privacy policy</a> for details.' },
  { q: 'Can I do this with just my phones?', a: 'Not with WaMover. Both phones need to be plugged into a Windows computer during the move. If you only have your phones, the official WhatsApp tools are the way to go, as long as the new phone is still at its setup screen.' },
  { q: 'Is WaMover made by WhatsApp?', a: 'No. WaMover is an independent product made by GuruBox. It is not affiliated with WhatsApp LLC, Meta, Apple or Google.' },
];

export default {
  path: '/',
  priority: 1.0,
  title: 'WaMover · Move WhatsApp chats between iPhone and Android',
  ogTitle: 'Move WhatsApp chats between iPhone and Android | WaMover',
  description: 'Switching between iPhone and Android? WaMover moves your WhatsApp chat history to the new phone, in either direction, even if the new phone is already set up. Windows app.',
  schema: [appSchema(), faqSchema(faqs)],
  body: `
<section class="wm-section hero-surface wm-hero-section" aria-labelledby="hero-title">
  <div class="wm-container wm-split">
    <div class="wm-stack">
      <p class="wm-eyebrow">For Windows · Mac coming soon</p>
      <h1 class="wm-hero" id="hero-title">Move WhatsApp chats between iPhone and Android</h1>
      <p class="wm-lead">Connect both phones to your computer. Works in either direction, and you don’t have to factory reset the phone you’ve already set up.</p>
      ${downloadButtons()}
      <ul class="wm-checks wm-small">
        <li>${icon('check')}${site.app.windows.requirements}</li>
        <li>${icon('check')}iPhone → Android and Android → iPhone</li>
        <li>${icon('check')}No cloud upload</li>
      </ul>
    </div>
    <div class="wm-logo-stage">
      <img src="/assets/img/wamover-mark-332x372.png" alt="WaMover mascot: a knitted blue crab holding a chat bubble and a phone" width="332" height="372" fetchpriority="high">
    </div>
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
        <span class="wm-muted">Moving to a Samsung, Pixel, OnePlus or another Android phone. Bring your conversations with you.</span>
        <span class="wm-link-more">See how it works ${icon('chevron')}</span>
      </a>
      <a class="wm-card wm-direction" href="/android-to-iphone">
        <span class="wm-direction-flow"><span>Android</span>${icon('arrows')}<span>iPhone</span></span>
        <span class="wm-h2">Android to iPhone</span>
        <span class="wm-muted">Already set up your new iPhone and missed the Move to iOS step? You can still bring WhatsApp across.</span>
        <span class="wm-link-more">See how it works ${icon('chevron')}</span>
      </a>
    </div>
  </div>
</section>

<section class="wm-section canvas" aria-labelledby="steps-title">
  <div class="wm-container wm-stack">
    <p class="wm-eyebrow">How it works</p>
    <h2 class="wm-h1" id="steps-title">Three steps, one cable per phone</h2>
    <div class="wm-grid">
      <article class="wm-card wm-stack">
        <div class="wm-card-icon">${icon('usb')}</div>
        <h3 class="wm-h3"><span class="wm-step">1</span>&nbsp; Connect both phones</h3>
        <p class="wm-body wm-muted">Open WaMover on your Windows PC and plug in your old phone and your new phone with their USB cables.</p>
      </article>
      <article class="wm-card wm-stack">
        <div class="wm-card-icon">${icon('arrows')}</div>
        <h3 class="wm-h3"><span class="wm-step">2</span>&nbsp; Choose the direction</h3>
        <p class="wm-body wm-muted">iPhone to Android, or Android to iPhone. WaMover tells you what to tap on each phone as you go.</p>
      </article>
      <article class="wm-card wm-stack">
        <div class="wm-card-icon">${icon('chat')}</div>
        <h3 class="wm-h3"><span class="wm-step">3</span>&nbsp; Open WhatsApp on the new phone</h3>
        <p class="wm-body wm-muted">When WaMover says it’s done, open WhatsApp on the new phone and your conversations are there.</p>
      </article>
    </div>
    <p><a href="/guide">Read the full user guide</a></p>
  </div>
</section>

<section class="wm-section" aria-labelledby="compare-title">
  <div class="wm-container wm-stack">
    <p class="wm-eyebrow">Honest comparison</p>
    <h2 class="wm-h1" id="compare-title">WaMover or the official way?</h2>
    <p class="wm-lead wm-measure">If your new phone is still sitting at its very first setup screen, try WhatsApp’s free official transfer first. WaMover is for everyone who is past that point.</p>
    <div class="wm-table-wrap">
      <table class="wm-compare">
        <thead><tr><th scope="col"><span class="wm-sr">Feature</span></th><th scope="col">WaMover</th><th scope="col">Official transfer<br><span class="wm-small">Move to iOS / Transfer to Android</span></th><th scope="col">Export chat by email</th></tr></thead>
        <tbody>
          <tr><th scope="row">Works on a phone that’s already set up</th><td class="yes">${icon('check')}Yes</td><td class="no">No, the new phone must be new or factory reset</td><td class="yes">${icon('check')}Yes</td></tr>
          <tr><th scope="row">Chats show up inside WhatsApp</th><td class="yes">${icon('check')}Yes</td><td class="yes">${icon('check')}Yes</td><td class="no">No, you get text files you can read but not import</td></tr>
          <tr><th scope="row">iPhone ↔ Android, both ways</th><td class="yes">${icon('check')}Yes, one app</td><td>Yes, a different process each way</td><td>–</td></tr>
          <tr><th scope="row">Needs a computer</th><td>Yes, Windows</td><td class="yes">${icon('check')}No</td><td class="yes">${icon('check')}No</td></tr>
        </tbody>
      </table>
    </div>
    <p class="wm-small">Official requirements are set by WhatsApp, Apple and Google and change from time to time. We check them regularly; see our guide to <a href="/blog/transfer-whatsapp-android-to-iphone-after-setup">moving WhatsApp after setup</a>.</p>
  </div>
</section>

<section class="wm-section canvas" aria-labelledby="need-title">
  <div class="wm-container wm-split">
    <div class="wm-stack">
      <p class="wm-eyebrow">Before you start</p>
      <h2 class="wm-h1" id="need-title">What you’ll need</h2>
      <p class="wm-lead">Ten minutes of prep heads off most of the problems people run into.</p>
    </div>
    <ul class="wm-card wm-list-check">
      <li>${icon('laptop')}<span><strong>A Windows computer</strong><br><span class="wm-muted">${site.app.windows.requirements}, with enough free disk space for your WhatsApp data.</span></span></li>
      <li>${icon('usb')}<span><strong>Two USB cables that carry data</strong><br><span class="wm-muted">The cable that came with each phone is the safest bet. Some cheap cables only charge.</span></span></li>
      <li>${icon('phone')}<span><strong>Both phones charged and unlocked</strong><br><span class="wm-muted">Above 50% is a good rule. Keep the screens awake during the move.</span></span></li>
      <li>${icon('chat')}<span><strong>WhatsApp on both phones, same number</strong><br><span class="wm-muted">Update WhatsApp to the latest version on both phones first.</span></span></li>
    </ul>
  </div>
</section>

<section class="wm-section" aria-labelledby="trust-title">
  <div class="wm-container wm-stack">
    <h2 class="wm-h1" id="trust-title">Built for the moment you switch phones</h2>
    <div class="wm-grid">
      <div class="wm-feature">${icon('reset')}<div><h3 class="wm-h3">No factory reset</h3><p class="wm-muted">Keep the apps, photos and settings already on your new phone.</p></div></div>
      <div class="wm-feature">${icon('lock')}<div><h3 class="wm-h3">Stays on your computer</h3><p class="wm-muted">The move happens over USB on your own PC. No account, no cloud copy.</p></div></div>
      <div class="wm-feature">${icon('mail')}<div><h3 class="wm-h3">Real people answer</h3><p class="wm-muted">Stuck? Email <a href="mailto:${site.email}">${site.email}</a>. We usually reply within one business day.</p></div></div>
    </div>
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
    <p class="wm-lead">Download WaMover for Windows and bring your WhatsApp history with you.</p>
    ${downloadButtons()}
  </div>
</section>`,
};
