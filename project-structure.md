# 專案結構

應用程式位於 `quasar-admin`；本 VitePress 文件站位於同層的 `docs`。

```text
quasar-admin-v2/
├─ quasar-admin/
│  ├─ src/
│  │  ├─ main.ts                 # 註冊 Quasar、路由、i18n 與主題
│  │  ├─ router/index.ts         # 路由與頁面標題鍵
│  │  ├─ config/navigation.ts    # 側欄選單樹與麵包屑來源
│  │  ├─ i18n/index.ts           # 繁中與英文文案
│  │  ├─ theme.ts / theme.css    # 主題狀態與共用色彩變數
│  │  ├─ style.css               # 後台版型與元件樣式
│  │  ├─ layouts/                # 後台框架與側欄選單
│  │  ├─ components/             # 麵包屑與語言切換
│  │  └─ views/                  # 登入、總覽、商品管理
│  ├─ .agents/skills/            # 專案專用的 CRUD 與主題開發規則
│  └─ package.json
└─ docs/
   ├─ .vitepress/config.mts     # 文件站設定
   ├─ *.md                      # 文件內容
   └─ package.json
```

## 頁面如何接起來

`src/router/index.ts` 宣告 URL 與對應元件。`/dashboard` 使用 `AdminLayout.vue`，總覽與商品管理頁透過其 `<router-view />` 顯示。`src/config/navigation.ts` 另外定義側欄選單；它不是從路由自動產生，因此新增頁面時兩處都要更新。麵包屑從選單樹與路由標題取得資訊。

商品管理可作為完整範例：`ProductList.vue` 負責表格、篩選、表單與回饋；`productRepository.ts` 負責本機資料讀寫。要新增模組，請從[新增管理模組](/add-module)開始。
