# WaMover 网站部署手册（GitHub + Vercel）

目标：本地目录 `D:\tools_project\wamover` → GitHub 仓库 `wamover` → Vercel 项目 `wamover` → 域名 `https://wamover.gurubox.ai`。
桌面端安装包（253 MB）放在 **GitHub Releases**，网站下载按钮通过 `/download/windows` 跳转过去。

> 为什么安装包不放进网站代码里：GitHub 普通仓库单文件上限 100 MB，Vercel 也不适合托管大文件。GitHub Releases 单文件可到 2 GB，免费且有全球 CDN。

---

## 0. 准备

- 安装 [Git for Windows](https://git-scm.com/download/win) 和 [Node.js 20 LTS](https://nodejs.org/)（只用于本地预览，网站本身没有任何 npm 依赖）。
- 一个 GitHub 账号、一个 Vercel 账号（用 GitHub 登录即可）。
- 能修改 `gurubox.ai` 的 DNS 解析（在你的域名服务商 / Cloudflare 后台）。

## 1. 放代码到本地目录

把收到的 `wamover-site.zip` 解压，让 `D:\tools_project\wamover` 下直接就是 `build.mjs`、`vercel.json`、`src\` 等文件（不要多套一层文件夹）。

本地预览：

```powershell
cd D:\tools_project\wamover
npm run dev
```

浏览器打开 http://localhost:4321 。手机预览：电脑和手机连同一 Wi-Fi，用 `http://电脑IP:4321` 打开。

## 2. 创建 GitHub 仓库并推送

1. 打开 https://github.com/new ，Repository name 填 `wamover`。
2. **建议选 Public**。原因：GitHub Releases 的下载链接只有公开仓库才能被普通用户访问。网站代码公开没有风险（里面没有密钥）。
   - 如果坚持要私有仓库：另建一个公开仓库（例如 `wamover-download`）专门放安装包，并把第 4 步 `vercel.json` 里的仓库名改成它。
3. 不要勾选 “Add a README”，直接 Create。
4. 在本地执行（把 `wuzesh-art` 换掉）：

```powershell
cd D:\tools_project\wamover
git init
git add .
git commit -m "WaMover website v1"
git branch -M main
git remote add origin https://github.com/wuzesh-art/wamover.git
git push -u origin main
```

## 3. 上传桌面端安装包到 GitHub Releases

1. 先把安装包**重命名为固定文件名**：`WaMover-Setup-x64.exe`
   （原文件名 `WaMover_0.1.0_x64-setup-with-amds.exe`，压缩包名里还带 `internal`，不适合直接给用户看。以后每个版本都用同一个文件名，网站链接就永远不用改。）
2. 打开 `https://github.com/wuzesh-art/wamover/releases/new`
3. Tag 填 `v0.1.0`，标题 `WaMover 0.1.0`，说明里写更新内容。
4. 把 `WaMover-Setup-x64.exe` 拖进附件区，点 **Publish release**。
5. 验证：浏览器打开下面地址应直接开始下载
   `https://github.com/wuzesh-art/wamover/releases/latest/download/WaMover-Setup-x64.exe`

## 4. 修改下载跳转地址

打开 `vercel.json`，把 `YOUR_GITHUB_USERNAME` 换成你的 GitHub 用户名，提交：

```powershell
git add vercel.json
git commit -m "Set download URL"
git push
```

## 5. 在 Vercel 导入项目

1. 打开 https://vercel.com/new ，选择 GitHub 里的 `wamover` 仓库，点 Import。
2. Project Name 填 `wamover`。
3. Framework Preset 选 **Other**。Build Command、Output Directory 不用填（`vercel.json` 已经写好：`node build.mjs` → `dist`）。
4. 点 Deploy。完成后会得到 `https://wamover.vercel.app`。

> 计费提醒：Vercel 免费版（Hobby）条款只允许**非商业用途**。WaMover 是商业产品，正式运营建议升级 Pro（约 $20/月/人）。如果预算非常紧，同样的代码也能零修改部署到 Cloudflare Pages（免费版允许商业使用），需要时告诉我。

## 6. 绑定域名 wamover.gurubox.ai

1. Vercel 项目 → **Settings › Domains** → 输入 `wamover.gurubox.ai` → Add。
2. 到 `gurubox.ai` 的 DNS 后台添加记录：

   | 类型 | 主机记录 | 值 |
   |---|---|---|
   | CNAME | `wamover` | `cname.vercel-dns.com` |

   （以 Vercel 页面上显示的值为准。如果用 Cloudflare 管 DNS，这条记录请设为 **DNS only / 灰色云朵**，否则证书签发可能失败。）
3. 等几分钟，Vercel 显示 Valid Configuration 后 HTTPS 证书会自动签发。
4. `vercel.json` 里已经设置：访问 `wamover.vercel.app` 会 301 跳到正式域名，避免重复内容被搜索引擎降权。

## 7. 上线后检查清单

- [ ] 首页、下载页在电脑和手机上打开正常
- [ ] 电脑上点 “Download for Windows” → 进入感谢页 → 自动开始下载
- [ ] 手机上点下载 → 弹出 “发链接到电脑” 面板
- [ ] `https://wamover.gurubox.ai/sitemap.xml`、`/robots.txt`、`/llms.txt` 能打开
- [ ] 用 https://search.google.com/test/rich-results 测试首页和一篇文章的结构化数据
- [ ] 用 https://developers.facebook.com/tools/debug/ 测试分享卡片

## 8. 搜索引擎提交（获客关键）

1. **Google Search Console**：https://search.google.com/search-console → 添加资源（推荐 “网域” 类型 `gurubox.ai`，用 DNS TXT 验证）→ 站点地图里提交 `https://wamover.gurubox.ai/sitemap.xml`。
2. **Bing Webmaster Tools**：https://www.bing.com/webmasters → 可直接从 Google Search Console 导入 → 提交同一个 sitemap。Bing 的索引会被 ChatGPT 搜索、Microsoft Copilot 使用，做 GEO 不能漏。
3. （可选）Vercel 项目 → **Analytics** 打开 Web Analytics：无 Cookie 统计，不需要加 Cookie 弹窗。打开后告诉我，我把统计脚本加进页面。

## 9. 日常更新

- **发文章**：在 `content\blog\` 新增 `.md` 文件（写法见 `docs\SEO-PLAYBOOK.md`）→ `git push` → Vercel 自动构建上线，sitemap / llms.txt / RSS 自动更新。
- **发新版桌面端**：
  1. GitHub 新建 Release（如 `v0.2.0`），附件仍命名 `WaMover-Setup-x64.exe`；
  2. 改 `site.config.mjs` 里的 `version`、`released`、`size`、`sha256`（PowerShell：`Get-FileHash .\WaMover-Setup-x64.exe -Algorithm SHA256`）；
  3. `git push`。
- **macOS 版上线**：Release 里加 `WaMover-mac.dmg`，`site.config.mjs` 中 `mac.available` 改为 `true`、`mac.href` 填 `/download/mac`，并在 `vercel.json` 里照 windows 的写法加一条 `/download/mac` 跳转。

## 10. 强烈建议尽快做：给安装包签名

当前安装包**没有数字签名**，Windows 会弹出 “Windows 已保护你的电脑”（SmartScreen），会劝退一部分欧美用户。网站下载页和感谢页已经写了 “More info → Run anyway” 的说明作为过渡。

最便宜的正式方案：**Microsoft Azure Artifact Signing**（原 Trusted Signing），Basic 版 $9.99/月，可接入 Tauri / GitHub Actions 自动签名。注意它对申请主体有地区和公司成立年限要求，申请前先确认 GuruBox 是否符合；不符合的话可以考虑 OV 代码签名证书。
