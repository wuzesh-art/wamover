import { desktopPreview, previewHead } from '../desktop-preview.mjs';
import site from '../../site.config.mjs';
import { breadcrumbs, ctaBox, faqSchema } from '../layout.mjs';

const trouble = [
  { q: 'WaMover doesn’t see my iPhone', a: 'Unlock the iPhone and look for the “Trust This Computer?” prompt, then tap Trust and enter your passcode. If you tapped “Don’t Trust” before, go to Settings › General › Transfer or Reset iPhone › Reset › Reset Location & Privacy, then plug it back in. Try a different USB port and the original Apple cable.' },
  { q: 'WaMover doesn’t see my Android phone', a: 'Unlock the phone and check that USB debugging is on in Developer options. Reconnect with a USB data cable and tap Allow when Android asks whether to allow USB debugging from your PC. File transfer mode alone does not grant USB debugging access.' },
  { q: 'The move stopped part way', a: 'Check that both screens stayed unlocked and that neither cable came loose. Check that your important data is still intact on both phones and preserve it before retrying. Contact support if any chats are missing.' },
  { q: 'My chats don’t appear in WhatsApp on the new phone', a: 'Verify the source phone’s number in WhatsApp on the destination and complete the restore steps for your direction. On Android, choose Restore when WhatsApp finds the prepared backup. Keep the source phone and its data intact, and contact support if the expected history is still missing.' },
  { q: 'Windows shows “Windows protected your PC”', a: 'Review the source, checksum and publisher information first. See the <a href="/download#installation-questions">installer checks and SmartScreen guidance</a>.' },
];

export default {
  path: '/guide', updated: '2026-12-22', priority: 0.8,
  title: 'WaMover user guide: move WhatsApp between iPhone and Android',
  description: 'Prepare both phones for WaMover on Windows, authorize USB connections, protect destination chats and check the restored history.',
  head: previewHead,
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
      <li>Keep both phones charged and have access to the source WhatsApp number so you can verify it on the destination.</li>
      <li><strong>Time:</strong> set aside some time where you won’t need either phone. Large chat histories with lots of media take longer.</li>
    </ul>
    <p>Back up any existing WhatsApp history on the destination and check what you can recover before starting the transfer, uninstalling WhatsApp or verifying the source number on the destination. A WaMover transfer replaces the destination history. The two histories cannot be merged. WaMover may ask to uninstall WhatsApp from the destination Android phone, which removes its local chats and data.</p>
    <h2 id="steps">Connecting your phones</h2>
    <ol>
      <li>Open WaMover on your PC and choose the transfer direction. Connect both phones with USB data cables and unlock them.</li>
      <li>On Android, enable Developer options if needed by tapping <em>Build number</em> seven times in Settings. The label may vary by phone. Turn on <em>USB debugging</em> in Developer options and approve the <em>Allow USB debugging?</em> prompt for your computer. Switching to <em>File transfer</em> alone does not authorize USB debugging.</li>
      <li>On iPhone, tap <em>Trust</em> when asked to trust the computer and enter your iPhone passcode.</li>
      <li>Check which phone WaMover shows as the source and destination. Keep both connected and follow the prompts for <a href="/android-to-iphone#wamover">Android to iPhone</a> or <a href="/iphone-to-android#wamover">iPhone to Android</a>.</li>
    </ol>
    <p>For example, when moving from iPhone to Android, check that the iPhone appears under <strong>From</strong> and the Android phone under <strong>To</strong>. Keep the iPhone unlocked while WaMover backs up WhatsApp.</p>
    ${desktopPreview('iphone-backup')}
    <h2 id="after">After the transfer</h2>
    <p>After WaMover finishes on the computer, finish the WhatsApp steps on the destination using the source number. Open recent and older conversations and check a few important photos, videos and voice messages. Keep the source phone intact until you’ve checked what you need. See the <a href="/faq#after-transfer">FAQ</a> if you’re unsure when the move is finished.</p>
    <h2 id="troubleshooting">Troubleshooting</h2>
    ${trouble.map((t) => `<h3>${t.q}</h3><p>${t.a}</p>`).join('')}
    <h2 id="still-stuck">Still stuck?</h2>
    <p>Email <a href="mailto:${site.email}">${site.email}</a> with your phone models, iOS/Android versions, and a screenshot of what WaMover shows. A real person reads every message.</p>
    ${ctaBox()}
  </div>
</section>`,
};
