// WaMover 网站全局配置 —— 发布新版本时只需要改这里（以及 vercel.json 里的下载跳转地址）
export default {
  name: 'WaMover',
  url: 'https://wamover.gurubox.ai',          // 正式域名，不要以 / 结尾
  email: 'support@gurubox.ai',
  company: 'GuruBox',
  tagline: 'New phone, same chats.',

  // 桌面端版本信息（下载页、结构化数据会用到）
  app: {
    version: '0.1.0',
    released: '2026-11-14',
    windows: {
      // 站内统一走 /download/windows，由 vercel.json 跳转到 GitHub Releases 的真实文件
      href: '/download/windows',
      size: '253 MB',
      requirements: 'Windows 10 or 11 (64-bit)',
      sha256: '43c71c898a3b8dce92862031fa783aec4e44550008f726c8ab32df799d6b79c1',
    },
    mac: {
      available: false,                          // macOS 版上线后改为 true 并填 href
      href: '',
    },
  },

  // 文章署名。建议换成真实员工的名字和简介（真人署名对 SEO / AI 引用更有利）
  author: {
    name: 'The WaMover Support Team',
    bio: 'We build WaMover and test WhatsApp moves between iPhones and Android phones by hand. These guides combine that hands-on testing with what WhatsApp, Apple and Google say in their own help pages.',
  },
};
