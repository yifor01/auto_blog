---
title: '[AINews] Nano Banana 3: Editability is All You Need'
source: Latent Space
url: https://latent.space/p/ainews-nano-banana-3-editability-is-all-you-need/
model: gpt-6.1-terra
generated_at: '2026-12-10T07:06:28.753952'
score: 95
---

📌 Google DeepMind 強化圖像分層編輯

TL;DR：Nano Banana 3 主打精準編輯與圖層拆分，讓工程師能建構逐步修改圖像的流程。

🎣 修改圖片的一個細節，卻破壞了原本滿意的部分，是圖像生成工具常見的難題。Google DeepMind 推出的 Nano Banana 3（NB3）把重點放在編輯與精準控制，而非單純提升生成能力。

🤔 **從產生圖片轉向保留可修改空間**

NB3 支援隔離物件、將場景拆成圖層，以及建立透明背景。Google DeepMind 宣稱，模型針對逐步編輯設計，並強調角色一致性與多輪編輯的可靠性。

報導也提到，圖像分層編輯並非全新概念：先前已有 Qwen-Image 相關應用。NB3 的特色，是將這類能力整合到同時提供生成與精準編輯的模型中。

🧩 **圖層、色彩與感知能力整合進模型**

NB3 提供的能力包括：

- 原生透明 PNG（RGBA）、遮罩，以及 3 至 6 層的圖層拆分。
- 可編輯 SVG，以及精確的 HEX 色碼和指定字型控制。
- 每次請求最多使用 14 張參考圖片。
- 以自然語言引導二維實例分割、尺度深度估計與三維表面法線等感知任務。

模型支援原生 1K、2K 生成，並可依產品提供的功能放大至 4K 或 8K。素材未提供模型架構或訓練方法的具體細節。

📊 **編輯排名領先，純文字生成相對較弱**

報導指出，NB3 在 Arena 的多圖編輯排名從第 10 升至第 2，可編輯 SVG 表現居首；純文字生成圖片則排名第 7。

另一項 Roboflow 初步分割測試中，NB3 的準確率排名第三，但速度最快、成本最低。這項測試只涵蓋少量圖片，結果仍有待更多實驗驗證。

⚠️ **選取式修改仍可能影響其他內容**

有測試要求模型只改變椅子的顏色，結果椅子變綠了，畫面中的花卻消失。這顯示即使模型主打精準編輯，仍不能假設未指定的內容一定會完整保留。

另一位取得上市前使用權的測試者指出，自訂可重用樣式在匯入參考素材時仍有不夠順暢的地方，建議交付前檢查實際匯出結果。

🎯 **用多輪小步驟編輯，並在交付前驗證**

對工程師而言，可以考慮把複雜修改拆成多個可檢查步驟，逐輪確認目標物件與其他內容是否保持正確；若使用圖層或透明素材，也應檢查最終匯出檔案。

NB3 已提供於 Gemini API 付費方案與 AI Studio，1K 圖像價格從每張 0.034 美元起。報導中的 API 注意事項建議：執行 8K 放大、圖層拆分或 SVG 作業時，將用戶端逾時設定為 300 秒；產生透明 PNG 時，提示詞避免提及棋盤格與背景顏色。

🔗 **來源**
- 標題：[AINews] Nano Banana 3: Editability is All You Need
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ainews-nano-banana-3-editability-is-all-you-need/

#NanoBanana3 #GoogleDeepMind #ImageEditing #ImageGeneration #GenerativeAI #ImageLayers #SVG #Segmentation #GeminiAPI #ComputerVision
