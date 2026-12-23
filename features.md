# 功能與資料

## 現有頁面

| 路徑 | 頁面 | 用途 |
| --- | --- | --- |
| `/`、`/login` | 登入展示 | 驗證輸入格式後直接進入後台，也可跳過表單 |
| `/dashboard` | 總覽 | 顯示商品數、模組數與建立流程 |
| `/products` | 商品管理 | 搜尋、依狀態篩選、新增、編輯、刪除商品 |

商品表格每頁顯示 10 筆。新增與編輯時，商品名稱和 SKU 必填、售價不可為負數；介面也會檢查 SKU 是否與既有商品重複。刪除前會顯示確認對話框。

## 資料存放方式

`src/views/products/productRepository.ts` 提供 `listProducts`、`saveProduct` 和 `deleteProduct`。第一次讀取時會顯示程式內的四筆種子資料；變更後寫入目前瀏覽器的 `localStorage`，鍵名為 `quasar-admin-products-v1`。

因此商品資料只保存在該瀏覽器，不會同步到其他裝置或使用者，也沒有伺服器 API。需要正式資料時，應依後端契約替換資料層，並另外實作身分驗證與授權。

## 使用者偏好

語言選擇保存在 `quasar-admin-locale`，主題選擇保存在 `quasar-admin-theme`。這兩項也只作用於目前瀏覽器。詳見[多語系與主題](/i18n-theme)。
