---
title: Code-driven AI illustrations are more useful than images from dedicated image
  models
source: Simon Willison
url: https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/
model: gpt-6.1-terra
generated_at: '2026-11-29T23:12:45.712095'
score: 79
---

📌 AI 寫程式生成插圖，為何更好編輯？

TL;DR：LLM 可用程式碼生成插圖，讓工程師直接修改文字與設計元素。

🎣 一張 AI 生成的海報看起來不錯，但如果標題放不進背景框，該怎麼修？相較於反覆要求影像模型重新生成，用程式碼定義的圖片提供了另一條路：直接修改造成問題的元素。

Simon Willison 在文章中認為，對許多設計任務而言，**可編輯性比單純產出影像更有價值**。

🧩 **從 SVG 海報開始，透過回饋逐步修正**

Willison 使用 Gemini 4 Neon 在 AI Studio 製作一張宣傳鴞鸚鵡（kakapo）復育計畫的 SVG 海報，提示模型先研究相關資訊，再採用 1970 年代的平面設計風格。

製作過程需要多次迭代：

1. 要求模型參考圖片，讓鴞鸚鵡的外觀，尤其是臉部，更貼近現實。
2. 指出文字無法放進膠囊形背景框，要求模型修正。
3. 持續回饋其他視覺問題，直到得到可用的海報。

作者指出，AI Studio 無法渲染 SVG，因此模型需要使用者協助指出視覺錯誤。作者也表示，海報中的數字來自 AI Studio 執行的 Google 搜尋，且他已逐一確認正確。

💡 **圖片由程式碼定義，修改與重用就有了抓手**

這張海報的關鍵不只是最終外觀，而是 SVG 中的內容仍可編輯。使用者可以直接修改 SVG 文字，也可以在 Inkscape、Adobe Illustrator 或 Boxy SVG 中進行視覺化編輯。

作者指出，SVG 只是其中一種形式。連接程式碼代理環境的模型，也能執行程式來生成圖片，或產出 HTML、CSS、2D HTML Canvas、Blender 腳本、WebGPU shader（著色器）及 PDF 等內容。只要視覺成果能以檔案或腳本輸出表示，就可能成為這類工作流程的目標。

相同的想法也適用於遊戲素材：以程式碼建立的 3D 模型、紋理與精靈圖（sprite），可以再透過修改程式碼來調整、重用或重新組合。

⚠️ **點陣圖適合另一類需求，版面控制仍有差異**

專用影像模型通常直接輸出點陣圖（bitmap）。Willison 指出，這類工具已能透過多輪對話編輯圖片並保留部分細節，但放大後仍可能出現視覺瑕疵；模型直接生成文字形狀，也不具備真正字型排版系統的相同一致性。

此外，平面圖片通常無法讓使用者直接操作個別元素或圖層。不過，作者在更新中補充，Ideogram 4.0 宣稱可透過結構化 JSON 提示提供邊界框版面控制，顯示影像模型的控制能力也在發展。

作者並未認為專用影像模型沒有用途：如果目標是擬真影像，它們仍有其位置。

🎯 **依照後續修改需求選擇生成方式**

如果成果需要反覆調整文字、版面或個別元素，可考慮讓 LLM 產出 SVG 或其他程式碼形式，再搭配人工檢視與編輯工具修正。尤其在模型無法自行渲染成果時，提供明確的視覺回饋仍是流程的一部分。

對解說圖、可編輯海報、UI 元件、視覺化與遊戲素材，Willison 認為程式碼生成是更值得考慮的做法；若追求擬真影像，則仍可選用專用影像模型。

🔗 **來源**
- 標題：Code-driven AI illustrations are more useful than images from dedicated image models
- 作者／機構：Simon Willison
- 連結：https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/

#AI #LLM #CodeGeneration #SVG #GenerativeAI #VisualDesign #ImageGeneration #CreativeCoding #GameAssets #EditableGraphics
