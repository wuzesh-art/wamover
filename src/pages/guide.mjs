import site from '../../site.config.mjs';
import { breadcrumbs, ctaBox, faqSchema } from '../layout.mjs';

const trouble = [
  { q: 'WaMover doesn’t see my iPhone', a: 'Unlock the iPhone and look for the “Trust This Computer?” prompt, then tap Trust and enter your passcode. If you tapped “Don’t Trust” before, go to Settings › General › Transfer or Reset iPhone › Reset › Reset Location & Privacy, then plug it back in. Try a different USB port and the original Apple cable.' },
  { q: 'WaMover doesn’t see my Android phone', a: 'Unlock the phone and swipe down the notification shade. If you see “Charging this device via USB”, tap it and choose File transfer. Some phones also ask you to allow access to phone data; tap Allow. Try the cable that came with the phone; many cheap cables only charge.' },
  { q: 'The move stopped part way', a: 'Check that both screens stayed unlocked and that neither cable came loose. Check that your important data is still intact on both phones and preserve it before retrying. Contact support if any chats are missing.' },
  { q: 'My chats don’t appear in WhatsApp on the new phone', a: 'Make sure you signed in to WhatsApp on the new phone with the same phone number as the old one. If WhatsApp was already set up on the new phone with a different number, chats will not appear. Email us with what you see and we’ll help.' },
  { q: 'Windows shows “Windows protected your PC”', a: 'Review the source, checksum and publisher information first. See the <a href="/download#installation-questions">installer checks and SmartScreen guidance</a>.' },
];

export default {
  path: '/guide', priority: 0.8,
  title: 'WaMover user guide: move WhatsApp between iPhone and Android',
  description: 'Prepare an iPhone and Android phone for WaMover on Windows, troubleshoot USB connections, and check installer warnings.',
  schema: [breadcrumbs([['/', 'Home'], ['/guide', 'User guide']]).schema, faqSchema(trouble)],
  body: `
<section class="wm-section hero-surface">
  <div class="wm-container wm-prose-width wm-stack">
    ${breadcrumbs([['/', 'Home'], ['/guide', 'User guide']]).html}
    <h1 class="wm-h1">WaMover user guide</h1>
    <p class="wm-lead">Prepare your phones and check USB connections before trying WaMover.</p>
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
    <p>Preserve important data and WhatsApp history on both phones before trying a transfer. If WhatsApp is already active on the destination, ask support about your device combination before starting.</p>
    <h2 id="steps">Connecting your phones</h2>
    <ol>
      <li><strong>Open WaMover</strong> on your PC.</li>
      <li><strong>Connect your old phone</strong> with its cable. Unlock it. On an iPhone, tap <em>Trust</em>; on Android, allow the USB connection.</li>
      <li><strong>Connect your new phone</strong> the same way.</li>
      <li><strong>Review the prompts</strong> on the PC and phones. If the app asks to remove data or re-register WhatsApp, check your backups and preserve existing chats first.</li>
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
