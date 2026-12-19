# 珠海聖誕 4 天 3 夜｜2026.12.25–28

SPA 風格旅遊指南：頂部固定 menu，按「總覽／行程海報／圖集／Day 1–4／食市推介／自駕泊車／實用資訊／預算／出發清單／資料來源」即時切換（hash 路由，可分享 `#day2`、`#gallery`、`#poster` 等連結）。

**網址：** https://sailingkay.github.io/zhuhai-christmas-2026/

## 2026-12-19 更新（v12 Q 版路線圖）

- 新增 SPA 分頁 **「Q版地圖」**（`#cute-map`）：手繪感四色模式化路線圖，奶油色點陣紙底＋圓角外框、深青底金字「BASE 基地」卡、白色站點圓圈、彩色路線 pill、米白車程 pill、右下「車程一覽」綠框＋紫色提示框、指北針及「Q 版模式化路線圖・非按比例」caption。
- 路線：**Day 1 綠**（香港口岸→珠海公路口岸→酒店→天沐琴台）、**Day 2 橙**（酒店↔長隆海洋王國）、**Day 3 粉紅**（酒店→創新方→勵駿龐都→Pickleball 場地待定，虛線站）、**Day 4 紅**（酒店→橫琴口岸商場→珠海公路口岸→香港口岸，過橋段與綠線並排）。
- **Responsive**：桌面用橫向 `viewBox 0 0 1000 820` SVG；≤860px 自動切換直向手機大字版 `viewBox 0 0 430 1120`（站名、路線、車程一覽直向排列，唔使左右 scroll；SVG 本身隨螢幕寬度縮放）。兩份 inline SVG 各有獨立 filter id，避免 `display:none` 時 filter 失效。
- 新增 `assets/cute-map-desktop.svg`、`assets/cute-map-mobile.svg`（inline 版本來源）；工作區生成器 `make_cute_map.py`。互動地圖頁加「睇 Q 版路線圖」按鈕，Q 版頁加返「睇互動地圖」及「睇行程圖集」按鈕。

## 2026-12-19 更新（v11 行程地圖＋交通時間）

- 新增 SPA 分頁 **「行程地圖」**（`#map`）：互動 Leaflet 地圖（OpenStreetMap 圖磚），9 個行程點、4 日路線，可按「全部路線／Day 1–4」篩選，點擊標記睇地點、行程備註及位置約數提示。
- 新增 **「交通時間一覽」** 表：10 條路段嘅距離、OSRM 行車估算、建議預留時間（已加泊車／步行／假期緩衝）及備註；另列金巴班次、港車北上過關／候車時間另計。
- 路線幾何及行車時間由 **OSRM demo（OpenStreetMap 資料）** 於 2026-12-19 查詢；不含交通、過關、候車、泊車及步行時間。酒店座標用中冶口岸大廈一帶約數；Pickleball 場地未定，位置及相關路線為假設（虛線示意），車程待確認。實際以高德／百度導航、官方 App 及現場為準。
- 新增檔案：`map.js`（Leaflet 初始化、路線／標記／日數 filter、SPA resize）、`map-data.js`（9 個點、8 段 OSRM 路線幾何及時間）、`vendor/leaflet/`（Leaflet 1.9.4 JS/CSS/images，本地 vendor）；`app.js` 切換至 `#map` 時初始化及 invalidateSize。

## 2026-12-19 更新（v10 食市相片牆）

- **「食市推介」加入 50 幅相片／插圖**：25 幅真實食物／餐廳／街市參考（Wikimedia Commons，CC／CC0，逐張署名）＋25 幅本機 AI 生成水彩食物插圖，**50 : 50**。
- 食市圖集分 5 組：A 點心與早茶、B 燒味與海鮮、C 街市與大排檔、D 粥粉麵與茶餐廳、E 甜品與飲品（每組 5 真實＋5 AI）。
- 食市篩選按鈕：「全部 50／真實 25／AI 生成 25」；與「圖集」分頁篩選互相獨立。
- 全站內容圖片現共 **98 幅＝49 真實＋49 AI（維持 50 : 50）**：行程圖集 48 幅（24＋24）＋食市圖集 50 幅（25＋25）。用家提供嘅「行程海報」另行標示，不計入比例。
- 真實食物照片只作同類食物／場景示意，並非本次行程或指定餐廳拍攝；AI 食物插圖為想像示意，非實景。全部於 caption／資料來源標明。

## 2026-12-18 更新（v8／v9）

