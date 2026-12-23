# WaMover

Move WhatsApp chats from [iPhone to Android](https://wamover.gurubox.ai/iphone-to-android) or [Android to iPhone](https://wamover.gurubox.ai/android-to-iphone) with WaMover for Windows, a desktop app by [GuruBox](https://www.gurubox.ai/).

**Already have chats on your new phone?** Back up important chats on both phones first and check that you can recover them. WaMover can replace the chat history on the destination phone and cannot merge two histories.

[Check what transfers](https://wamover.gurubox.ai/whatsapp-transfer-supported-data) · [Windows download and verification](https://wamover.gurubox.ai/download) · [Setup guide](https://wamover.gurubox.ai/guide)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/assets/img/desktop/home-dark.webp">
  <img src="public/assets/img/desktop/home-light.webp" alt="WaMover for Windows showing both transfer directions, with iPhone to Android selected">
</picture>

*Windows preview with sample data.*

## Before you start

- Have both phones, a USB data cable for each, a 64-bit Windows PC and access to your original WhatsApp number.
- If you only have a cloud backup, WaMover cannot import it directly from Google Drive or iCloud. See the [backup and restore guide](https://wamover.gurubox.ai/blog/whatsapp-google-drive-icloud-backup-switch).
- After the computer finishes, follow the prompts on the new phone. Check recent and older chats, photos and voice messages before erasing anything from the old phone.

## Downloads and help

This repository contains the source code for the [WaMover website](https://wamover.gurubox.ai/). The desktop app source code is not included. Windows installers are available on [GitHub Releases](https://github.com/wuzesh-art/wamover/releases).

The [v0.1.0 installer](https://github.com/wuzesh-art/wamover/releases/tag/v0.1.0) is unsigned. Review the [installer details and SHA-256](https://wamover.gurubox.ai/download) before opening it.

If a transfer stalls, try the [troubleshooter](https://wamover.gurubox.ai/whatsapp-transfer-troubleshooter) or [contact support](https://wamover.gurubox.ai/contact). Hide phone numbers, names and messages in screenshots. Never share verification codes, backup passwords or encryption keys.

[Privacy policy](https://wamover.gurubox.ai/privacy) · WaMover is independent of WhatsApp and Meta.

## Website development

- Zero-dependency static site: `node build.mjs` renders `src/pages/*.mjs` and `content/blog/*.md` into `dist/`.
- Deployed on Vercel (config in `vercel.json`). Installer is hosted on GitHub Releases and served via the `/download/windows` redirect.

### Commands

```bash
npm run dev     # build + preview at http://localhost:4321
npm run build   # build to dist/
```

### Where things live

| Path | What |
|---|---|
| `site.config.mjs` | Domain, support email, app version, file size, SHA-256, author byline |
| `vercel.json` | Build settings, download redirect, security & cache headers |
| `src/layout.mjs` | `<head>` (SEO, Open Graph, JSON-LD), header, footer, shared blocks |
| `src/pages/` | Home, iPhone→Android, Android→iPhone, download, guide, FAQ, about, legal |
| `content/blog/` | Articles in Markdown (see `docs/SEO-PLAYBOOK.md` for the template) |
| `public/` | Static files copied as-is: icons, OG image, CSS, JS |
| `docs/DEPLOY.md` | Deployment guide (Chinese) |
| `docs/SEO-PLAYBOOK.md` | Keyword map, writing rules, publishing plan (Chinese) |

Brand assets and design tokens come from the `wamover-design` kit (`public/assets/css/tokens.css`, `wamover-web.css`). Don't change Logo colours or use WhatsApp's logo or green.

Browser support: current Chrome, Edge, Firefox, Safari (macOS/iOS 14+), Samsung Internet. No web fonts, no frameworks, JS is optional.
