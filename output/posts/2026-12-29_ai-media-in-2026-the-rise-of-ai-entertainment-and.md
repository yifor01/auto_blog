---
title: 'AI Media in 2026: The Rise of AI Entertainment and Interactive Worlds'
source: Latent Space
url: https://latent.space/p/ai-media-2026/
evidence_grade: B
insights:
  facts: 短劇產量成長，但熱門程度不等於持續受歡迎 根據報導引述的 Owl & Co 研究，在中國以外 16 個主要短劇 App 中，AI 生成內容佔新上架作品的比例，從第一季的
    3% 增至第三季的 67%。第三季付費短劇 App 觀看次數最高的 20 部作品中，有 18 部由 AI 生成；不過，ReelShort 上的真人作品更可能長期維持熱門。
    在互動模擬方面，報導稱 GWM Worlds 2 可生成 720p、每秒 24 影格的互動影片，並搭配同步的 48 kHz 音訊。素材未提供上述系統的延遲測試、硬體條件或對照結果。
  analysis: 選型取決於是要修改素材，還是持續生成世界 如果團隊主要處理已拍攝素材，針對重新打光與背景替換的工作流程可能更貼近需求；如果產品需要使用者持續改變動作，則可評估互動生成方式。後者還需要關注即時回應與世界脈絡能否維持，而不只是單張畫面或單段影片的品質。
  limitations: 觀看數與規格仍不足以證明製作效益 短劇數據反映上架佔比與觀看排名，不能單獨證明 AI 製作一定更便宜、品質更好，或能長期留住觀眾。互動世界的模型轉換與蒸餾細節、推論成本及完整測試條件也未在素材中交代。
  validation: 先用相同任務比較品質與回應時間 建議團隊選定一個實際任務，讓候選工作流程使用相同輸入與操作要求，再比較輸出一致性、回應時間與人工修改量。若目標是互動模擬，可另外檢查連續操作後，世界脈絡是否仍符合預期；這些都是導入前建議驗證的指標，而非報導已完成的測試。
title_zh: AI 娛樂走向互動世界
tldr: AI 影音從內容生成延伸至互動模擬，模型設計開始重視即時控制。
evidence:
- claim: 根據報導引述的 Owl & Co 研究，在中國以外 16 個主要短劇 App 中，AI 生成內容佔新上架作品的比例，從第一季的 3% 增至第三季的
    67%。第三季付費短劇 App 觀看次數最高的 20 部作品中，有 18 部由 AI 生成；不過，ReelShort 上的真人作品更可能長期維持熱門。
  excerpt: According to Owl & Co's research , AI-generated content went from accounting
    for just 3% of new releases across 16 leading microdrama apps outside China in
    Q1, to 67% in Q3.
model: gpt-6.1-terra
generated_at: '2026-12-29T01:16:57.235348'
score: 75
---

📌 AI 娛樂走向互動世界

TL;DR：AI 影音從內容生成延伸至互動模擬，模型設計開始重視即時控制。

🎣 **生成影片之後，下一步是讓世界回應操作**

AI 生成內容正在成為娛樂產品，而不只是製作工具。短劇的產量與觀看表現顯示了商業應用的潛力；另一端，生成模型也開始支援可隨使用者操作而變化的互動世界。

🧩 **短篇、連載與二次創作適合快速迭代**

Latent Space 指出，短篇、連載及二次創作驅動的娛樂形式，可能特別適合 AI 製作：創作者可以透過較靈活的工作流程，快速嘗試不同形式並大規模發布內容。

影視製作的另一條路線，是將模型用於既有素材的後製。報導指出，InterPositive 開發針對製作需求設計的模型，以拍攝期間取得的素材訓練，支援重新打光、調整構圖與替換背景等工作。這與直接生成整段影音不同，重點是修改已拍攝的內容。

🧩 **互動世界把生成流程接上持續變動的操作**

Runway 的 GWM Worlds 2 將影片生成延伸至互動模擬。依據報導，其處理流程包括：

1. 將雙向影片擴散模型（bidirectional video diffusion model）經後訓練轉為自回歸模型（autoregressive model）。
2. 使用蒸餾（distillation）達成即時推論。
3. 透過 WorldPrompt 格式，將持續存在的世界脈絡與動作串流分開；動作可在生成期間修改。

相較於生成一段預先設定的影片，這種設計讓生成過程能接收持續變動的動作。報導也提到，Google DeepMind 的 Genie 4 將 Gemini 納入推理層，在模擬進行時觀察並引導模擬，支援即時自然語言操控與角色對話。

📊 **短劇產量成長，但熱門程度不等於持續受歡迎**

根據報導引述的 Owl & Co 研究，在中國以外 16 個主要短劇 App 中，AI 生成內容佔新上架作品的比例，從第一季的 3% 增至第三季的 67%。第三季付費短劇 App 觀看次數最高的 20 部作品中，有 18 部由 AI 生成；不過，ReelShort 上的真人作品更可能長期維持熱門。

在互動模擬方面，報導稱 GWM Worlds 2 可生成 720p、每秒 24 影格的互動影片，並搭配同步的 48 kHz 音訊。素材未提供上述系統的延遲測試、硬體條件或對照結果。

💡 **選型取決於是要修改素材，還是持續生成世界**

如果團隊主要處理已拍攝素材，針對重新打光與背景替換的工作流程可能更貼近需求；如果產品需要使用者持續改變動作，則可評估互動生成方式。後者還需要關注即時回應與世界脈絡能否維持，而不只是單張畫面或單段影片的品質。

⚠️ **觀看數與規格仍不足以證明製作效益**

短劇數據反映上架佔比與觀看排名，不能單獨證明 AI 製作一定更便宜、品質更好，或能長期留住觀眾。互動世界的模型轉換與蒸餾細節、推論成本及完整測試條件也未在素材中交代。

🎯 **先用相同任務比較品質與回應時間**

建議團隊選定一個實際任務，讓候選工作流程使用相同輸入與操作要求，再比較輸出一致性、回應時間與人工修改量。若目標是互動模擬，可另外檢查連續操作後，世界脈絡是否仍符合預期；這些都是導入前建議驗證的指標，而非報導已完成的測試。

🔗 **來源**
- 標題：AI Media in 2026: The Rise of AI Entertainment and Interactive Worlds
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ai-media-2026/

#GenerativeAI #AIMedia #AIEntertainment #VideoGeneration #Microdrama #InteractiveWorlds #WorldModels #VideoDiffusion #ModelDistillation #RealTimeInference
