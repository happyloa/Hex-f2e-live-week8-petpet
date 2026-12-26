# PETPET 大型寵物服務網

六角學院切版直播班第八週作業。PETPET 是寵物服務的示範網站，可以搜尋寄宿、美容、到府照顧等服務，查看保姆介紹並試用預約流程。

[線上展示](https://hex-petpet.piafyoyo06.workers.dev/) · [Adobe XD 設計稿](https://xd.adobe.com/view/2c355bc0-1368-4995-b20d-9882992c75b0-7966/screen/69b72d39-0e8e-4849-96a2-617108c70de1/) · [課程素材](https://github.com/hexschool/2022-web-layout-training/tree/main/week8-petpet) · [UI Kit](https://hex-petpet.piafyoyo06.workers.dev/ui-kit)

## 功能特色

- 從首頁選擇品種、服務和地區搜尋保姆，結果可再篩選和換頁。
- 用箭頭、方向鍵或左右滑動瀏覽熱門保姆。手機版依設計稿改為直向排列。
- 在保姆詳情切換照片、展開評論。桌機捲動時，左側的介紹和預約按鈕會固定。
- 依序填寫預約項目、預約資料和付款資訊，完成後到會員中心修改日期或取消。
- 登入後編輯會員資料，勾選「記住我的帳號」可保留登入狀態。
- 手機選單和預約視窗可用 Esc 或點擊空白處關閉，焦點會回到原本的按鈕。

## 使用技術

| 項目 | 使用 |
| --- | --- |
| 框架 | Nuxt 4、Vue 3 |
| 樣式 | Tailwind CSS 4 |
| 語言 | TypeScript 6 |
| 部署 | Cloudflare Workers，以 Wrangler 4 預覽和部署 |
| 日期選擇 | `@vuepic/vue-datepicker`，用於篩選、預約和修改日期 |
| 字型 | 以 Fontsource 自行提供 Noto Sans TC 和 Roboto |

## 頁面與流程

| 路由 | 內容 |
| --- | --- |
| `/` | 首頁：搜尋、熱門保姆、服務分類和預約流程 |
| `/services` | 服務搜尋：篩選、熱門保姆和分頁結果。沒有符合條件的提示為設計稿外補做 |
| `/sitters/good-home` | 保姆詳情與四個步驟的預約視窗。其他保姆的詳情為設計稿外補做 |
| `/login` | 登入 |
| `/member` | 會員資料。編輯表單和預約查詢為設計稿外補做 |
| `/info/join` | 成為寵物保姆：服務介紹、加入流程和常見問題（設計稿外補做） |
| `/info/terms`、`/info/privacy` | 使用條款與隱私政策（設計稿外補做） |
| `/info/register`、`/info/password` | 註冊與忘記密碼的說明（設計稿外補做） |
| `/info/history`、`/info/sitter-account` | 歷史預約與切換保姆帳號的說明（設計稿外補做） |
| `/info/taxi`、`/info/app` | 寵物計程車與 APP 下載的說明（設計稿外補做） |
| `/ui-kit` | 色票、字型、圖示、共用元件和設計資源（設計稿外補做） |
| 其他網址 | 404 與錯誤頁（設計稿外補做） |

建議的試用順序：首頁搜尋 → 選擇保姆 → 立刻預約 → 會員中心的預約查詢。

## 本機開發

Node.js 版本記錄在 `.nvmrc`，可用的範圍請看 `package.json` 的 `engines`。

```sh
npm ci
npm run dev
```

| 指令 | 作用 |
| --- | --- |
| `npm ci` | 依 `package-lock.json` 安裝套件 |
| `npm run dev` | 啟動開發伺服器 |
| `npm run typecheck` | 檢查型別 |
| `npm run build` | 建置到 `.output/` |
| `npm run verify` | 依序檢查型別和建置，GitHub Actions 也執行這個指令 |
| `npm run preview` | 以 Wrangler 在本機執行建置結果，需先建置 |

## 專案結構

| 路徑 | 內容 |
| --- | --- |
| `app/pages/` | 各路由的頁面 |
| `app/components/` | 頁首、頁尾、保姆卡片、預約視窗等元件 |
| `app/composables/` | 預約與會員狀態 |
| `app/data/petpet.ts` | 服務、保姆和評論的示範資料 |
| `app/plugins/` | 還原示範狀態、換頁捲動和捲動進場 |
| `app/assets/css/main.css` | 設計變數與共用樣式 |
| `public/petpet/` | 圖片與圖示 |

## 設計與實作說明

### 設計變數

顏色、字級、間距和斷點集中在 `main.css` 的 `@theme`。版面在 768px 切換為平板版，1024px 切換為桌機版，內容最寬 1110px。

### 與設計稿的差異

- 部分小字的橘色由 `#d54100` 改為 `#cc3e00`，在淺色底上較容易閱讀。
- 熱門保姆開始輪播後才顯示左箭頭，起始畫面與設計稿相同。
- 付款步驟補上示範卡號的說明，也可以留空繼續。
- 換頁、捲動進場、選單和預約視窗有短暫動畫。系統設定減少動態效果時會停用。

### 示範資料的限制

- 沒有後端。登入、預約、付款和頁尾表單都在瀏覽器內處理，不會扣款或通知保姆，請使用測試資料。
- 預約紀錄存在目前分頁，登出時清除。會員資料的修改在重新整理後還原。
- 保姆、評價和價格為示範內容。電話與信箱取自設計稿，不會有人回覆。

### 套件版本

- TypeScript 停在 6。專案使用的 `vue-tsc` 還不能搭配 TypeScript 7 執行。
- `package.json` 的 `overrides` 將 Nitro 間接使用的 `readdir-glob` 與 `tar` 換成已修復漏洞的版本。移除前請先確認 `npm audit` 沒有回報漏洞。

## 部署

GitHub Actions 會驗證推送到 `main` 的提交，以及以 `main` 為目標的 Pull Request。推送 `main` 後，Cloudflare Workers Builds 也會建置並部署。需要手動部署時，先執行 `npm run build`，再執行 `npm run deploy`，這個指令需要登入 Cloudflare。
