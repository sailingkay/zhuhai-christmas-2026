# 珠海聖誕 4 天 3 夜｜2026.12.25–28

SPA 風格旅遊指南：頂部固定 menu，按「總覽／行程海報／Day 1–4／食市推介／自駕泊車／實用資訊／預算／出發清單／資料來源」即時切換內容（hash 路由，可分享 `#day2`、`#poster` 等連結）。詳細行程＋長隆海洋王國園內餐廳＋橫琴在地味道推介、自駕泊車、預算、出發前清單。

**網址：** https://sailingkay.github.io/zhuhai-christmas-2026/

## 內容

- `index.html` — 單頁網站（11 個 section 作為 views；不需要 build，GitHub Pages 直接發佈）
- `styles.css` — 版面、responsive（container queries 令時間表於窄螢幕變卡片）、SPA view 顯示／transition、print 樣式（列印時顯示全部 views）
- `app.js` — hash 路由 SPA（menu 固定頂部、active tab、back/forward 支援、focus 管理）＋出發清單剔號（localStorage 只存喺使用者自己部裝置）＋列印按鈕
- `assets/` — 由本機 ComfyUI-Zluda 生成嘅示意圖（JPEG，已壓縮）
  - `itinerary-poster.jpg`（1728×2304）同 `itinerary-poster-thumb.jpg`（600×800）— 由用家提供嘅手繪風行程海報「四天，四個主場／十架的愛在其中・聖誕珠海橫琴之旅」，顯示於「行程海報」分頁及總覽頁宣傳卡

## 資料來源

- 金巴班次：港珠澳大橋穿梭巴士官網 https://www.hzmbus.com/（2026-12-16 查閱）
- 長隆海洋王國園內餐廳：官網「餐飲與購物」頁 https://www.chimelong.com/zh/oceankingdom/foodshopping/（2026-12-16 查閱）；營業時間以現場為準
- 其他餐廳／商場／泊車收費：整理為區位同食法建議，**冇虛構店名、電話或價錢**；出發前用官方渠道／大眾點評／美團確認

## 免責

- 私人行程整理，非官方旅遊指南；班次、票價、開放時間、餐廳安排以官方當日公佈為準。
- 所有相片為本機 AI 生成示意圖，非實景；地標外形會與真實有出入。
- 行程海報由用家提供（插畫示意，非實景）。
- 酒店名稱及地址：Center·楓雨高空雲端·Macau View雅居（珠海橫琴口岸店），福臨道中冶盛世國際廣場1098鋪，香洲區，珠海（已按用家要求加入）。
- 公開版已移除訂單編號、PIN、電話、電郵、信用卡、車牌等個人資料。
