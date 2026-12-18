# 珠海聖誕 4 天 3 夜｜2026.12.25–28

SPA 風格旅遊指南：頂部固定 menu，按「總覽／行程海報／圖集／Day 1–4／食市推介／自駕泊車／實用資訊／預算／出發清單／資料來源」即時切換（hash 路由，可分享 `#day2`、`#gallery`、`#poster` 等連結）。

**網址：** https://sailingkay.github.io/zhuhai-christmas-2026/

## 2026-12-18 更新（v9 相片擴充）

- **內容圖片由 16 幅加到 48 幅（三倍；多咗 32 幅）**：24 幅真實實景參考＋24 幅本機 AI 生成插圖，維持 **50 : 50**。
- 每日行程頁各顯示 12 幅（6 真實＋6 AI）；「圖集」分頁共 48 個 tiles，可按「全部 48／真實 24／AI 生成 24」篩選。
- 24 幅 AI 插圖：2026-12-18 分兩批由本機 ComfyUI-Zluda 0.48＋DreamShaper_8 生成，水彩旅遊手帳風（768×512、24 steps、cfg 7、dpmpp_2m + karras）。
- 24 幅真實照片：全部來自 Wikimedia Commons（CC BY／BY-SA／CC0／公有領域），逐張於網站及 `real-photo-credits.json` 署名；已等比例縮放、輕微裁切及 JPEG 壓縮。真實照片係網上實景／同類活動／食物參考，並非本次行程拍攝。
- 用家提供嘅「行程海報」繼續保留，另行標示，不計入 48 幅比例。

## 內容

- `index.html` — 單頁網站（13 個 SPA views；不需 build）
- `styles.css` — 版面、responsive（container queries 令時間表於窄螢幕變卡片）、SPA transition、圖集／徽章／列印樣式
- `app.js` — hash 路由 SPA、圖集篩選、出發清單剔號（localStorage，只存使用者裝置）、列印按鈕
- `assets/` — 50 個引用圖片檔：
  - `real-*.jpg`（24 幅）— 真實實景參考照片，署名及授權見 `real-photo-credits.json` 及網站「資料來源」
  - `ai-*.jpg`（24 幅）— 本機 AI 生成水彩插圖（Day 1–4 各 6 幅）
  - `itinerary-poster.jpg` / `itinerary-poster-thumb.jpg` — 用家提供的手繪風行程海報
- 生成器及 prompts：工作區 `gen_illustrations.py`、`ai_illustration_prompts.json`、`ai_illustration_prompts_v2.json`

## 真實照片來源（24 幅，全部 Wikimedia Commons）

完整原作標題、作者、授權連結及用途見 `real-photo-credits.json` 和網站「資料來源」分頁。簡表：

