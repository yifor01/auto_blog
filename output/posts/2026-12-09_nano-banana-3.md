---
title: Nano Banana 3
source: Hacker News
url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/
model: gpt-6.1-terra
generated_at: '2026-12-09T02:53:35.243773'
score: 77
---

📌 Google 圖像模型支援分層精準編輯

TL;DR：Nano Banana 3 支援物件分離與分層編輯，可用 API 建立更精細的圖像工作流程。

🎣 修改海報標題，不一定要重做整張圖。Google 推出的 Nano Banana 3 把編輯焦點縮小到物件、文字與圖層，讓使用者逐步調整畫面，同時盡量維持其他部分不變。

🧩 **從單一物件到可編輯圖層**

Google 表示，Nano Banana 3 能辨識場景中的物件、主體與細節，並提供多種編輯方式：

- **物件分離**：以點擊、塗畫或文字提示指定物件，模型辨識其像素邊界，讓使用者編輯目標而不改動場景其他部分。
- **圖層拆分**：透過提示將平面圖片拆成背景、物件與文字等圖層，並補上原本被遮住的畫面。
- **顏色與字型控制**：指定十六進位色碼重新著色，或以字型名稱調整文字樣式。
- **透明背景**：建立透明背景的貼圖、圖示與素材，也能從現有圖片中擷取主體。

在 Gemini API 或 Google Flow 中，使用者也可要求輸出 SVG 向量檔，直接改寫、調整樣式或移動檔案中的文字。Google 表示，這類輸出還能支援場景效果，例如隨背景變化的反射，以及貼合曲面的標籤。

💡 **多輪修改強調主體與構圖一致性**

除了局部編輯，Nano Banana 3 也強調多輪提示（multi-turn prompting）下的一致性：使用者可以逐步修改場景，同時維持角色、產品與整體構圖。模型也支援以多張參考圖片維持視覺風格，並可翻譯既有圖片中的文字。

輸出方面，Google 列出原生 1K、2K 圖像，以及最高至 4K、8K 的升頻選項。圖片也可調整為不同長寬比。

⚠️ **功能依產品而異，圖像附帶來源標記**

Google 指出，上述新功能可透過 Nano Banana 3 API 使用，但各產品提供的功能不盡相同。文章未公開模型架構、訓練資料或量化評測結果，因此無法僅憑現有資訊比較各項改進的幅度。

Google 也表示，每張由 Nano Banana 3 產生或編輯的圖片都帶有不可察覺的 SynthID 浮水印與 C2PA Content Credentials，可用來查看圖像來源與編輯歷程。

🎯 **透過 API 與既有工具嘗試分層工作流程**

對需要反覆修改視覺素材的工程師與設計團隊而言，可以從物件分離、圖層拆分及 SVG 輸出評估整合方式。開發者可透過 Gemini API 付費方案使用；Google AI Studio 則支援付費 API 金鑰，或供 Google AI Pro、Ultra 訂閱者使用。

創作者也可在 Google Flow 嘗試，並留意 Adobe、Comfy、Figma Weave 等工具的整合情況；實際功能仍須以各產品提供的選項為準。

🔗 **來源**
- 標題：Nano Banana 3
- 作者／機構：Bea Alessio、Nicole Segaran／Google DeepMind
- 連結：https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/

#NanoBanana3 #GoogleDeepMind #ImageEditing #GenerativeAI #GeminiAPI #ImageGeneration #SVG #MultiTurnEditing #SynthID #C2PA
