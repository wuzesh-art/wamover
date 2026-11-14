import site from '../../site.config.mjs';
import { icon, downloadButtons, faqHtml, faqSchema, breadcrumbs, appSchema } from '../layout.mjs';

function page(d) {
  const bc = breadcrumbs([['/', 'Home'], [d.path, d.crumb]]);
  const howto = {
    '@context': 'https://schema.org', '@type': 'HowTo', name: d.howtoName,
    tool: [{ '@type': 'HowToTool', name: 'WaMover for Windows' }, { '@type': 'HowToTool', name: 'USB cable for each phone' }],
    step: d.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s[0], text: s[1] })),
  };
  return {
    path: d.path, priority: 0.9, title: d.title, description: d.description,
    schema: [bc.schema, howto, faqSchema(d.faqs), appSchema()],
    body: `
<section class="wm-section hero-surface" aria-labelledby="h">
  <div class="wm-container wm-split">
    <div class="wm-stack">
      ${bc.html}
      <p class="wm-eyebrow">${d.eyebrow}</p>
      <h1 class="wm-hero wm-hero-sm" id="h">${d.h1}</h1>
      <p class="wm-lead">${d.lead}</p>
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
    <div class="wm-answer"><p class="wm-footer-h">Short answer</p><p>${d.answer}</p></div>
    <h2 class="wm-h1">${d.officialTitle}</h2>
    <div class="wm-prose">${d.official}</div>
  </div>
</section>

<section class="wm-section canvas">
  <div class="wm-container wm-stack">
    <p class="wm-eyebrow">Step by step</p>
    <h2 class="wm-h1">${d.howtoName}</h2>
    <ol class="wm-steps">
      ${d.steps.map((s, i) => `<li class="wm-card"><span class="wm-step">${i + 1}</span><div><h3 class="wm-h3">${s[0]}</h3><p class="wm-muted">${s[1]}</p></div></li>`).join('')}
    </ol>
    <p class="wm-small">Something not going to plan? The <a href="/guide#troubleshooting">troubleshooting section</a> covers the issues we see most often.</p>
  </div>
</section>

<section class="wm-section">
  <div class="wm-container wm-prose-width wm-stack">
    <h2 class="wm-h1">${d.tipsTitle}</h2>
    <ul class="wm-list-check wm-plain">${d.tips.map((t) => `<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>
  </div>
</section>

<section class="wm-section canvas">
  <div class="wm-container wm-prose-width wm-stack">
    <h2 class="wm-h1">Questions about ${d.crumb.toLowerCase().replace('iphone', 'iPhone').replace('android', 'Android')}</h2>
    ${faqHtml(d.faqs)}
  </div>
</section>

<section class="wm-section">
  <div class="wm-container wm-stack">
    <h2 class="wm-h2">Related guides</h2>
    <div class="wm-grid">${d.related.map(([h, t]) => `<a class="wm-card wm-post-card" href="${h}"><p class="wm-h3">${t}</p><span class="wm-link-more">Read guide ${icon('chevron')}</span></a>`).join('')}</div>
  </div>
</section>

<section class="wm-section hero-surface wm-final-cta">
  <div class="wm-container wm-stack wm-center">
    <h2 class="wm-h1">Ready to move your chats?</h2>
    <p class="wm-lead">${site.app.windows.requirements}. Plug in both phones and follow the prompts.</p>
    ${downloadButtons()}
  </div>
</section>`,
  };
}

export default [
  page({
    path: '/iphone-to-android', crumb: 'iPhone to Android',
    title: 'Transfer WhatsApp from iPhone to Android (even after setup)',
    description: 'Move your WhatsApp chats from an iPhone to a Samsung, Pixel or any Android phone without factory resetting it. When the official method works, when it doesn’t, and how WaMover fills the gap.',
    eyebrow: 'iPhone → Android', from: 'iPhone', to: 'Android',
    h1: 'Transfer WhatsApp from iPhone to Android, even after setup',
    lead: 'Already signed in to your new Samsung or Pixel? You don’t have to wipe it to get your WhatsApp history back. Connect both phones to your PC and WaMover moves the chats across.',
    answer: 'WhatsApp’s own iPhone-to-Android transfer is free, but WhatsApp says the Android phone should be new or factory reset for it to work. If your Android phone is already set up, a desktop tool like WaMover lets you move the chats without erasing it.',
    officialTitle: 'First, can you use the free official method?',
    official: `<p>WhatsApp has a built-in <strong>Transfer to Android</strong> option (iPhone: <em>Settings › Chats › Transfer chats to Android</em>). It’s free and it works well when the conditions line up. According to WhatsApp’s help pages, you need:</p>
      <ul><li>The same phone number on both phones.</li><li>An Android phone that is new or factory reset (WhatsApp’s troubleshooting page asks for Android 10 or later).</li><li>iOS 15.5 or later on the iPhone and the latest WhatsApp on both.</li></ul>
      <p>If your Android phone is fresh out of the box, use it. The catch is the second bullet. Most people we hear from have already set up the new phone, logged in to their apps and taken photos. Resetting means doing all of that again, and some phones only offer the WhatsApp step during the very first setup.</p>
      <p>That’s the situation WaMover is built for: <strong>the Android phone stays exactly as it is</strong>, and the move happens over USB through your computer.</p>`,
    howtoName: 'How to move WhatsApp from iPhone to Android with WaMover',
    steps: [
      ['Install WaMover on your Windows PC', `Download WaMover from this page and run the installer. You need ${site.app.windows.requirements}.`],
      ['Plug in both phones', 'Connect the iPhone and the Android phone to the computer with their USB cables. On the iPhone, tap “Trust” when it asks about this computer. On Android, allow the USB connection if prompted.'],
      ['Choose “iPhone to Android”', 'WaMover detects both phones. Select iPhone as the source and Android as the destination, then start the move.'],
      ['Follow the prompts on each phone', 'WaMover tells you when to unlock a phone or tap a confirmation. Keep both screens awake and the cables connected until it finishes.'],
      ['Open WhatsApp on Android', 'Sign in with the same phone number. Your chats from the iPhone appear in WhatsApp on the Android phone.'],
    ],
    tipsTitle: 'Before you plug in: a quick checklist',
    tips: [
      'Update WhatsApp on both phones to the latest version from the App Store and Google Play.',
      'Use the same phone number on both phones. WhatsApp chats are tied to your number.',
      'Turn off iMessage on the iPhone if you’re moving your SIM to the Android phone, so SMS from other iPhone users still reaches you.',
      'Keep the iPhone until you’ve checked that your important chats arrived. Don’t erase it on day one.',
      'Using a Samsung? Use the USB-C cable that came with the phone, or another cable you know carries data.',
    ],
    faqs: [
      { q: 'Can I move WhatsApp from iPhone to Samsung without a factory reset?', a: 'Yes, with WaMover. The official method generally needs a new or reset Android phone. WaMover works with a Samsung Galaxy that is already set up.' },
      { q: 'Will this delete anything already on my Android phone?', a: 'WaMover does not factory reset your Android phone, so your other apps, photos and settings stay put.' },
      { q: 'Does my iCloud backup move to Android?', a: 'Not directly. iCloud backups of WhatsApp can only be restored on an iPhone. That’s why the transfer has to go phone to phone, either with WhatsApp’s official tool or with WaMover.' },
      { q: 'Does it work with Google Pixel, OnePlus, Xiaomi and Motorola?', a: 'WaMover is designed for Android phones in general, not one brand. If your phone has trouble connecting, email us the model and Android version and we’ll help.' },
    ],
    related: [
      ['/blog/transfer-whatsapp-iphone-to-android-after-setup', 'Switching to Samsung or Pixel: moving WhatsApp after the phone is set up'],
      ['/blog/whatsapp-google-drive-icloud-backup-switch', 'Why your iCloud backup won’t restore on Android (and what does work)'],
      ['/guide', 'WaMover user guide and troubleshooting'],
    ],
  }),
  page({
    path: '/android-to-iphone', crumb: 'Android to iPhone',
    title: 'Transfer WhatsApp from Android to iPhone without a reset',
    description: 'Missed the Move to iOS step when setting up your iPhone? Move your WhatsApp chats from Android to iPhone without erasing it. Here’s when the official way works and when you need WaMover.',
    eyebrow: 'Android → iPhone', from: 'Android', to: 'iPhone',
    h1: 'Transfer WhatsApp from Android to iPhone without a reset',
    lead: 'Set up your iPhone and only then realised WhatsApp didn’t come along? Plug both phones into your PC and WaMover moves the chats, no erase required.',
    answer: 'Apple’s Move to iOS app can bring WhatsApp across for free, but only while the iPhone is being set up for the first time. Once setup is finished, the only official route is to erase the iPhone and start over. WaMover moves the chats to an iPhone that’s already set up.',
    officialTitle: 'Why Move to iOS often isn’t an option',
    official: `<p>The official route uses Apple’s <strong>Move to iOS</strong> app on Android. During the iPhone’s first setup you choose <em>Move data from Android</em>, enter a code, and tick WhatsApp. It’s free, and when it works, it’s great. The requirements, per WhatsApp and Apple:</p>
      <ul><li>The iPhone must be <strong>new or factory reset</strong>. The option only appears during setup.</li><li>iOS 15.5 or later on the iPhone, Android 5 or later on the old phone.</li><li>The same phone number and the latest WhatsApp on both phones.</li><li>Both phones plugged in and on the same Wi-Fi network.</li></ul>
      <p>The problem is timing. Plenty of people set up the iPhone in the store, restore an iCloud backup from a work phone, or simply skip the step because they’re in a hurry. After that, the only way back to the Move to iOS screen is <em>Erase All Content and Settings</em>.</p>
      <p>WaMover skips that trade-off: <strong>the iPhone keeps everything it already has</strong>, and the chats come across over USB through your computer.</p>`,
    howtoName: 'How to move WhatsApp from Android to iPhone with WaMover',
    steps: [
      ['Install WaMover on your Windows PC', `Download WaMover from this page and run the installer. You need ${site.app.windows.requirements}. The installer includes the Apple device drivers Windows needs to talk to your iPhone.`],
      ['Plug in both phones', 'Connect the Android phone and the iPhone with their USB cables. Tap “Trust” on the iPhone and allow the USB connection on Android if asked.'],
      ['Choose “Android to iPhone”', 'Select Android as the source and iPhone as the destination, then start the move.'],
      ['Follow the prompts on each phone', 'WaMover tells you when to unlock a phone or confirm something. Keep both screens awake and the cables in until it says it’s done.'],
      ['Open WhatsApp on the iPhone', 'Sign in with the same phone number. Your Android chats appear in WhatsApp on the iPhone.'],
    ],
    tipsTitle: 'Before you plug in: a quick checklist',
    tips: [
      'Update WhatsApp on both phones to the latest version.',
      'Keep the same phone number. If you changed numbers, use WhatsApp’s Change Number feature on the Android phone first.',
      'Unlock the iPhone and tap “Trust This Computer” when asked. If you tapped “Don’t Trust” by mistake, unplug and plug it back in.',
      'Charge both phones above 50% and keep them plugged in.',
      'Keep your Android phone until you’ve checked your important chats on the iPhone.',
    ],
    faqs: [
      { q: 'Can I use Move to iOS after my iPhone is set up?', a: 'No. Move to iOS only works during the iPhone’s initial setup. To use it later, you have to erase the iPhone. WaMover works without erasing it.' },
      { q: 'Can I restore my Google Drive WhatsApp backup on an iPhone?', a: 'No. WhatsApp backups on Google Drive can only be restored on Android, and iCloud backups only on iPhone. Moving between the two has to go phone to phone.' },
      { q: 'Why doesn’t WhatsApp show up in Move to iOS?', a: 'Usually because WhatsApp is out of date on one phone, the iPhone is already set up, or the phones are on different networks. Our <a href="/blog/move-to-ios-whatsapp-not-showing">step-by-step fix guide</a> walks through each cause.' },
      { q: 'Does it work with the latest iPhone models?', a: `WaMover is built for current iPhone models and iOS versions. Keep iOS up to date for the smoothest connection, and if your iPhone won’t connect, email <a href="mailto:${site.email}">${site.email}</a> with the model and iOS version.` },
    ],
    related: [
      ['/blog/transfer-whatsapp-android-to-iphone-after-setup', 'Already set up your iPhone? How to move WhatsApp from Android without a reset'],
      ['/blog/move-to-ios-whatsapp-not-showing', 'Move to iOS not showing WhatsApp? Here’s why, and what to do'],
      ['/blog/whatsapp-google-drive-icloud-backup-switch', 'Why your Google Drive backup won’t restore on iPhone'],
    ],
  }),
];
