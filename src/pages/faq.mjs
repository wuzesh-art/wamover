import site from '../../site.config.mjs';
import { breadcrumbs, faqHtml, faqSchema, ctaBox } from '../layout.mjs';
import { sharedRows, supportPath, testedVersion } from '../supported-data.mjs';

const excluded = sharedRows('N').filter(row => ['channels', 'failed', 'forwarded'].includes(row.id));
const examples = new Intl.ListFormat('en-US').format(excluded.map(row => row.name.toLowerCase()));

export const androidBackupCredentials = {
  q: 'Which backup key or password does WaMover ask for?',
  a: 'For Android to iPhone, WaMover may ask for the encryption key for the local WhatsApp backup on Android. Enter 64 hexadecimal characters (0–9 and A–F). WhatsApp labels this option “Use 64-digit encryption key”. If WaMover asks for the iPhone backup password, enter the separate password set for encrypted Apple computer backups in Apple Devices or iTunes.',
};

const groups = [
  ['Official WhatsApp transfers', [
    { q: 'Do I need to factory reset my new phone?', a: 'It depends on the route. Apple’s Move to iOS runs during iPhone setup. WhatsApp documents in-app transfers in both directions before activating WhatsApp on the destination. Android Switch or Samsung Smart Switch can offer an import after setup on some devices.' },
    { q: 'Where can I check my phone’s options?', a: 'See the <a href="/blog/transfer-whatsapp-android-to-iphone-after-setup">Android-to-iPhone guide</a> or the <a href="/blog/transfer-whatsapp-iphone-to-android-after-setup">iPhone-to-Android guide</a> for requirements. Back up destination chats and check what you can recover before uninstalling WhatsApp or importing history. The in-app transfer cannot merge both chat histories.' },
    { q: 'Do I need the same phone number?', a: 'The official cross-platform transfers use the same number on both phones. If you’re changing numbers, check WhatsApp’s Change Number feature on the source phone before starting.' },
  ]],
  ['WaMover for Windows', [
    { q: 'Where can I check the installer?', a: 'The <a href="/download">download page</a> lists the current version, file size, signature status and SHA-256.' },
    { q: 'What should I check before trying WaMover?', a: `Back up the destination’s existing chats and check what you can recover before starting a transfer, uninstalling WhatsApp or verifying the source number on the destination. The incoming history replaces the destination history. If WaMover prompts you to uninstall WhatsApp on destination Android, that removes its local chats and data. Email <a href="mailto:${site.email}">${site.email}</a> with both device models, OS versions and the transfer direction if you have a compatibility question.` },
    androidBackupCredentials,
    { q: 'Can I use only a Google Drive or iCloud WhatsApp backup?', a: 'Direct cloud import is unavailable in the WaMover v0.1.0 USB workflow. If you only have a cloud backup, first restore it in WhatsApp on a compatible phone using the original number and backup account. Use Android for a Google Account backup and iPhone for an iCloud backup. Once you’ve checked the restored chats, connect that phone as the source. See the <a href="/blog/whatsapp-google-drive-icloud-backup-switch">cloud backup guide</a>.' },
    { q: 'Is WaMover affiliated with WhatsApp?', a: 'WaMover is an independent product by GuruBox.' },
  ]],
  [`What transfers with ${testedVersion}?`, [
    { q: 'Do starred messages and pins transfer together?', a: 'Stars carry over in both directions. Pinned messages, pinned chats and mute settings don’t. Note what you pinned or muted so you can set it up again.' },
    { q: 'Will I see calls in my chats and in the Calls tab?', a: 'Yes. Call entries appear in conversations and in the separate Calls tab in both directions. These entries contain call history only. They don’t include recordings.' },
    { q: 'Will my voice messages still show waveforms?', a: 'Yes. Voice messages keep their waveforms in both directions, so you can see the audio pattern as you listen.' },
    { q: 'Will archived chats stay archived?', a: 'Yes, in both directions. The Android to iPhone check also covers hidden chats and unread counts.' },
    { q: 'Which items won’t transfer?', a: `WaMover skips ${examples} in both directions. <a href="${supportPath}">Check the full list for your phones</a> before switching.` },
    { q: 'Can I merge my old chats with chats on my new phone?', a: 'No. WaMover replaces the history on the receiving phone. If you need both histories, stop and save important chats separately. Verify your backups before you continue.' },
  ]],
  ['After the transfer', [
    { q: 'What should I check when WaMover finishes?', a: 'Finish the <a href="/android-to-iphone#wamover">iPhone</a> or <a href="/iphone-to-android#wamover">Android</a> steps in WhatsApp on the destination. Verify the source phone number and complete any restore prompt for the prepared data. Open recent and older chats and sample important photos, videos and voice messages. Keep the source phone intact until you’ve checked the history you need.' },
  ], 'after-transfer'],
];
const all = groups.flatMap((g) => g[1]);

export default {
  path: '/faq', updated: '2026-12-21', priority: 0.8,
  title: 'WaMover FAQ: moving WhatsApp between iPhone and Android',
  description: 'Check official WhatsApp transfer options, destination chat protection, cloud backup limits and what to do after a WaMover transfer.',
  schema: [breadcrumbs([['/', 'Home'], ['/faq', 'FAQ']]).schema, faqSchema(all)],
  body: `
<section class="wm-section hero-surface"><div class="wm-container wm-prose-width wm-stack">
  ${breadcrumbs([['/', 'Home'], ['/faq', 'FAQ']]).html}
  <h1 class="wm-h1">Frequently asked questions</h1>
  <p class="wm-lead">Can’t find your answer? Email <a href="mailto:${site.email}">${site.email}</a>.</p>
</div></section>
<section class="wm-section"><div class="wm-container wm-prose-width wm-stack">
  ${groups.map(([title, questions, id]) => `<h2 class="wm-h2"${id ? ` id="${id}"` : ''}>${title}</h2>${faqHtml(questions)}`).join('')}
  ${ctaBox()}
</div></section>`,
};
