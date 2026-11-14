import site from '../../site.config.mjs';
import { breadcrumbs, faqHtml, faqSchema, ctaBox } from '../layout.mjs';

const groups = [
  ['Before you switch', [
    { q: 'What is WaMover?', a: 'WaMover is a Windows app that moves your WhatsApp chat history from an iPhone to an Android phone, or from an Android phone to an iPhone. You connect both phones to the computer with USB cables and WaMover handles the rest.' },
    { q: 'Do I need to factory reset my new phone?', a: 'No. WhatsApp’s official transfer only works while the new phone is being set up for the first time. WaMover works with phones that are already set up.' },
    { q: 'Should I use WaMover or the official WhatsApp transfer?', a: 'If your new phone is still at its first setup screen and you’re happy with the official requirements, try the official transfer first; it’s free. WaMover is for when the new phone is already set up, or the official transfer didn’t work for you.' },
    { q: 'Do both phones need the same phone number?', a: 'Yes. WhatsApp ties your chat history to your phone number. If you’re changing numbers, use WhatsApp’s Change Number feature on the old phone before you move.' },
  ]],
  ['Using WaMover', [
    { q: 'What computer do I need?', a: `${site.app.windows.requirements}. A Mac version is in development.` },
    { q: 'Can I use WaMover from my phone?', a: 'No. WaMover is a desktop app, and both phones plug into the computer during the move. If you’re reading this on your phone, tap Download and we’ll help you send the link to your computer.' },
    { q: 'Do I need Wi-Fi or a SIM card in the new phone?', a: 'You need internet on the new phone to sign in to WhatsApp afterwards, as usual. The SIM can stay in your old phone until the move is done.' },
    { q: 'How long does it take?', a: 'It depends mostly on how much media is in your chats. A text-heavy history moves quickly; years of photos and videos take longer. Keep both phones connected until WaMover says it’s finished.' },
  ]],
  ['Privacy and safety', [
    { q: 'Are my chats uploaded to your servers?', a: 'No. The move runs on your own computer over USB. See the <a href="/privacy">privacy policy</a>.' },
    { q: 'Will my old phone be changed or erased?', a: 'No. WaMover reads from the old phone and does not erase it. We still recommend keeping it until you have checked your chats on the new phone.' },
    { q: 'Is WaMover affiliated with WhatsApp?', a: 'No. WaMover is an independent product by GuruBox, not affiliated with WhatsApp LLC, Meta, Apple or Google.' },
  ]],
];
const all = groups.flatMap((g) => g[1]);

export default {
  path: '/faq', priority: 0.8,
  title: 'WaMover FAQ: moving WhatsApp between iPhone and Android',
  description: 'Answers to common questions about moving WhatsApp between iPhone and Android with WaMover: factory resets, phone numbers, privacy, computers and more.',
  schema: [breadcrumbs([['/', 'Home'], ['/faq', 'FAQ']]).schema, faqSchema(all)],
  body: `
<section class="wm-section hero-surface"><div class="wm-container wm-prose-width wm-stack">
  ${breadcrumbs([['/', 'Home'], ['/faq', 'FAQ']]).html}
  <h1 class="wm-h1">Frequently asked questions</h1>
  <p class="wm-lead">Can’t find your answer? Email <a href="mailto:${site.email}">${site.email}</a>.</p>
</div></section>
<section class="wm-section"><div class="wm-container wm-prose-width wm-stack">
  ${groups.map(([t, f]) => `<h2 class="wm-h2">${t}</h2>${faqHtml(f)}`).join('')}
  ${ctaBox()}
</div></section>`,
};
