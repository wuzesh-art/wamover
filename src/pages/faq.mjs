import site from '../../site.config.mjs';
import { breadcrumbs, faqHtml, faqSchema, ctaBox } from '../layout.mjs';

const groups = [
  ['Official WhatsApp transfers', [
    { q: 'Do I need to factory reset my new phone?', a: 'It depends on the route. Apple’s Move to iOS runs during iPhone setup. WhatsApp documents in-app transfers in both directions before activating WhatsApp on the destination. Android Switch or Samsung Smart Switch can offer an import after setup on some devices.' },
    { q: 'Where can I check my phone’s options?', a: 'See the <a href="/blog/transfer-whatsapp-android-to-iphone-after-setup">Android-to-iPhone guide</a> or the <a href="/blog/transfer-whatsapp-iphone-to-android-after-setup">iPhone-to-Android guide</a> for requirements. Preserve existing chats before uninstalling WhatsApp or importing history.' },
    { q: 'Do I need the same phone number?', a: 'The official cross-platform transfers use the same number on both phones. If you’re changing numbers, check WhatsApp’s Change Number feature on the source phone before starting.' },
  ]],
  ['WaMover for Windows', [
    { q: 'Where can I check the installer?', a: 'The <a href="/download">download page</a> lists the current version, file size, signature status and SHA-256.' },
    { q: 'What should I check before trying WaMover?', a: `Keep the source phone and preserve the destination’s existing chats. Email <a href="mailto:${site.email}">${site.email}</a> with both device models, OS versions and the transfer direction if you have a compatibility question.` },
    { q: 'Is WaMover affiliated with WhatsApp?', a: 'WaMover is an independent product by GuruBox.' },
  ]],
];
const all = groups.flatMap((g) => g[1]);

export default {
  path: '/faq', priority: 0.8,
  title: 'WaMover FAQ: moving WhatsApp between iPhone and Android',
  description: 'Check official WhatsApp transfer options after setup, same-number requirements, and the WaMover Windows installer.',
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
