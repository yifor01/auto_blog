---
title: Code-driven AI illustrations are more useful than images from dedicated image
  models
source: Simon Willison
url: https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/
model: gpt-6.1-terra
generated_at: '2026-12-08T06:03:12.590315'
score: 79
---

📌 用程式生成圖片，為何更好編輯？

TL;DR：LLM 用程式產生圖像，讓設計結果更容易直接修改與重用。

🎣 **圖片生成後，能否修改其中一個元素？**

AI 可以透過多輪對話修改圖片，但如果你只想精確調整一段文字或一個圖形，直接操作設計元素可能更方便。

Simon Willison 認為，文字輸出型 LLM 的視覺設計能力正在提升。讓模型撰寫程式碼來產生圖像，重要的不只是結果好不好看，而是產出之後仍可編輯。

🧩 **從 SVG 海報到可反覆修改的設計**

Willison 使用 Gemini 4 Neon 在 AI Studio 製作一張宣傳鴞鸚鵡復育計畫的海報。他要求模型先查資料，再以 1970 年代的平面設計風格建立 SVG。

過程並非一次完成：他要求模型參考圖片，讓鴞鸚鵡的臉更寫實，也指出部分文字沒有放進膠囊形區塊，需要調整。由於 AI Studio 不會直接渲染 SVG，模型需要使用者協助指出視覺錯誤。

作者表示，AI Studio 用 Google 搜尋海報中的數字，他也檢查過這些數字。最終結果的關鍵是 **SVG 中的內容可以編輯**：使用者可以直接修改文字，也能用 Inkscape、Adobe Illustrator 或 Boxy SVG 進行視覺編輯。

💡 **程式碼讓圖像資產更容易重用**

SVG 只是其中一種選擇。Willison 指出，接上程式代理（coding agent）環境的模型可以執行程式，產生多種形式的視覺內容，包括 HTML 與 CSS、2D HTML Canvas、Blender 腳本、WebGPU shader 和 PDF。

同樣的概念也適用於遊戲資產。作者表示，模型已能透過撰寫程式碼建立品質足夠的 3D 模型、紋理與精靈圖（sprites）；後續調整、重用或重新混搭時，可以再由模型修改程式碼。

⚠️ **可編輯性有優勢，但不取代所有圖片模型**

Willison 指出，直接輸出點陣圖的圖片模型，近來已能在多輪編輯中保留更多細節，但放大時仍可能出現瑕疵。由於圖片中的文字形狀是由模型直接產生，也不像使用真實字型的排版系統那樣具有一致性。

直接輸出的圖片通常是平面的，使用者不能像操作可編輯設計那樣，直接控制個別元素或圖層。不過，作者後續補充，Ideogram 4.0 宣稱可透過結構化 JSON 提示提供邊界框版面控制。

對於寫實影像，Willison 認為專門的圖片模型仍有其用途；至於說明圖、可編輯海報、UI 元件、視覺化與遊戲資產，他更傾向使用程式生成圖像。這是作者的使用判斷，並非系統性比較結果。

🎯 **依後續修改需求選擇輸出方式**

如果交付後還需要調整文字、圖形或版面，可以考慮讓模型產生可編輯的 SVG 或其他程式化成果，再由人或模型繼續修改。同時，若模型使用的環境無法渲染結果，就需要把視覺檢查納入迭代流程。

🔗 **來源**
- 標題：Code-driven AI illustrations are more useful than images from dedicated image models
- 作者／機構：Simon Willison
- 連結：https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/

#AI #LLM #CodeDrivenDesign #SVG #GenerativeAI #VisualDesign #CodingAgents #ImageGeneration #GameAssets #EditableGraphics
