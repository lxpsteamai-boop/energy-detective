# 省電偵探事務所（GitHub 版）

力行國小 40 週年校慶・永續教科書《舒適體感的聰明用電訣竅》舒適節能行動的遊戲網站。
這個資料夾是**獨立運作**的版本：放在 GitHub Pages 上，不需要 claude.ai，也不需要任何伺服器。

## 網址怎麼用

上線後的網址會是 `https://你的帳號.github.io/儲存庫名稱/`，後面加上下列文字，可以直接打開指定的偵探社（適合做成 QR 海報）：

| 網址結尾 | 打開 |
|---|---|
| （不加） 或 `#home` | 主頁（完整版） |
| `#low` | 低年級偵探社 |
| `#mid` | 中年級偵探社 |
| `#high` | 高年級偵探社 |

主頁、三個偵探社在**同一個網頁**裡切換，所有人數也記在同一個地方。

## 第一次上傳（約 10 分鐘）

1. 到 <https://github.com> 註冊或登入，按右上角「＋」→「New repository」。
2. 儲存庫名稱例如 `lixing-energy-detective`，選 **Public**，按「Create repository」。
3. 上傳檔案（二選一）：
   - **建議：GitHub Desktop**：安裝 GitHub Desktop → 把儲存庫 Clone 到電腦 → 把這個資料夾裡的**所有檔案和資料夾**複製進去 → 按「Commit to main」→「Push origin」。
   - **網頁上傳**：在儲存庫頁面按「Add file」→「Upload files」，把檔案拖進去。網頁一次最多 100 個檔案，請分 2～3 次上傳（例如先傳 `index.html`、`config.js`、`css`、`js`、`tools`、`images`、`promo`，再傳 `rpg`、`scene`、`laser`）。資料夾可以直接拖曳，會保留資料夾結構。
4. 到儲存庫的「Settings」→ 左邊「Pages」→ Source 選「Deploy from a branch」，Branch 選 `main`、資料夾選 `/ (root)`，按「Save」。
5. 等 1～3 分鐘，頁面上方會出現網址。打開後先用學校電腦試玩一次。

> `.nojekyll` 是給 GitHub 看的空白檔，請一起上傳（若看不到，在檔案總管開啟「顯示隱藏的項目」）。

## 檔案結構

```
index.html          網頁骨架（一般不用改）
config.js           ★ 常改的設定都在這裡
css/style.css       樣式
js/game.js          遊戲主程式
images/             各年段主視覺、任務卡、偵探筆記、背景音樂
promo/              漫畫、海報、書籤、貼紙、徽章、Logo、影片
rpg/                RPG 冒險的角色、魔物、背景、特效
scene/              各案件的場景插圖
laser/              雷雕圖案（PNG 原圖供下載）
tools/make-passcode.html  產生新的老師通行碼
```

## 常見修改

### 改設定（Logo 顯示日期、校犬名字、標籤文字）
打開 `config.js`，照註解修改，存檔後上傳覆蓋即可。

### 換宣導模式的老師通行碼
1. 用瀏覽器打開 `tools/make-passcode.html`（直接在電腦上雙擊也可以）。
2. 輸入新的通行碼，按「產生」。
3. 把產生的兩行（salt、hash）貼到 `config.js` 的 `teacherGate` 裡取代舊的，上傳。

通行碼本身不會存在網站裡，請自己記好、只告訴帶宣導的老師。

### 換圖片、影片、音樂
用**同樣的檔名、同樣的格式**覆蓋原檔案再上傳即可，程式不用改。例如換高年級主視覺就覆蓋 `images/g_hero_H.webp`。

### 改遊戲內容
內容都在 `js/game.js`，用編輯器（建議 VS Code）搜尋下列關鍵字：

| 想改的內容 | 搜尋 |
|---|---|
| 五個案件的標題、說明、年段 | `var CASES` |
| 漫畫的台詞與小測驗 | `var COMICS` |
| 偵探筆記快問 | `var NOTE` |
| 知識任務 | `var KNOW` |
| 宣導模式每個年級的流程與時間 | `var CLASS_PLAN` |
| 永續教育宣言 | `manifesto: {` |
| 海報清單 | `var POSTERS` |
| 徽章 | `var BADGES` |
| 稱號等級 | `var TIERS` |
| 一週挑戰項目 | `var WEEK_ITEMS` |
| 校園自由探險的物件 | `var XOBJ` |

改程式前建議先在自己電腦測試：用 VS Code 打開這個資料夾，安裝「Live Server」外掛，對 `index.html` 按右鍵「Open with Live Server」。

也可以請 ChatGPT、Gemini、Claude 等 AI 協助修改；`js/game.js` 很大，請 AI 一次只改一個功能，並告訴它要搜尋的關鍵字。

## 和 claude.ai 版的差異

- **共用簽名板、全部裝置的使用人數**：GitHub 沒有資料庫，這兩項只記在每台裝置自己的瀏覽器。要彙整全校人數，之後可以改接學校的 Google Apps Script。
- **擁有者免通行碼**：GitHub 版沒有登入，所有老師都要輸入通行碼。
- **結尾影片 `promo/film_ending.mp4`**：這個檔案超過工具的傳輸上限，沒有包含在這個資料夾裡。沒有這個檔時，遊戲會自動略過結尾影片，其他功能不受影響。若有原始影片檔，放到 `promo/film_ending.mp4` 再上傳即可。

## 注意

- 儲存庫是公開的，**不要放學生名單、成績或任何個資**。
- 三菱電機、永續教科書的 Logo 依合作約定使用；上傳前請確認合作單位同意 Logo 放在公開網站。
