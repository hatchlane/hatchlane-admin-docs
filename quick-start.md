# 快速開始

## 環境需求

- Node.js：符合應用程式 `package.json` 的 `^22.18.0 || >=24.12.0`。
- npm：隨 Node.js 安裝。
- 在終端機切換到 **`quasar-admin`** 目錄。它與本文件的 `docs` 目錄是同層資料夾。

## 啟動應用程式

```sh
cd quasar-admin
npm ci
npm run dev
```

若目前已在 `docs` 目錄，先執行 `cd ../quasar-admin`。Vite 會在終端機顯示本機網址；通常是 `http://localhost:5173/`，若埠號被占用，請以終端機顯示的網址為準。

## 體驗後台

1. 開啟 `/` 或 `/login`，按「免填資料，直接體驗」。也可輸入有效格式的 Email 與任意非空密碼後進入。
2. 在 `/dashboard` 查看總覽；點選左側「營運管理 → 商品管理」進入 `/products`。
3. 在商品頁試用搜尋、狀態篩選、新增、編輯與刪除。
4. 頂欄可切換繁體中文／English 與明暗模式。

::: info 示範模式
登入表單只做輸入檢查，送出後直接導向總覽；沒有後端帳號驗證或登入狀態。`/dashboard` 與 `/products` 也沒有路由權限保護。
:::

## 啟動文件站

在另一個終端機切換到同層的 `docs` 目錄：

```sh
cd docs
npm install
npm run dev
```

若已在 `quasar-admin` 目錄，改用 `cd ../docs`。文件站使用獨立的 `package.json`，開啟它的終端機所顯示的網址即可。要產生靜態網站時，執行 `npm run build`，輸出位於 `docs/.vitepress/dist`。

## 常用指令

以下指令皆在 `quasar-admin` 目錄執行：

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 啟動開發伺服器 |
| `npm run build` | 型別檢查與正式版建置 |
| `npm run preview` | 預覽應用程式建置結果 |
| `npm run lint` | 執行 Oxlint 與 ESLint |
| `npm test` | 執行 Vitest 測試 |
| `npm run format:check` | 檢查 Prettier 格式 |
