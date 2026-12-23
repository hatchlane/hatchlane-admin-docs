# 驗證與部署

## 檢查應用程式

在 `quasar-admin` 目錄執行：

```sh
npm ci
npm run format:check
npm run lint
npm test
npm run build
```

`npm run build` 包含 `vue-tsc` 型別檢查與 Vite 建置。GitHub Actions 也會在推送到 `main` 或對 `main` 發送 Pull Request 時執行上述格式、lint、測試與建置檢查。應用程式建置結果位於 `quasar-admin/dist`。

## 檢查文件站

在 `docs` 目錄執行：

```sh
npm install
npm run build
npm run preview
```

文件建置結果位於 `docs/.vitepress/dist`。預覽後應檢查側欄、頁內連結及搜尋。GitHub Pages 發布方式見[部署到 GitHub Pages](/github-pages)。
