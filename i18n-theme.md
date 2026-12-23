# 多語系與主題

## 多語系

`src/i18n/index.ts` 使用 Vue I18n，支援 `zh-TW` 與 `en-US`，預設為繁體中文。`src/components/LocaleSwitcher.vue` 提供切換入口；`setAppLocale()` 也會同步 Quasar 語言包與 HTML 的 `lang`。

新增介面文案時，兩種語言都要加入相同的 key。路由標題使用 `meta.titleKey`；側欄使用 `labelKey` 和 `captionKey`。使用者輸入的業務資料不需翻譯。

Vue I18n 對 `@`、`{`、`}` 等符號有特殊語法。若文案需要顯示 Email，例如 `name@company.com`，訊息字串應寫成 `name{'@'}company.com`，並在兩種語言下檢查實際顯示結果。

## 明暗主題

`src/theme.ts` 管理 `isDark` 與切換函式；`src/main.ts` 將狀態同步到 Quasar Dark plugin 和根節點的 `data-theme`。`src/theme.css` 集中定義淺色與深色的共用色彩變數：`--q-*` 給 Quasar 元件，`--qa-*` 給後台樣式。`src/style.css` 管理後台版型；登入頁的局部樣式位於 `src/views/LoginView.vue`。

新增頁面時盡量使用既有變數，並檢查兩種模式的表單、表格、對話框和狀態色是否清楚。需要調整整體視覺時，參考 `quasar-admin/.agents/skills/admin-theme/SKILL.md`。
