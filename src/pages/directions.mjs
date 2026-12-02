import site from '../../site.config.mjs';
import { icon, downloadButtons, faqHtml, faqSchema, breadcrumbs, appSchema } from '../layout.mjs';

function page(d) {
  const bc = breadcrumbs([['/', 'Home'], [d.path, d.crumb]]);
  const faq = {
    q: 'What should I check before trying WaMover?',
    a: `Keep the source phone and preserve any existing chats on the destination. For compatibility questions, email <a href="mailto:${site.email}">${site.email}</a> with both models, OS versions and whether WhatsApp is already active on the destination.`,
  };
  return {
    path: d.path, priority: 0.9, title: d.title, description: d.description,
    schema: [bc.schema, faqSchema([d.faq, faq]), appSchema()],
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
    <h2 class="wm-h2">Before you try WaMover</h2>
    <p>WaMover is a Windows download for people exploring a computer-based WhatsApp transfer with both phones available. Check device compatibility and what happens to existing chats before starting. See the <a href="/download">installer details</a> and <a href="/guide">WaMover user guide</a>.</p>
    <h2 class="wm-h2">Check the official route for your phones</h2>
    <div class="wm-prose">${d.official}</div>
  </div>
</section>

<section class="wm-section canvas">
  <div class="wm-container wm-prose-width wm-stack">
    <h2 class="wm-h2">Questions before you switch</h2>
    ${faqHtml([d.faq, faq])}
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
    title: 'WaMover for WhatsApp transfers from iPhone to Android',
    description: 'Explore WaMover for Windows when moving WhatsApp from iPhone to Android. Check device and chat-history questions before trying it.',
    from: 'iPhone', to: 'Android',
    official: `<p>WhatsApp documents a separate in-app transfer before activation on Android. Google documents cable transfer during setup and a later WhatsApp import on some devices. The options depend on how Android was set up and on the device. Check Android Switch, or Smart Switch on Samsung. Use the same number and protect new Android chats before importing because they can be overwritten.</p>
      <p>See <a href="/blog/transfer-whatsapp-iphone-to-android-after-setup">the iPhone-to-Android after-setup guide</a> for the official steps and troubleshooting.</p>`,
    faq: { q: 'Will I need to reset Android for the official transfer?', a: 'Check WhatsApp’s in-app transfer first. For the Android Switch or Samsung Smart Switch cable route, a reset depends on the device and its setup history.' },
    related: [
      ['/blog/whatsapp-google-drive-icloud-backup-switch', 'What happens to iCloud and Google Drive backups when you switch'],
      ['/blog', 'All WhatsApp transfer guides'],
    ],
  }),
  page({
    path: '/android-to-iphone', crumb: 'Android to iPhone',
    title: 'WaMover for WhatsApp transfers from Android to iPhone',
    description: 'Explore WaMover for Windows when moving WhatsApp from Android to iPhone. Check device and chat-history questions before trying it.',
    from: 'Android', to: 'iPhone',
    official: `<p>Apple’s Move to iOS copies WhatsApp during iPhone setup. WhatsApp also documents an in-app transfer that starts on Android before registering WhatsApp on iPhone. If WhatsApp is active on your iPhone, preserve those chats before removing the app because the in-app transfer cannot merge the histories.</p>
      <p>See <a href="/blog/transfer-whatsapp-android-to-iphone-after-setup">the Android-to-iPhone after-setup guide</a> for the official options and requirements.</p>`,
    faq: { q: 'Can iPhone restore a Google Drive WhatsApp backup?', a: 'WhatsApp on iPhone cannot restore a Google backup directly. Restore it on a compatible Android phone first, then use that phone as the source.' },
    related: [
      ['/blog/move-to-ios-whatsapp-not-showing', 'Troubleshoot WhatsApp in Move to iOS'],
      ['/blog/whatsapp-google-drive-icloud-backup-switch', 'Restore a Google Drive WhatsApp backup before switching'],
    ],
  }),
];
