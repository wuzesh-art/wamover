import site from '../../site.config.mjs';
import { icon, downloadButtons, faqHtml, faqSchema, breadcrumbs, appSchema } from '../layout.mjs';
import { androidBackupCredentials } from './faq.mjs';
import { directions, highlights, supportPath, testedVersion, totals } from '../supported-data.mjs';

const connect = 'Connect and unlock both phones. Enable USB debugging in Android Developer options and approve this PC on the phone. File transfer mode alone is insufficient. Trust the computer on iPhone and enter its passcode if prompted.';

function page(d) {
  const bc = breadcrumbs([['/', 'Home'], [d.path, d.crumb]]);
  const { id, rows } = directions.find(direction => '/' + direction.id === d.path);
  const features = highlights(rows, d.features);
  const limit = rows.find(row => row.id === d.limit);
  const faq = {
    q: 'What should I check before trying WaMover?',
    a: `Back up any chats already on the destination and check what you can recover. A transfer replaces the destination history rather than combining the two. For compatibility questions, email <a href="mailto:${site.email}">${site.email}</a> with both models, OS versions and whether WhatsApp is already active on the destination.`,
  };
  const questions = [...d.questions, faq];
  return {
    path: d.path, updated: d.updated, priority: 0.9, title: d.title, description: d.description,
    schema: [bc.schema, faqSchema(questions), appSchema()],
    body: `
<section class="wm-section hero-surface" aria-labelledby="h">
  <div class="wm-container wm-split">
    <div class="wm-stack">
      ${bc.html}
      <h1 class="wm-hero wm-hero-sm" id="h">${d.title}</h1>
      <p class="wm-lead">${d.description}</p>
      ${downloadButtons()}
    </div>
    <div class="wm-direction-art" aria-hidden="true">
      <div class="wm-phone"><span>${d.from}</span>${icon('chat')}</div>
      <div class="wm-direction-arrow">${icon('arrows')}<span>WaMover</span></div>
      <div class="wm-phone wm-phone-new"><span>${d.to}</span>${icon('chat')}</div>
    </div>
  </div>
</section>

<section class="wm-section">
  <div class="wm-container wm-prose-width wm-stack">
    <h2 class="wm-h2" id="official">Official WhatsApp transfer options</h2>
    <div class="wm-prose">${d.official}
      <p>Unsure which step applies? <a href="/whatsapp-transfer-troubleshooter">Check your transfer options</a> before changing either phone.</p>
    </div>
    <h2 class="wm-h2" id="wamover">Transfer with WaMover for Windows</h2>
    <div class="wm-prose">
      <p>Our team checked ${totals(rows, 0)[0]} supported items on real phones with ${testedVersion}. Here are a few details to look for on your new phone.</p>
      <ul>${features.map(row => `<li><strong>${row.name}</strong>${row.notes[0] ? `<br>${row.notes[0]}` : ''}</li>`).join('')}</ul>
      <p>${limit.notes[0]} <a href="${supportPath}#${id}">Compare all ${d.crumb} items</a>.</p>
      <p>Consider WaMover ${site.app.version} if you have both phones with the original chats on the ${d.from}, a ${site.app.windows.requirements} PC and two USB data cables. You’ll need access to the original number. WaMover works with local device data and cannot retrieve a Google Drive or iCloud backup.</p>
      <p>Before you start, back up any chats already on the destination and check what you can recover. The incoming history replaces the destination history. The two histories cannot be merged. Use the <a href="/guide#steps">connection guide</a> to authorize USB debugging on Android and trust the computer on iPhone.</p>
      ${d.steps}
      <p>After the computer task finishes, <a href="/guide#after">check the restored chats and media on the destination phone</a>. Open old and recent conversations and play a voice message and a video before wiping or giving away the source phone.</p>
    </div>
  </div>
</section>

<section class="wm-section canvas">
  <div class="wm-container wm-prose-width wm-stack">
    <h2 class="wm-h2">Questions before you switch</h2>
    ${faqHtml(questions)}
  </div>
</section>
<section class="wm-section">
  <div class="wm-container wm-prose-width wm-stack">
    <h2 class="wm-h2">Related guides</h2>
    <ul>${d.related.map(([url, title]) => `<li><a href="${url}">${title}</a></li>`).join('')}</ul>
  </div>
</section>`,
  };
}