| 用途 | 檔案 | 作者 | 授權 |
|---|---|---|---|
| 封面・珠海大劇院／得月舫 | `real-zhuhai-hero.jpg` | Daniel Lu (User:dllu) | CC BY-SA 4.0 |
| Day 1・港珠澳大橋珠海公路口岸 | `real-hzmb-zhuhai-port.jpg` | JULIANISME | CC BY-SA 4.0 |
| Day 1・港珠澳大橋海景 | `real-hzmb-bridge02.jpg` | Pauloleong2002 | CC BY-SA 4.0 |
| Day 1・橫琴天際線 | `real-hengqin-skyline.jpg` | Jayden Chao | CC BY-SA 4.0 |
| Day 1・粵式點心（食物示意） | `real-dimsum-eight.jpg` | Peachyeung316 | CC BY-SA 4.0 |
| Day 1・珠海漁女（城市地標示意） | `real-fisher-girl.jpg` | Dllu | CC BY-SA 4.0 |
| Day 2・海洋大街 | `real-chimelong-avenue.jpg` | xiquinhosilva | CC BY 2.0 |
| Day 2・鯨鯊雕塑廣場 | `real-chimelong-whaleshark.jpg` | Ngchikit | CC BY-SA 4.0 |
| Day 2・白鯨劇場入口 | `real-beluga-theatre.jpg` | Ngchikit | CC BY-SA 4.0 |
| Day 2・雨林與機動遊戲區 | `real-chimelong-11145.jpg` | xiquinhosilva | CC BY 2.0 |
| Day 2・5D 城堡影院 | `real-chimelong-11236.jpg` | xiquinhosilva | CC BY 2.0 |
| Day 2・冰山過山車 | `real-chimelong-11591.jpg` | xiquinhosilva | CC BY 2.0 |
| Day 3・室內 Pickleball 場（同類活動示意） | `real-pickleball-court.jpg` | Michael Barera | CC BY-SA 4.0 |
| Day 3・葡撻（食物示意） | `real-pastel-de-nata.jpg` | fw42 from Germany | CC BY 2.0 |
| Day 3・橫琴口岸商場指示牌 | `real-hengqin-mall-signs.jpg` | Bita RmJohnson Liuosa | CC0 |
| Day 3・珠海大劇院周邊商業區 | `real-huafa-mall.jpg` | TWMEAU rOEPPOUL | CC0 |
| Day 3・Pickleball 球拍 | `real-pickleball-paddle.jpg` | Fakhar Saeed | CC0 |
| Day 3・點心午餐（食物示意） | `real-dimsum-breakfast.jpg` | afterdog | CC0 |
| Day 4・橫琴口岸 | `real-hengqin-port.jpg` | Enviro2800 | CC BY-SA 4.0 |
| Day 4・橫琴口岸免稅店 | `real-hengqin-dutyfree.jpg` | Abasaa | Public domain |
| Day 4・香港口岸離境大堂 | `real-hk-port.jpg` | LN9267 | CC BY-SA 4.0 |
| Day 4・港珠澳大橋香港口岸 | `real-hk-port2.jpg` | N509FZ | CC BY-SA 4.0 |
| Day 4・橫琴口岸邊檢大樓 | `real-hengqin-port-control.jpg` | EditQ | CC BY-SA 4.0 |
| Day 4・香港口岸候車區 | `real-hk-port-bus.jpg` | LN9267 | CC BY-SA 4.0 |

## 交通（2026-12-17 更新）

4 個家庭同行——**2 家港車北上**直接揸香港車牌私家車經港珠澳大橋珠海公路口岸到珠海；**我們一家**搭金巴＋12/25 12:00 於口岸店租 5 座 SUV（12/28 12:00 還車）；**第 4 家**同行（可夾車或搭的士／酒店接送）。酒店 4 間房 × 3 晚；Day 1 中午 13:00 天沐琴台大集合午餐；酒店需預留 2 架港車＋1 架租車共 3 個車位。行程深度調整（七個會合時間、群組分工、Day 4 A/B 決策截止、checklist）見 v8 文件。

## 其他資料來源

- 金巴班次：港珠澳大橋穿梭巴士官網 https://www.hzmbus.com/（2026-12-16 查閱）
- 長隆海洋王國園內餐廳：官網「餐飲與購物」頁 https://www.chimelong.com/zh/oceankingdom/foodshopping/（2026-12-16 查閱）
- 其他餐廳／商場／泊車收費：整理為區位同食法建議，沒有虛構店名、電話或價錢
- 港車北上安排：以運輸署／港珠澳大橋管理局及內地口岸官方最新公佈為準

## 免責

- 私人行程整理，非官方旅遊指南；資料截至 2026-12-18，班次、票價、開放時間、餐廳安排以官方當日公佈為準。
- 酒店名稱及地址：Center·楓雨高空雲端·Macau View雅居（珠海橫琴口岸店），福臨道中冶盛世國際廣場1098鋪，香洲區，珠海。
- 公開版已移除訂單編號、PIN、電話、電郵、信用卡、車牌等個人資料。
