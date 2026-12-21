import site from '../../site.config.mjs';
import { breadcrumbs, icon } from '../layout.mjs';

const simple = (path, crumb, title, description, inner, opts = {}) => ({
  path, title, description, updated: opts.updated, priority: opts.priority ?? 0.3, noindex: opts.noindex,
  schema: [breadcrumbs([['/', 'Home'], [path, crumb]]).schema],
  body: `<section class="wm-section hero-surface"><div class="wm-container wm-prose-width wm-stack">
    ${breadcrumbs([['/', 'Home'], [path, crumb]]).html}
    <h1 class="wm-h1">${crumb}</h1>${opts.lead ? `<p class="wm-lead">${opts.lead}</p>` : ''}
  </div></section>
  <section class="wm-section"><div class="wm-container wm-prose-width wm-prose">${inner}</div></section>`,
});

const legalUpdated = '2026-11-14';
const UPDATED = new Date(legalUpdated).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export default [
  simple('/about', 'About WaMover', 'About WaMover', 'Why we built WaMover, a Windows app for moving WhatsApp chats between iPhone and Android, and who is behind it.', `
    <p>WaMover started with a simple, very common problem: someone buys a new phone, sets it up, and only then finds out that their WhatsApp history didn’t come with them. Some setup-based transfer methods require erasing the destination, so it’s worth checking which official routes your phones offer.</p>
    <p>We built WaMover for people exploring a Windows-based WhatsApp transfer. Check the official options for your phones and ask us about device compatibility before trying the app.</p>
    <h2>What we care about</h2>
    <ul>
      <li><strong>Straight answers.</strong> If the free official method fits your situation, we’ll tell you so.</li>
      <li><strong>Real support.</strong> Every email to <a href="mailto:${site.email}">${site.email}</a> is read by a person.</li>
    </ul>
    <h2>Who we are</h2>
    <p>WaMover is made by ${site.company}. We’re a small team that builds focused, practical software tools.</p>
    <p>WaMover is an independent product and is not affiliated with WhatsApp LLC, Meta, Apple or Google.</p>`, { updated: '2026-12-02', priority: 0.4, lead: 'New phone, same chats.' }),

  simple('/contact', 'Contact support', 'Contact WaMover support', `Get help with WaMover. Email ${site.email} and a real person will reply.`, `
    <div class="wm-card wm-contact-card">
      <div class="wm-card-icon">${icon('mail')}</div>
      <div><p class="wm-h2"><a href="mailto:${site.email}">${site.email}</a></p></div>
    </div>
    <h2>Help us help you faster</h2>
    <p>Please include:</p>
    <ul>
      <li>Which direction you’re moving (iPhone to Android, or Android to iPhone).</li>
      <li>Both phone models and their iOS / Android versions.</li>
      <li>Your Windows version and the WaMover version (shown in the app).</li>
      <li>A screenshot of any error message.</li>
    </ul>
    <p>Many common problems are already covered in the <a href="/guide#troubleshooting">troubleshooting guide</a> and the <a href="/faq">FAQ</a>.</p>`, { updated: '2026-12-02', priority: 0.4 }),

  simple('/privacy', 'Privacy policy', 'Privacy policy', 'How WaMover and wamover.gurubox.ai handle your data.', `
    <p class="wm-small">Last updated: ${UPDATED}</p>
    <p>This policy explains how ${site.company} (“we”) handles information in connection with the WaMover desktop app and this website. If you have questions, email <a href="mailto:${site.email}">${site.email}</a>.</p>
    <h2>The WaMover app</h2>
    <p>WaMover moves WhatsApp data between two phones that are connected to your computer. That data is processed locally on your computer. We do not upload, store or have access to your messages, media or contacts.</p>
    <p>Any temporary files WaMover creates during a move are stored on your computer.</p>
    <h2>This website</h2>
    <p>This website does not use advertising or tracking cookies. Our hosting provider (Vercel) processes standard technical data such as IP address and browser type to deliver pages and protect against abuse. If we enable privacy-friendly, cookie-free visit statistics, they are aggregated and do not identify you.</p>
    <h2>When you email us</h2>
    <p>If you contact support, we receive your email address and whatever you include in your message. We use it only to help you and keep it for as long as needed to do so.</p>
    <h2>Your rights</h2>
    <p>Depending on where you live (for example under the EU/UK GDPR or California law), you may have the right to access, correct or delete personal data we hold about you. Email us and we’ll respond within the time required by law.</p>
    <h2>Children</h2>
    <p>WaMover is not directed at children under 13 (or under 16 in the EEA).</p>
    <h2>Changes</h2>
    <p>If we change this policy, we’ll update the date at the top of this page.</p>`, { updated: legalUpdated }),

  simple('/terms', 'Terms of use', 'Terms of use', 'Terms for using WaMover and wamover.gurubox.ai.', `
    <p class="wm-small">Last updated: ${UPDATED}</p>
    <p>By downloading or using WaMover you agree to these terms.</p>
    <h2>Using WaMover</h2>
    <p>WaMover is licensed, not sold, for your personal use to move your own WhatsApp data between your own devices. Please don’t use it to access data that isn’t yours.</p>
    <h2>Back up first</h2>
    <p>Phones, operating systems and WhatsApp change often. We work hard to make WaMover reliable, but we recommend keeping your old phone and its data until you’ve confirmed your chats on the new phone.</p>
    <h2>No warranty</h2>
    <p>WaMover is provided “as is”. To the extent permitted by law, ${site.company} is not liable for indirect or consequential losses, including loss of data. Nothing in these terms limits rights you have under consumer protection laws that cannot be excluded.</p>
    <h2>Trademarks</h2>
    <p>WhatsApp is a trademark of WhatsApp LLC. iPhone is a trademark of Apple Inc. Android is a trademark of Google LLC. WaMover is not affiliated with, endorsed by, or sponsored by these companies.</p>
    <h2>Contact</h2>
    <p><a href="mailto:${site.email}">${site.email}</a></p>`, { updated: legalUpdated }),

  {
    path: '/404', file: '404.html', noindex: true, title: 'Page not found', description: 'This page could not be found.',
    body: `<section class="wm-section hero-surface"><div class="wm-container wm-stack wm-center wm-prose-width">
      <p class="wm-eyebrow">404</p><h1 class="wm-h1">We couldn’t find that page</h1>
      <p class="wm-lead">It may have moved. These are the pages people usually look for:</p>
      <div class="wm-actions wm-center-actions"><a class="wm-btn" href="/">Home</a><a class="wm-btn secondary" href="/download">Download</a><a class="wm-btn secondary" href="/blog">Guides</a></div>
    </div></section>`,
  },
];
