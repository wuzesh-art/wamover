import site from '../../site.config.mjs';
import { icon, breadcrumbs, ctaBox, faqSchema } from '../layout.mjs';

const trouble = [
  { q: 'WaMover doesn’t see my iPhone', a: 'Unlock the iPhone and look for the “Trust This Computer?” prompt, then tap Trust and enter your passcode. If you tapped “Don’t Trust” before, go to Settings › General › Transfer or Reset iPhone › Reset › Reset Location & Privacy, then plug it back in. Try a different USB port and the original Apple cable.' },
  { q: 'WaMover doesn’t see my Android phone', a: 'Unlock the phone and swipe down the notification shade. If you see “Charging this device via USB”, tap it and choose File transfer. Some phones also ask you to allow access to phone data; tap Allow. Try the cable that came with the phone; many cheap cables only charge.' },
  { q: 'The move stopped part way', a: 'Check that both screens stayed unlocked and that neither cable came loose. Restart WaMover, reconnect both phones and start again. Your old phone is not changed by a failed attempt, so it’s safe to retry.' },
  { q: 'My chats don’t appear in WhatsApp on the new phone', a: 'Make sure you signed in to WhatsApp on the new phone with the same phone number as the old one. If WhatsApp was already set up on the new phone with a different number, chats will not appear. Email us with what you see and we’ll help.' },
  { q: 'Windows shows “Windows protected your PC”', a: 'Click More info, then Run anyway. It appears because WaMover is a new app and hasn’t built up a reputation with Microsoft SmartScreen yet.' },
];

export default {
  path: '/guide', priority: 0.8,
  title: 'WaMover user guide: move WhatsApp between iPhone and Android',
  description: 'Step-by-step instructions for moving WhatsApp chats with WaMover, plus fixes for the most common connection problems with iPhone and Android.',
  schema: [breadcrumbs([['/', 'Home'], ['/guide', 'User guide']]).schema, faqSchema(trouble)],
  body: `
<section class="wm-section hero-surface">
  <div class="wm-container wm-prose-width wm-stack">
    ${breadcrumbs([['/', 'Home'], ['/guide', 'User guide']]).html}
    <h1 class="wm-h1">WaMover user guide</h1>
    <p class="wm-lead">Everything you need to move WhatsApp from one phone to the other. Most moves follow the five steps below.</p>
  </div>
</section>
<section class="wm-section">
  <div class="wm-container wm-prose-width wm-prose">
    <h2 id="before">Before you start</h2>
    <ul>
      <li><strong>Computer:</strong> ${site.app.windows.requirements} with WaMover installed. <a href="/download">Download it here</a>.</li>
      <li><strong>Cables:</strong> one USB data cable for each phone.</li>
      <li><strong>Phones:</strong> both charged above 50%, both with the latest WhatsApp, both using the same phone number.</li>
      <li><strong>Time:</strong> set aside some time where you won’t need either phone. Large chat histories with lots of media take longer.</li>
    </ul>
    <h2 id="steps">Moving your chats</h2>
    <ol>
      <li><strong>Open WaMover</strong> on your PC.</li>
      <li><strong>Connect your old phone</strong> with its cable. Unlock it. On an iPhone, tap <em>Trust</em>; on Android, allow the USB connection.</li>
      <li><strong>Connect your new phone</strong> the same way.</li>
      <li><strong>Choose the direction</strong> (iPhone to Android or Android to iPhone) and start the move. WaMover shows what to tap on each phone as it goes. Keep both phones unlocked and connected.</li>
      <li><strong>Open WhatsApp on the new phone</strong> when WaMover says it’s finished, and sign in with your number if asked.</li>
    </ol>
    <aside class="wm-note"><p><strong>Keep your old phone</strong> for a few days after the move. Check that the conversations you care about most are on the new phone before you reset or sell the old one.</p></aside>
    <h2 id="troubleshooting">Troubleshooting</h2>
    ${trouble.map((t) => `<h3>${t.q}</h3><p>${t.a}</p>`).join('')}
    <h2 id="still-stuck">Still stuck?</h2>
    <p>Email <a href="mailto:${site.email}">${site.email}</a> with your phone models, iOS/Android versions, and a screenshot of what WaMover shows. A real person reads every message.</p>
    ${ctaBox()}
  </div>
</section>`,
};
