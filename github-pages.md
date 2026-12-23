# 部署到 GitHub Pages

此文件站已提供 `.github/workflows/deploy-pages.yml`。推送 `main` 後，GitHub Actions 會建置 VitePress 並部署 `.vitepress/dist`。

## 文件倉庫

此文件站使用獨立倉庫 [`hatchlane/hatchlane-admin-docs`](https://github.com/hatchlane/hatchlane-admin-docs)。本機的 `docs` 與應用程式 `quasar-admin` 是同層資料夾；應用程式使用另一個 Git 倉庫。

`.github/workflows/deploy-pages.yml` 位於文件倉庫根目錄，推送後可直接由 GitHub Actions 執行。

## 首次啟用 Pages

1. 到文件倉庫的 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**。
2. 推送 `main` 後，查看 **Actions** 頁面的「Deploy documentation to GitHub Pages」執行結果。
3. 部署成功後，開啟 `https://hatchlane.github.io/hatchlane-admin-docs/`。

部署在一般專案倉庫時，VitePress 會依 `GITHUB_REPOSITORY` 自動設定 `base` 為 `/<倉庫名稱>/`。本機開發仍使用 `/`。如果使用自訂網域，建置時可設定 `VITEPRESS_BASE=/`；指定其他子路徑時，值須以 `/` 開頭及結尾。

::: tip 發布網址
若組織設有自訂網域或其他 Pages 設定，實際網址以部署結果為準。
:::
