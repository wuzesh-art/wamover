// The desktop gallery renders WaMover components with sample devices and progress.
const screens = {
  home: {
    title: 'Choose a transfer direction',
    alt: 'WaMover for Windows with iPhone to Android selected beside the Android to iPhone option.',
  },
  'iphone-backup': {
    title: 'Back up WhatsApp on iPhone',
    alt: 'WaMover shows a trusted iPhone as the source and an authorized Android phone as the destination during backup.',
  },
  'copy-to-android': {
    title: 'Copy chats to Android',
    alt: 'WaMover copies chats and media from the PC to Android before the final restore in WhatsApp.',
  },
  'restore-iphone': {
    title: 'Restore chats to iPhone',
    alt: 'WaMover shows the restore in progress on the destination iPhone, with Android as the source.',
  },
};

export const previewHead = `<link rel="stylesheet" href="/assets/css/desktop-preview.css">
<script src="/assets/js/desktop-preview.js" defer></script>`;

export function desktopPreview(scene) {
  const { title, alt } = screens[scene];
  const file = '/assets/img/desktop/' + scene;
  const priority = scene === 'iphone-backup' ? 'loading="lazy"' : 'fetchpriority="high"';
  return `<figure class="wm-preview">
    <a href="${file}-light.webp" class="wm-preview-link" aria-label="Enlarge screenshot: ${title}" target="_blank" rel="noopener">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="${file}-dark.webp" type="image/webp">
        <img src="${file}-light.webp" width="2560" height="1600" alt="${alt}" ${priority} decoding="async">
      </picture>
      <span class="wm-preview-expand" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>
      </span>
    </a>
    <figcaption><strong>${title}</strong> <span>Windows preview with sample data</span></figcaption>
  </figure>`;
}
