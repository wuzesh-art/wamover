# WaMover 内容获客手册（SEO / GEO / AIO）

> 适用：wamover.gurubox.ai 英文站，面向欧美用户。最后更新：2026-11-14。
> 说明：关键词“竞争度”是根据搜索结果页面构成（是否被大站/官方占满、是否有论坛帖排在前面）人工判断的**估计值**，不是 Ahrefs/Semrush 数据。上线后用 Google Search Console 的真实曝光数据来修正。

---

## 1. 市场判断：我们打哪个缝

搜索结果被两类内容占满：

1. **官方方法教程**（WhatsApp / Apple / Google 帮助页、MacRumors、Tom's Guide 等）：讲 Move to iOS、Transfer to Android。它们有一个共同限制——**新手机必须是全新或恢复出厂**，大量用户卡在这里。
2. **竞品软文**（Wondershare MobileTrans / Dr.Fone / Mutsapper、Tenorshare iCareFone Transfer、iMyFone iMyTrans、FonePaw、AnyTrans、iToolab WatsGo、MagFone、Backuptrans、Syncios 等）：每家都在 10+ 语言里批量铺 “how to X / X not working / best X software” 文章，套路高度一致。

**我们的切口 = “已经设置好的手机” + 诚实。**
- 用户意图：已经用上新手机，不想抹掉重来。词里常带 *after setup / without reset / without factory reset / already set up / skipped*。
- 竞品文章普遍夸大（“100% 成功”“支持 6000+ 设备”），而 AI 搜索（Google AI Overviews、ChatGPT、Perplexity）更倾向引用**结构清晰、有日期、承认限制、引用官方来源**的页面。我们反其道：先告诉用户官方免费方法什么时候够用，再说我们解决剩下的情况。

---

## 2. 关键词地图（按优先级）

| 优先级 | 关键词簇（英文原词） | 意图 | 估计竞争 | 对应页面 |
|---|---|---|---|---|
| P0 | transfer whatsapp from android to iphone after setup / without reset / without factory reset | 交易 | 中 | /android-to-iphone，博客：android-to-iphone-after-setup ✅ |
| P0 | transfer whatsapp from iphone to android after setup / iphone to samsung without factory reset / iphone to pixel after setup | 交易 | 中低 | /iphone-to-android，博客：iphone-to-android-after-setup ✅ |
| P0 | move to ios not showing whatsapp / whatsapp option missing move to ios | 问题 | 中低 | 博客：move-to-ios-whatsapp-not-showing ✅ |
| P1 | restore whatsapp google drive backup on iphone / icloud backup to android | 信息 | 中 | 博客：google-drive-icloud-backup-switch ✅ |
| P1 | can I use move to ios after setup / do I have to reset my iphone to transfer whatsapp | 问答（AIO 友好） | **低** | 待写 |
| P1 | move to ios stuck whatsapp / whatsapp transfer stuck preparing | 问题 | 低 | 待写 |
| P1 | whatsapp transfer to android not working / transfer chats to android option missing | 问题 | 低 | 待写 |
| P1 | smart switch whatsapp not transferring / samsung smart switch whatsapp chats missing | 问题 | 低 | 待写 |
| P2 | transfer whatsapp iphone to [具体机型]：galaxy s26, pixel 10, iphone 17 | 交易长尾 | 低 | 机型页（批量模板，但每页要有真实差异内容） |
| P2 | whatsapp chats not showing on new phone / whatsapp history missing after switching | 问题 | 低 | 待写 |
| P2 | turn off imessage before switching to android whatsapp | 信息 | 低 | 待写（顺带引流） |
| P2 | whatsapp transfer software free / best whatsapp transfer tool | 对比 | **高** | 晚做；做就写“诚实对比”，不贬低竞品 |
| P3 | mobiletrans alternative / icarefone transfer alternative | 对比 | 中 | 有一定口碑后再做 |

**选题规则**：先做“问题型 + after setup 型”长尾（用户最痛、竞品写得最水），再做机型长尾，最后才碰 “best software” 大词。

---

## 3. 竞品文章拆解：值得学的结构

我们研究了 MobileTrans、iCareFone、Kanal（getkanal.com）等排名靠前的文章，共性如下（只学结构，不抄文字）：

1. **开头 2–3 句就给答案**（Short answer / Key takeaways）。→ AI Overviews 最喜欢截这一段。
2. **按“你的情况”分流的对比表**（新手机 vs 已设置、有电脑 vs 没电脑）。
3. **问句式小标题**（How do you… / Why is… / What if…）。
4. **数字步骤 + 加粗界面路径**（Settings › Chats › …）。
5. **注明日期和来源**（“as of October 2026, per WhatsApp’s help page…”），并指出官方页面之间的矛盾。Kanal 这点做得最好，值得学。
6. **“哪些数据不会迁移”单独成节**——用户非常关心。
7. **FAQ 收尾**（同时输出 FAQPage 结构化数据）。
8. **产品植入放在官方方法之后**，而不是开头硬推。

竞品的坏习惯（我们刻意不做）：夸大成功率、“✅❌”表格把官方方法写得一无是处、编造“用户评价”、同一篇文章 5 次 CTA。

---

## 4. 拟人化写作规范（每篇文章都照这个写）

**语气**：像一个懂行的朋友在帮你解决问题。平实、具体、让人安心。不用感叹号、不用 emoji、不用反问句开头（品牌规范）。英文用 Sentence case 标题。

**开头公式**（3–5 句）：
1. 描述用户此刻的处境（“You unbox the iPhone, sign in, restore your photos… then WhatsApp is empty.”）
2. 先安抚（“Your chats are almost certainly still safe on your Android phone.”）
3. 说清这篇能帮他做什么。

