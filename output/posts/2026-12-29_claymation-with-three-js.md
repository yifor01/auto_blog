---
title: Claymation with Three.js
source: Hacker News
url: https://github.com/fournarin/claymation
evidence_grade: B
insights:
  validation: 可透過代理產片，也能直接編輯場景 安裝代理 skill 的指令是： ```bash npx skills add fournarin/claymation
    ``` 接著可以要求代理製作場景，例如「一隻黏土貓在窗臺上睡覺，雨水沿玻璃流下，製作成 6 秒循環影片」。README 列出 Claude Code、Codex
    和 Cursor 等支援工具；環境需要 Node 22.20 以上版本，輸出影片則需要 ffmpeg。 不使用代理時，也可以在 playground 編輯場景，或安裝套件自行撰寫：
    ```bash npm install claymation three@0.162.0 ``` 專案支援將場景輸出為 MP4、WebP、GIF、靜態圖片或
    GLB，也能嵌入網頁即時播放。
  facts: 測試場景耗時 3 至 21 分鐘 README 表示，專案測試中，一個場景由代理製作需要 3 至 21 分鐘，並公開了包含失敗案例的執行紀錄。專案附帶的四個場景經過多輪人工打磨；素材未提供不同工具之間的品質或耗時比較數據。
  analysis: 適合需要可修改場景的團隊 如果團隊希望在網頁中呈現黏土風角色，並透過程式調整形狀與動作，Claymation 提供了可探索的做法。不過，代理產生場景後仍可能需要人工修改；附帶範例經過多輪打磨，不能直接視為單次生成的預期品質。
  limitations: 無畫面算繪有版本限制，複雜角色仍困難 README 指出，代理在沒有瀏覽器或螢幕的環境中製作影片時，命令列需要 Three.js 0.162；自行放在網頁上則可使用較新版本。細節較多的場景在顯示第一個畫面前，需要數秒建立形狀；手部與人臉也很難做好。
    素材沒有提供品質評估指標或與影片模型的實測比較，因此無法判定兩者在特定任務上的整體優劣。
