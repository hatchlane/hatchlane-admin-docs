import { defineConfig } from 'vitepress'

// GitHub project Pages uses /<repository>/; local development uses /.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base =
  process.env.VITEPRESS_BASE ??
  (repository && !repository.endsWith('.github.io') ? `/${repository}/` : '/')

export default defineConfig({
  base,
  lang: 'zh-TW',
  title: 'Hatchlane Admin 開發文件',
  description: 'Hatchlane Admin 快速上手與開發指南',
  head: [['meta', { name: 'theme-color', content: '#344ee4' }]],
  themeConfig: {
    siteTitle: 'Hatchlane Admin',
    nav: [
      { text: '快速開始', link: '/quick-start' },
      { text: '開發指南', link: '/project-structure' },
    ],
    sidebar: [
      {
        text: '開始使用',
        items: [
          { text: '首頁', link: '/' },
          { text: '快速開始', link: '/quick-start' },
          { text: '功能與資料', link: '/features' },
        ],
      },
      {
        text: '開發指南',
        items: [
          { text: '專案結構', link: '/project-structure' },
          { text: '新增管理模組', link: '/add-module' },
          { text: '多語系與主題', link: '/i18n-theme' },
          { text: '驗證與部署', link: '/verification' },
          { text: 'GitHub Pages', link: '/github-pages' },
        ],
      },
    ],
    outline: { label: '本頁目錄' },
    docFooter: { prev: '上一頁', next: '下一頁' },
    lastUpdated: { text: '更新時間' },
    search: { provider: 'local', options: { translations: { button: { buttonText: '搜尋文件', buttonAriaLabel: '搜尋文件' }, modal: { noResultsText: '沒有符合的結果', resetButtonTitle: '清除搜尋', footer: { selectText: '選取', navigateText: '切換', closeText: '關閉' } } } } },
  },
})
