---
title: Nano Banana 3 brings precise creative control to your images
source: Google DeepMind
url: https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/
model: gpt-6.1-terra
generated_at: '2026-12-09T02:47:31.867764'
score: 104
---

📌 Google DeepMind 圖像編輯走向分層控制

TL;DR：Nano Banana 3 支援局部編輯與分層，方便開發者建立可逐步調整的圖像工作流程。

🎣 生成圖片後，如果只想更改一行文字或移動一個物件，是否還得重新生成整張圖？

Google DeepMind 推出的 Nano Banana 3，將重點放在**保留既有場景的精準編輯**：使用者可以指定物件、拆分圖層，並透過多輪指令逐步修改。

🧩 **從指定物件到拆分圖層，降低重做範圍**

Google DeepMind 表示，Nano Banana 3 能辨識圖像中的物件、主體與細節，並提供數種編輯方式：

- **隔離物件**：透過點擊、塗畫或文字描述，辨識物件的像素邊界，針對單一物件編輯。
- **拆分圖層**：將平面圖像拆成背景、物件與文字等圖層，並填補原本被各部分遮住的內容。
- **控制顏色與字型**：以十六進位色碼重新上色，或指定字型調整文字樣式。
- **製作透明背景**：建立透明背景的貼圖、圖示與素材，也能從現有圖片中擷取主體。

這些能力讓編輯目標從「重新生成整張圖」轉向「調整指定部分」。例如，使用者可更換海報標題，同時保留版面配置。

💡 **SVG 輸出讓文字與場景效果可繼續調整**

透過 Gemini API 或 Google Flow 請求 SVG 輸出時，Nano Banana 3 可提供分層、可自訂的檔案。Google DeepMind 表示，使用者能直接在向量檔中改寫、重新設定樣式或移動文字。

場景效果也能隨內容調整，例如陰影移動、標籤貼合曲面，以及倒影對水等背景元素產生反應。

📊 **多輪編輯強調一致性，最高可放大至 8K**

除了局部控制，Nano Banana 3 也改善了逐步編輯時的指令遵循，以及角色和產品跨場景的辨識一致性。其他更新包括：

- 圖像內文字的呈現與翻譯。
- 使用多張參考圖維持視覺風格。
- 原生 1K、2K 輸出，並可放大至 4K、8K。
- 調整圖片長寬比。

這些是 Google DeepMind 公布的能力與改進；提供的素材未列出量化評測或比較數據。

🎯 **開發者可透過 Gemini API 付費方案整合**

對工程師而言，Nano Banana 3 的價值在於把物件隔離、圖層拆分與可編輯輸出納入圖像工作流程，而不只取得平面圖片。

開發者可透過 **Gemini API 付費方案**使用，也可在符合條件時透過 Google AI Studio 試用。Google DeepMind 提醒，API 提供的新功能在各產品中的可用性不盡相同。

素材亦指出，每張由 Nano Banana 3 生成或編輯的圖片都帶有不可見的 SynthID 浮水印與 C2PA Content Credentials，可用來查看圖像來源與編輯歷史。

🔗 **來源**
- 標題：Nano Banana 3 brings precise creative control to your images
- 作者／機構：Bea Alessio、Nicole Segaran／Google DeepMind
- 連結：https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/

#NanoBanana3 #GoogleDeepMind #ImageGeneration #ImageEditing #GenerativeAI #GeminiAPI #SVG #MultiTurnEditing #SynthID #C2PA