export default [
  page({
    path: '/iphone-to-android', crumb: 'iPhone to Android',
    updated: '2026-12-21',
    title: 'WaMover for WhatsApp transfers from iPhone to Android',
    description: 'Explore WaMover for Windows when moving WhatsApp from iPhone to Android. Check device and chat-history questions before trying it.',
    from: 'iPhone', to: 'Android',
    features: ['calls', 'ticks', 'receipts'], limit: 'labels',
    steps: `<ol>
      <li>Choose <strong>iPhone to Android</strong> in WaMover. ${connect} Confirm the iPhone is the source.</li>
      <li>Before confirming any prompt to uninstall WhatsApp on the Android phone, make sure its existing chats and data are backed up. Uninstalling removes the local WhatsApp history.</li>
      <li>When WaMover tells you to continue on Android, install WhatsApp from Google Play if prompted. Open it, verify the same number you used on the iPhone and choose <strong>Restore from backup</strong> when WhatsApp finds the prepared backup. Wait for the restore to finish, then tap <strong>Next</strong>.</li>
    </ol>`,
    official: `<p>Back up any existing Android chats before uninstalling WhatsApp or importing history. WhatsApp’s in-app transfer runs before activation on Android. If WhatsApp is already active on Android, the official in-app route requires uninstalling it first. The two histories cannot be merged. Use the same phone number.</p>
      <p>For <a href="https://faq.whatsapp.com/1295296267926284/?helpref=hc_fnav">WhatsApp’s Wi-Fi transfer</a>, prepare the chats on iPhone first. With Android 6 or later and current apps, verify the number on Android when prompted and scan its code with the iPhone.</p>
      <p>For <a href="https://support.google.com/android/answer/14669513?co=GENIE.Platform%3DiOS&amp;hl=en">Google’s cable route</a>, keep WhatsApp closed on Android until the copy finishes. During setup, choose to copy from iPhone. After setup, check Android Switch, or Smart Switch on Samsung, for a remaining import option.</p>
      <p>See <a href="/blog/transfer-whatsapp-iphone-to-android-after-setup">the iPhone-to-Android after-setup guide</a> for the official steps and troubleshooting.</p>`,
    questions: [{ q: 'Will I need to reset Android for the official transfer?', a: 'Check WhatsApp’s in-app transfer first. For the Android Switch or Samsung Smart Switch cable route, a reset depends on the device and its setup history.' }],
    related: [
      ['/blog/whatsapp-google-drive-icloud-backup-switch', 'What happens to iCloud and Google Drive backups when you switch'],
      ['/blog', 'All WhatsApp transfer guides'],
    ],
  }),
  page({
    path: '/android-to-iphone', crumb: 'Android to iPhone',
    updated: '2026-12-21',
    title: 'WaMover for WhatsApp transfers from Android to iPhone',
    description: 'Explore WaMover for Windows when moving WhatsApp from Android to iPhone. Check device and chat-history questions before trying it.',
    from: 'Android', to: 'iPhone',
    features: ['quoted', 'media-gallery', 'archived'], limit: 'merge',
    steps: `<ol>
      <li>Choose <strong>Android to iPhone</strong> in WaMover. ${connect} Confirm Android is the source.</li>
      <li>Follow WaMover’s prompts to prepare the local WhatsApp backup on Android. If asked for its <strong>WhatsApp backup key</strong>, enter 64 hexadecimal characters (0–9 and A–F). WhatsApp labels this option “Use 64-digit encryption key”.</li>
      <li>If WaMover asks for the <strong>iPhone backup password</strong>, use the password set for the iPhone’s encrypted computer backups in Apple Devices or iTunes. This password and the Android WhatsApp backup key are separate credentials.</li>
      <li>Keep the iPhone connected while WaMover restores the data. After the iPhone restarts and WaMover reports that the data was restored, open WhatsApp on the iPhone. Make sure you’ve preserved the iPhone chats you need before verifying the same number you used on Android.</li>
    </ol>`,
    official: `<p>Back up any existing iPhone chats before uninstalling WhatsApp or registering again. WhatsApp’s in-app transfer starts on Android before registration on iPhone. If WhatsApp is already active on your iPhone, the official in-app route requires uninstalling it first. The two histories cannot be merged.</p>
      <p>Already using your iPhone for calls and photos? Check <a href="https://faq.whatsapp.com/686469079565350/">WhatsApp’s Wi-Fi transfer</a> with current apps, Android 10 or later and iOS 15.5 or later. Prepare chats on Android, then verify the same number on iPhone and scan the Android code inside WhatsApp.</p>
      <p><a href="https://support.apple.com/en-us/118670">Apple’s Move to iOS</a> can include WhatsApp during iPhone setup. Returning to setup erases a configured iPhone. Check what you can recover first.</p>
      <p>See <a href="/blog/transfer-whatsapp-android-to-iphone-after-setup">the Android-to-iPhone after-setup guide</a> for the official options and requirements.</p>`,
    questions: [
      androidBackupCredentials,
      { q: 'Can iPhone restore a Google Drive WhatsApp backup?', a: 'WhatsApp on iPhone cannot restore a Google backup directly. Restore it on a compatible Android phone first, then use that phone as the source.' },
    ],
    related: [
      ['/blog/move-to-ios-whatsapp-not-showing', 'Troubleshoot WhatsApp in Move to iOS'],
      ['/blog/transfer-data-android-to-iphone-after-setup', 'Move contacts, files and photos after iPhone setup'],
      ['/blog/whatsapp-google-drive-icloud-backup-switch', 'Restore a Google Drive WhatsApp backup before switching'],
    ],
  }),
];