**正文必备**：
- Short answer（front matter 的 `summary` 字段，2–4 句，直接回答标题问题）
- 至少一张对比表或检查表
- 官方方法写清楚、写准确，并标注 “as of 月份 年份”
- 每个方法都写“真实代价”（The real cost）
- 一段 “Before you start / 防坑” 清单
- `## Frequently asked questions` + 3–5 个 `###` 问题（自动生成 FAQ 结构化数据）
- 文中只插 1 个 `[[cta]]`，放在讲到我们方法的地方（文末作者区上方还会自动加一个）

**禁止**：
- 编造用户故事、评价、数据、“我们收到 xx 封邮件”
- 写 WaMover 未经确认的能力（见第 6 节“待确认清单”）
- 照抄竞品句子；引用他人原文不超过一句、且少于 15 词
- 贬低竞品点名攻击

**长度**：问题型 1,000–1,500 词；“after setup”型 1,300–1,800 词。够用就停，不注水。

---

## 5. GEO / AIO（让 AI 搜索引用我们）

网站已经内置：
- `/llms.txt`：给 AI 爬虫的站点摘要（构建时自动更新文章列表）
- `robots.txt` 明确允许 GPTBot、OAI-SearchBot、PerplexityBot、ClaudeBot、Google-Extended、Bingbot
- 结构化数据：Organization、WebSite、SoftwareApplication、HowTo、FAQPage、Article、BreadcrumbList
- 每篇文章：Short answer 框、日期、作者区、目录锚点

上线后要做：
1. **Google Search Console** 和 **Bing Webmaster Tools** 都提交 sitemap（Bing 的索引会被 ChatGPT 搜索、Copilot 使用，别漏）。
2. 每月更新一次核心文章里的官方要求和 “as of” 日期——AI 更信任新近更新的页面。
3. 在 Reddit（r/whatsapp、r/iphone、r/AndroidQuestions、r/samsung、r/GooglePixel）、Apple Community 里**真诚回答**相关问题，必要时附上我们的指南链接（不是广告链接）。这类外链和提及是 AI 判断“谁是这个话题的权威”的重要信号。
4. 偶尔用 ChatGPT / Perplexity / Google 搜目标问题，记录我们是否被引用、被谁替代，倒推内容缺口。

---

## 6. 写 WaMover 卖点前的“待确认清单”

以下内容网站上已经按“是”来写了，**上线前请产品确认**，有任何一条不成立就告诉我改：

1. 新手机已设置好也能迁移，**无需恢复出厂**（核心卖点）
2. 迁移在本机通过 USB 完成，**聊天不上传到我们的服务器**
3. **不会修改或清除旧手机**的数据
4. 安装包内含 **Apple Mobile Device 驱动**（文件名 with-amds 推测）
5. 支持 **Windows 10 / 11 64 位**
6. 迁移过程中**不需要 Wi-Fi**（目前网站没写，确认后可加分）
7. 是否迁移图片/视频/语音、群聊、WhatsApp Business、安卓↔安卓、iPhone↔iPhone（目前网站**都没写**，确认后可大幅增强文案）
8. 软件是否免费 / 价格（目前只写了 Free to download）
9. 客服“通常一个工作日内回复”

---

## 7. 新增一篇文章的操作步骤

1. 在 `content/blog/` 新建 `英文短链接.md`（文件名就是网址，例如 `move-to-ios-stuck.md` → `/blog/move-to-ios-stuck`）。
2. 复制下面的模板填写。
3. 本地运行 `npm run dev` 预览 http://localhost:4321/blog
4. `git add . && git commit -m "post: xxx" && git push`，Vercel 自动上线，sitemap、llms.txt、RSS 自动更新。
5. 去 Search Console 对新网址点“请求编入索引”。

```markdown
---
title: 页面上显示的 H1 标题（Sentence case）
seoTitle: 浏览器标签/Google 标题，≤60 字符，含主关键词
description: 搜索结果摘要，120–160 字符，写清用户能得到什么
date: 2026-11-20
updated: 2026-12-01
category: Troubleshooting
summary: 2–4 句直接回答标题问题。AI 摘要最常引用这一段。
---

开头：处境 → 安抚 → 这篇能帮你做什么。

## 为什么会这样（问句标题）

## 方法对比表

## 方法 1：官方方法（写准确，注明 as of 日期）

## 方法 2：WaMover
[[cta]]

## Before you start（防坑清单）

## Frequently asked questions

### 问题 1？

答案。
```

---

## 8. 前 8 周发布计划（每周 1–2 篇）

| 周 | 标题方向 | 目标词 |
|---|---|---|
| 1 | Can you use Move to iOS after setting up your iPhone? | move to ios after setup |
| 1 | Move to iOS stuck on “preparing” with WhatsApp: what to try | move to ios stuck whatsapp |
| 2 | “Transfer chats to Android” missing in WhatsApp: causes and fixes | transfer to android option missing |
| 3 | Samsung Smart Switch didn’t move WhatsApp: here’s why | smart switch whatsapp not transferring |
| 4 | WhatsApp chats missing after switching phones: a calm checklist | whatsapp chats not showing new phone |
| 5 | Moving WhatsApp to a Galaxy S26 from iPhone | iphone to galaxy s26 whatsapp |
| 6 | Moving WhatsApp to an iPhone 17 from Android | android to iphone 17 whatsapp |
| 7 | Switching to Android? Turn off iMessage first (and other things people forget) | turn off imessage switching to android |
| 8 | WhatsApp transfer tools compared, honestly (including the free official ones) | whatsapp transfer software |
