# WaMover website

Source for https://wamover.gurubox.ai — marketing site for WaMover, a Windows app that moves WhatsApp chats between iPhone and Android.

- Zero-dependency static site: `node build.mjs` renders `src/pages/*.mjs` and `content/blog/*.md` into `dist/`.
- Deployed on Vercel (config in `vercel.json`). Installer is hosted on GitHub Releases and served via the `/download/windows` redirect.

## Commands

```bash
npm run dev     # build + preview at http://localhost:4321
npm run build   # build to dist/
```

## Where things live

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
