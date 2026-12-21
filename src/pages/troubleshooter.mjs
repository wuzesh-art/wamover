import { breadcrumbs, esc } from '../layout.mjs';
import { issues } from '../../public/assets/js/troubleshooter.js';
import { supportPath } from '../supported-data.mjs';

const path = '/whatsapp-transfer-troubleshooter';
const bc = breadcrumbs([['/', 'Home'], [path, 'Troubleshooter']]);

export default {
  path, updated: '2026-12-21', priority: 0.9,
  title: 'WhatsApp Transfer Troubleshooter: Fix Migration Problems',
  description: 'Check a stuck WhatsApp transfer, missing backup or invalid QR code. Choose your phones and account status to find the next step and protect existing chats.',
  schema: [bc.schema],
  head: '<link rel="stylesheet" href="/assets/css/troubleshooter.css?v=1"><script type="module" src="/assets/js/diagnosis-ui.js?v=2"></script>',
  body: `
<section class="wm-section hero-surface">
  <div class="wm-container wm-prose-width wm-stack">
    ${bc.html}
    <h1 class="wm-h1">WhatsApp transfer troubleshooter</h1>
    <p class="wm-lead">Find out what’s blocking your move and which chats to protect before you retry. Your choices stay on this page.</p>
    <div id="diagnosis" class="wm-card" hidden></div>
    <a href="#checks">Browse all transfer problems</a>
  </div>
</section>
<section class="wm-section">
  <div class="wm-container wm-prose-width wm-stack">
    <h2 id="checks" class="wm-h2">Before you try again</h2>
    <p>Save important chats and media on both devices. Verify what you can recover before replacing an app or verifying a number. Chat histories cannot be merged. Keep the old phone intact until you’ve checked the result.</p>
    <div class="wm-prose">
      <h3>Choose a route</h3>
      <ul>
        <li>For two phones on the same platform, check <a href="https://faq.whatsapp.com/209942271778103/">WhatsApp Chat Transfer</a> first. Have both phones and the original number ready.</li>
        <li>Switching systems? Start on the old phone before registering WhatsApp on the new one. Check the <a href="/blog/transfer-whatsapp-android-to-iphone-after-setup">Android to iPhone</a> or <a href="/blog/transfer-whatsapp-iphone-to-android-after-setup">iPhone to Android</a> instructions. WhatsApp excludes Business from these in-app routes.</li>
        <li>Without the old phone, check for a matching backup. A <a href="/blog/whatsapp-google-drive-icloud-backup-switch">Google Drive backup needs Android</a> for restore. Without a compatible phone, keep the backup and wait.</li>
      </ul>
    </div>
    <h2 class="wm-h2">Check your symptom</h2>
    ${Object.values(issues).map(([name, cause, check]) => `<details class="wm-symptom"><summary>${esc(name)}</summary><p>${esc(cause)} ${esc(check)}</p></details>`).join('')}
    <p>Missing an item after a move? <a href="${supportPath}">Check what WaMover supports in your direction</a> before retrying.</p>
    <p>Already using WaMover? Check <a href="/guide#troubleshooting">USB and restore problems on Windows</a>.</p>
  </div>
</section>`,
};