- 行程深度調整：七個會合時間、群組分工、Day 4 A/B 決策截止、3 架車泊車與車牌登記、checklist 新剔項。
- 交通：2 家港車北上自駕；我們一家金巴＋12/25 12:00 口岸店租 5 座 SUV（12/28 12:00 還車）；第 4 家同行（可夾車或搭的士／酒店接送）；酒店 4 間房 × 3 晚，預留 2 港車＋1 租車共 3 個車位。
- 行程圖集：Day 1–4 每頁 12 幅（6 真實＋6 AI），共 48 幅；有 filter「全部 48／真實 24／AI 24」。
- 用家提供「行程海報」保留，另行標示。

## 內容

- `index.html` — 單頁網站（13 個 SPA views；不需 build）
- `styles.css` — 版面、responsive（container queries 令時間表於窄螢幕變卡片）、SPA transition、圖集／徽章／列印樣式
- `app.js` — hash 路由 SPA、行程圖集＋食市圖集篩選（scoped）、出發清單剔號（localStorage，只存使用者裝置）、列印按鈕
- `map.js`、`map-data.js`、`vendor/leaflet/` — 行程互動地圖（Leaflet 1.9.4 本地檔案、OpenStreetMap 圖磚）＋OSRM 路線資料；SPA `#map` 分頁
- `assets/cute-map-desktop.svg`、`assets/cute-map-mobile.svg` — Q 版四色路線圖（桌面／手機版；已 inline 入 `index.html` 的 `#cute-map`，由 `make_cute_map.py` 生成）
- `favicon.ico`、`favicon.svg`、`assets/favicon-*.png`、`assets/apple-touch-icon.png`、`assets/icon-192.png`、`assets/icon-512.png`、`site.webmanifest` — 小 icon（深青底、橙紅太陽＋奶油色帆船），用於瀏覽器分頁 favicon、Apple Touch Icon、PWA manifest 及頂部 menu 品牌小圖
- `assets/` — 100 個引用圖片檔：
  - `real-*.jpg`（24 幅）＋ `food-*.jpg`（25 幅）— 真實實景／食物參考照片，署名及授權見 `real-photo-credits.json` 及網站「資料來源」
  - `ai-*.jpg`（49 幅）— 本機 AI 生成水彩插圖（行程 24 幅＋食物 25 幅）
  - `itinerary-poster.jpg` / `itinerary-poster-thumb.jpg` — 用家提供的手繪風行程海報
- 生成器及 prompts：工作區 `gen_illustrations.py`、`ai_illustration_prompts.json`、`ai_illustration_prompts_v2.json`、`ai_food_prompts.json`（另 fix 版 `ai_food_prompts_fix.json`、`ai_food_prompts_fix2.json`）；全部 2026-12-18–19 由本機 ComfyUI-Zluda 0.48＋DreamShaper_8 生成（768×512、24 steps、cfg 7、dpmpp_2m + karras、水彩旅遊手帳風）。

## 圖片授權

- 真實照片共 **49 幅**（行程 24＋食市 25），全部來自 Wikimedia Commons，採用 CC BY／CC BY-SA／CC0／公有領域；完整原作標題、作者、授權連結及用途見 `real-photo-credits.json` 和網站「資料來源」分頁（49 行署名表）。相片只作等比例縮放、輕微裁切及 JPEG 壓縮。
- 真實照片係網上實景／同類活動／食物參考，**並非本次行程或指定餐廳拍攝**。
- AI 插圖共 **49 幅**（行程 24＋食市 25）為本機生成，非實景；已於每幅圖加上「AI 生成」徽章及說明。

## 其他資料來源

- 金巴班次：港珠澳大橋穿梭巴士官網 https://www.hzmbus.com/（2026-12-16 查閱）
- 長隆海洋王國園內餐廳：官網「餐飲與購物」頁 https://www.chimelong.com/zh/oceankingdom/foodshopping/（2026-12-16 查閱）
- 其他餐廳／商場／泊車收費：整理為區位同食法建議，沒有虛構店名、電話或價錢
- 港車北上安排：以運輸署／港珠澳大橋管理局及內地口岸官方最新公佈為準

## 免責

- 私人行程整理，非官方旅遊指南；資料截至 2026-12-19，班次、票價、開放時間、餐廳安排以官方當日公佈為準。
- 酒店名稱及地址：Center·楓雨高空雲端·Macau View雅居（珠海橫琴口岸店），福臨道中冶盛世國際廣場1098鋪，香洲區，珠海。
- 公開版已移除訂單編號、PIN、電話、電郵、信用卡、車牌等個人資料。