title_zh: 用程式捏出黏土風動畫
tldr: Claymation 結合 Three.js 與編碼代理，用程式建立可編輯的黏土風場景。
evidence:
- claim: npm install claymation three@0.162.0
  excerpt: 'Without an agent Edit a scene in the playground , or use the kit from
    npm: npm install claymation three@0.162.0 // bunny.js export const meta = { seconds
    : 2 , light : ''studio'' , set : { backdrop : 0xf3c871 } , lens : { vignette :
    0 , blur : 0 } } ; export function build ( { kit , scene , camera , aspect } )
    { const { sd , op , piece , eye } = kit ; kit .'
- claim: README 指出，代理在沒有瀏覽器或螢幕的環境中製作影片時，命令列需要 Three.js 0.162；自行放在網頁上則可使用較新版本。細節較多的場景在顯示第一個畫面前，需要數秒建立形狀；手部與人臉也很難做好。
  excerpt: 'Without an agent Edit a scene in the playground , or use the kit from
    npm: npm install claymation three@0.162.0 // bunny.js export const meta = { seconds
    : 2 , light : ''studio'' , set : { backdrop : 0xf3c871 } , lens : { vignette :
    0 , blur : 0 } } ; export function build ( { kit , scene , camera , aspect } )
    { const { sd , op , piece , eye } = kit ; kit .'
model: gpt-6.1-terra
generated_at: '2026-12-29T01:15:06.812189'
score: 81
---

📌 **用程式捏出黏土風動畫**

TL;DR：Claymation 結合 Three.js 與編碼代理，用程式建立可編輯的黏土風場景。

🎣 描述一隻在窗邊熟睡的黏土貓，就能製作動畫；但這次產生影片的不是影片模型，而是編碼代理寫出的場景程式碼。

這讓創作方式多了一個選擇：與其反覆調整提示詞，也可以直接修改形狀、動作與場景設定。

🧩 **形狀、燈光與動作都由程式建立**

Claymation 是一套 Three.js 黏土風工具組，附有教導編碼代理使用它的 skill。使用者描述場景後，代理會建立形狀、設定燈光、製作動畫並算繪影片。README 指出，所有形狀都以程式碼建立，不需下載模型，也不使用影片 AI。

範例程式透過 `sd` 建立橢球、膠囊等形狀，再用 `op` 將形狀融合；`piece` 則為形狀指定範圍與顏色。動畫的 `update` 函式每秒呼叫 12 次，可以調整角色位置、壓縮形變與旋轉。

黏土質感不只來自平滑外形，還包括凸塊、指壓凹痕、融合接縫與表面指紋。場景搭配暖色燈光、紙張背景與微距鏡頭效果；每次姿勢改變時，表面也會略微變化，模擬手工觸碰的感覺。

🎯 **可透過代理產片，也能直接編輯場景**

安裝代理 skill 的指令是：

```bash
npx skills add fournarin/claymation
```

接著可以要求代理製作場景，例如「一隻黏土貓在窗臺上睡覺，雨水沿玻璃流下，製作成 6 秒循環影片」。README 列出 Claude Code、Codex 和 Cursor 等支援工具；環境需要 Node 22.20 以上版本，輸出影片則需要 ffmpeg。

不使用代理時，也可以在 playground 編輯場景，或安裝套件自行撰寫：

```bash
npm install claymation three@0.162.0
```

專案支援將場景輸出為 MP4、WebP、GIF、靜態圖片或 GLB，也能嵌入網頁即時播放。瀏覽器繪圖功能則不需安裝、不會上傳內容，並支援手機。

🧩 **程式場景可直接修改，影片模型適合更複雜畫面**

README 將兩種做法的差異放在編輯與呈現方式：Claymation 的場景可修改程式碼，網頁版本也能即時執行與互動；使用影片模型時，若要修改內容，則可能需要重新提示。

作者也指出，影片模型更適合群眾、真人臉孔或飛越城市的鏡頭；Claymation 的定位是近距離觀看的小型場景與少數角色。

📊 **測試場景耗時 3 至 21 分鐘**

README 表示，專案測試中，一個場景由代理製作需要 3 至 21 分鐘，並公開了包含失敗案例的執行紀錄。專案附帶的四個場景經過多輪人工打磨；素材未提供不同工具之間的品質或耗時比較數據。

💡 **適合需要可修改場景的團隊**

如果團隊希望在網頁中呈現黏土風角色，並透過程式調整形狀與動作，Claymation 提供了可探索的做法。不過，代理產生場景後仍可能需要人工修改；附帶範例經過多輪打磨，不能直接視為單次生成的預期品質。

⚠️ **無畫面算繪有版本限制，複雜角色仍困難**

README 指出，代理在沒有瀏覽器或螢幕的環境中製作影片時，命令列需要 Three.js 0.162；自行放在網頁上則可使用較新版本。細節較多的場景在顯示第一個畫面前，需要數秒建立形狀；手部與人臉也很難做好。

素材沒有提供品質評估指標或與影片模型的實測比較，因此無法判定兩者在特定任務上的整體優劣。

🎯 **建議用同一場景比較修改成本**

若要評估是否導入，可選一個小型循環場景，分別用 Claymation 與現有做法製作，固定場景描述、長度及輸出需求。建議記錄完成時間、人工修改次數與最終畫面是否符合需求，再決定是否適用。

🔗 **來源**
- 標題：Claymation with Three.js
- 作者／機構：_doctor_love
- 連結：https://github.com/fournarin/claymation

#Claymation #ThreeJS #CodingAgents #Animation #ProceduralModeling #WebGraphics #JavaScript #CreativeCoding #VideoRendering #OpenSource
