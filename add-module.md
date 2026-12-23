# 新增管理模組

以「訂單管理」為例，先確定路徑、欄位、驗證規則、搜尋與篩選條件，以及資料來源。有後端 API 時依實際契約實作；沒有 API 時可沿用商品範例的本機資料模式，並在畫面標明是示範資料。

## 1. 建立頁面與資料層

在 `quasar-admin/src/views/orders/` 建立列表頁與資料層。可參考 `src/views/products/ProductList.vue` 與 `productRepository.ts` 的職責分工。列表通常包含搜尋、篩選、分頁、新增與編輯表單、刪除確認和操作回饋。列表頁標題上方加入 `AdminBreadcrumbs.vue`。

## 2. 加入路由

在 `src/router/index.ts` 的 `AdminLayout` 子路由加入：

```ts
{
  path: '/orders',
  name: 'orders',
  component: () => import('@/views/orders/OrderList.vue'),
  meta: { titleKey: 'nav.orders' },
}
```

`titleKey` 同時供頂欄、瀏覽器標題和麵包屑使用。

## 3. 加入側欄選單

在 `src/config/navigation.ts` 的「營運管理」`children` 中加入：

```ts
{
  label: '訂單管理',
  labelKey: 'nav.orders',
  icon: 'fa-solid fa-receipt',
  to: '/orders',
  captionKey: 'nav.ordersCaption',
}
```

`to` 必須與路由路徑一致。分類可透過 `children` 巢狀加入；目前路由所在的分類會自動展開。圖示使用 Font Awesome v7 的 Quasar 名稱，例如 `fa-solid fa-receipt`。

## 4. 補齊兩種語言

在 `src/i18n/index.ts` 的 `zh-TW` 與 `en-US` 都加入 `nav.orders`、`nav.ordersCaption`，以及新頁面的欄位、驗證與操作訊息。元件用 `useI18n()` 的 `t()` 顯示文案。會隨語言變動的表格欄位和篩選選項，參照商品頁以 `computed` 建立。

## 5. 驗證

啟動應用程式，檢查路由、選單、麵包屑、兩種語言、明暗模式與窄螢幕版；再執行 `npm run build`、`npm run lint`、`npm test`。新模組完成後，更新應用程式的 `README.md` 與本文件的[功能與資料](/features)。

專案還提供 `quasar-admin/.agents/skills/admin-crud/SKILL.md`，內有更完整的模組開發規則。
