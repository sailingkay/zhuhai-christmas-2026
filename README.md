# 珠海聖誕 4 天 3 夜｜2026.12.25–28

SPA 風格旅遊指南：頂部固定 menu，按「總覽／行程海報／圖集／Day 1–4／食市推介／自駕泊車／實用資訊／預算／出發清單／資料來源」即時切換（hash 路由，可分享 `#day2`、`#gallery`、`#poster` 等連結）。

**網址：** https://sailingkay.github.io/zhuhai-christmas-2026/

## 2026-12-18 更新（v8 深度調整）

- **車隊調度**：總覽新增「3 架車 × 4 個家庭｜七個會合時間」、自駕頁新增群組分工建議、Day 4 決策提示（A：12:00 還車／B：改單延遲還車＋商場午餐，最遲 12/26 晚決定）。
- **出發清單**：新增「3 車車位／車牌登記」、「群組分工認領」、「Day 4 A/B 決定」等剔項。
- **圖集分頁**：16 幅內容圖片＝**8 幅真實實景參考＋8 幅本機 AI 生成插圖（50 : 50）**，可篩選「全部 16／真實 8／AI 生成 8」；每幅標明「真實」或「AI 生成」。
- 每日行程改用「真實＋AI 插圖」各兩幅的組合（Day 1 另加封面實景），總覽封面換成珠海大劇院／得月舫實景照片。
- 用家提供嘅「行程海報」繼續保留，另行標示，不計入 16 幅比例。

## 交通（2026-12-17 更新）

4 個家庭同行——**2 家港車北上**直接揸香港車牌私家車經港珠澳大橋珠海公路口岸到珠海；**我們一家**搭金巴＋12/25 12:00 於口岸店租 5 座 SUV（12/28 12:00 還車）；**第 4 家**同行（可夾車或搭的士／酒店接送）。酒店 4 間房 × 3 晚；Day 1 中午 13:00 天沐琴台大集合午餐；酒店需預留 2 架港車＋1 架租車共 3 個車位。

## 內容

- `index.html` — 單頁網站（13 個 section 作為 SPA views；不需 build，GitHub Pages 直接發佈）
- `styles.css` — 版面、responsive（container queries 令時間表於窄螢幕變卡片）、SPA view 顯示／transition、圖集／徽章／列印樣式
- `app.js` — hash 路由 SPA、圖集篩選、出發清單剔號（localStorage 只存使用者自己部裝置）、列印按鈕
- `assets/` — 網頁用圖片（JPEG，已壓縮）：
  - `real-*.jpg`（8 幅）— 真實實景參考照片，來自 Wikimedia Commons，授權見 `real-photo-credits.json` 及網站「資料來源」分頁
  - `ai-*.jpg`（8 幅）— 由本機 ComfyUI-Zluda 0.48＋DreamShaper_8 於 2026-12-18 生成的水彩旅遊手帳風插圖（24 steps、cfg 7、dpmpp_2m + karras、768×512）
  - `itinerary-poster.jpg` / `itinerary-poster-thumb.jpg` — 由用家提供的手繪風行程海報
- 生成圖片時使用的工作區檔案：`ai_illustration_prompts.json`、`gen_illustrations.py`（watercolor travel-journal style prompts）

## 真實照片來源（8 幅，全部 Wikimedia Commons）

| 檔案 | 原作 | 作者 | 授權 |
|---|---|---|---|
| `real-zhuhai-hero.jpg` | Deyuefang and Zhuhai Grand Theatre Yeli Island Zhuhai 2026 dllu.jpg | Daniel Lu (User:dllu) | CC BY-SA 4.0 |
| `real-hzmb-zhuhai-port.jpg` | View of the Hong Kong-Zhuhai-Macau Bridge Zhuhai Port from Zhuhai Qinglü South Road 20250130.jpg | JULIANISME | CC BY-SA 4.0 |
| `real-chimelong-avenue.jpg` | Chimelong Ocean Kingdom Avenue.jpg | xiquinhosilva | CC BY 2.0 |
| `real-chimelong-whaleshark.jpg` | Whale Shark Aquarium.jpg | Ngchikit | CC BY-SA 4.0 |
| `real-pickleball-court.jpg` | Milwaukee November 2022 34 (Plankinton Arcade pickleball court).jpg | Michael Barera | CC BY-SA 4.0 |
| `real-pastel-de-nata.jpg` | Pastel de nata (18616473070).jpg | fw42 from Germany | CC BY 2.0 |
| `real-hengqin-port.jpg` | Hengqin Port 202008.jpg | Enviro2800 | CC BY-SA 4.0 |
| `real-hengqin-dutyfree.jpg` | Hengqin Port duty-free shops.JPG | Abasaa | Public domain |

> 真實照片係網上實景／同類活動／食物參考，**並非本次行程拍攝**；相片只作等比例縮放、輕微裁切及 JPEG 壓縮。每幅的 Commons 原頁及授權連結見網站「資料來源」分頁和 `real-photo-credits.json`。AI 插圖為本機生成，非實景。

## 其他資料來源

- 金巴班次：港珠澳大橋穿梭巴士官網 https://www.hzmbus.com/（2026-12-16 查閱）
- 長隆海洋王國園內餐廳：官網「餐飲與購物」頁 https://www.chimelong.com/zh/oceankingdom/foodshopping/（2026-12-16 查閱）
- 其他餐廳／商場／泊車收費：整理為區位同食法建議，沒有虛構店名、電話或價錢
- 港車北上安排：預約出行、電子牌證／電子標籤、保險、司機證件、入境口岸同停留規定等以運輸署／港珠澳大橋管理局及內地口岸官方最新公佈為準

## 免責

- 私人行程整理，非官方旅遊指南；資料截至 2026-12-18，班次、票價、開放時間、餐廳安排以官方當日公佈為準。
- 酒店名稱及地址：Center·楓雨高空雲端·Macau View雅居（珠海橫琴口岸店），福臨道中冶盛世國際廣場1098鋪，香洲區，珠海（按用家要求加入）。
- 公開版已移除訂單編號、PIN、電話、電郵、信用卡、車牌等個人資料。
