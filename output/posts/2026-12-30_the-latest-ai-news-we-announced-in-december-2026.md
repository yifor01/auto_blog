---
title: The latest AI news we announced in December 2026
source: Google AI Blog
url: https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-december-2026/
evidence_grade: B
insights:
  facts: 效能與價格數字來自 Google，測試細節仍有限 Google 宣稱，Helium 在內部測試的即時程式設計估計成本降低 20% 至 30%，但摘要未明確交代該項成本比較的基準。Decision
    2 則在 Artificial Analysis Decision Index 提升 13 分，並以每百萬輸入 token 0.10 美元計價、不收輸出 token
    費用；摘要未提供該指標的完整測試條件。
  analysis: 任務輸出形式會影響模型選擇 如果團隊需要生成內容，Helium 的輸出 token 與成本宣稱值得納入評估；如果任務只需要對既定選項評分，Decision
    2 的機率輸出可能更合適。實際代價仍取決於工作負載、輸入規模與可接受的錯誤率。
  limitations: 較少 token 或更高分，不等於所有任務都更好 目前素材缺少完整基準、測試資料與品質衡量方式，無法據此確認 Helium 在特定任務的回答品質，也無法驗證
    Decision 2 的機率校準程度。Google 的數字應視為供應商提供的初步資訊。
  validation: 建議用自身任務比較品質、延遲與成本 導入前可選取一組代表性任務，在相同輸入與評分標準下比較現行方案和新模型，記錄結果品質、延遲及總成本。對
    Decision 2，也可檢查輸出的機率與實際結果是否一致。這是驗證建議，並非已完成的測試。
title_zh: Google 十二月 AI 更新：更少 Token 與直接評分
tldr: Google 更新多種 AI 模型，工程師可關注推論成本與任務適配。
evidence:
- claim: Google 表示，Gemini Helium 建立在 Gemini Hydrogen 的基礎上，達到與 Hydrogen 相同的頂尖智慧評分，同時使用的輸出
    token 減少超過 40%。Google 也宣稱，Helium 的延遲與成本更低。
  excerpt: We wrapped our (rather busy) Q4 with the elite-level intelligence of Gemini
    Helium , which matches our top intelligence scores while using over 40% fewer
    output tokens.
- claim: 在內部測試中，Helium 的即時程式設計估計成本降低 20% 至 30%。不過，摘要沒有交代測試工作負載、智慧評分的評估方式，或延遲數值，因此還無法判斷結果能否延伸到特定團隊的任務。
  excerpt: It matches Hydrogen’s top intelligence score while using over 40% fewer
    output tokens, and cuts estimated live coding costs by 20% to 30% in internal
    tests.
- claim: '- Nano Banana 3：可針對個別物件編輯，並支援拆分可編輯圖層、產生透明背景，以及在多輪編輯中維持主體一致性；放大解析度最高至 8K。'
  excerpt: You can split visuals into editable layers, generate transparent backgrounds,
    and keep subjects consistent across multi-turn edits, all with upscaling up to
    8K.
- claim: Google 宣稱，Helium 在內部測試的即時程式設計估計成本降低 20% 至 30%，但摘要未明確交代該項成本比較的基準。Decision
    2 則在 Artificial Analysis Decision Index 提升 13 分，並以每百萬輸入 token 0.10 美元計價、不收輸出 token
    費用；摘要未提供該指標的完整測試條件。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-30T22:54:29.018233'
pinned: true
---

📌 **Google 十二月 AI 更新：更少 Token 與直接評分**

TL;DR：Google 更新多種 AI 模型，工程師可關注推論成本與任務適配。

模型能力提升，不一定只能靠產生更長的回答。Google 宣稱 Gemini Helium 在達到前代頂尖智慧評分的同時，使用更少的輸出 token；另一個模型 Gemini Decision 2 則直接輸出機率分數，而非逐字生成回答。

這兩項更新指向不同的工程需求：前者仍以生成回應為主，後者則面向有明確選項或評分標準的決策任務。

🧩 **Helium 延續生成式回應，但使用更少輸出 token**

Google 表示，Gemini Helium 建立在 Gemini Hydrogen 的基礎上，達到與 Hydrogen 相同的頂尖智慧評分，同時使用的輸出 token 減少超過 40%。Google 也宣稱，Helium 的延遲與成本更低。

在內部測試中，Helium 的即時程式設計估計成本降低 20% 至 30%。不過，摘要沒有交代測試工作負載、智慧評分的評估方式，或延遲數值，因此還無法判斷結果能否延伸到特定團隊的任務。

Helium 正逐步推出至 Gemini API、Google AI Studio 等服務。

🧩 **Decision 2 不逐字回答，而是直接輸出機率分數**

Gemini Decision 2 接收文字、圖片、音訊、影片或 PDF，並針對是非題、選擇題或依評分規準判斷的問題，在單一步驟直接輸出經校準的機率分數。

這與逐字生成完整回答的方式不同。若應用程式需要的是選項評分，而非自然語言解釋，這種輸出形式可能較貼近需求；但素材沒有提供機率校準方法、具體延遲數值或完整評估條件。

🧩 **影像與音樂工具轉向局部編輯**

Google 也介紹了兩種創作模型：

- **Nano Banana 3**：可針對個別物件編輯，並支援拆分可編輯圖層、產生透明背景，以及在多輪編輯中維持主體一致性；放大解析度最高至 8K。
- **Lyria 4**：在生成音符前規劃歌曲，將曲目拆成帶時間戳記的段落並識別樂器，讓使用者能修改單一主歌或音軌，而不必從頭製作。

兩者都提供局部修改能力，但素材沒有列出比較基準或編輯品質的量化結果。

📊 **效能與價格數字來自 Google，測試細節仍有限**

Google 宣稱，Helium 在內部測試的即時程式設計估計成本降低 20% 至 30%，但摘要未明確交代該項成本比較的基準。Decision 2 則在 Artificial Analysis Decision Index 提升 13 分，並以每百萬輸入 token 0.10 美元計價、不收輸出 token 費用；摘要未提供該指標的完整測試條件。

💡 **任務輸出形式會影響模型選擇**

如果團隊需要生成內容，Helium 的輸出 token 與成本宣稱值得納入評估；如果任務只需要對既定選項評分，Decision 2 的機率輸出可能更合適。實際代價仍取決於工作負載、輸入規模與可接受的錯誤率。

⚠️ **較少 token 或更高分，不等於所有任務都更好**

目前素材缺少完整基準、測試資料與品質衡量方式，無法據此確認 Helium 在特定任務的回答品質，也無法驗證 Decision 2 的機率校準程度。Google 的數字應視為供應商提供的初步資訊。

🎯 **建議用自身任務比較品質、延遲與成本**

導入前可選取一組代表性任務，在相同輸入與評分標準下比較現行方案和新模型，記錄結果品質、延遲及總成本。對 Decision 2，也可檢查輸出的機率與實際結果是否一致。這是驗證建議，並非已完成的測試。

🔗 **來源**
- 標題：The latest AI news we announced in December 2026
- 作者／機構：Google — News from Google Team
- 連結：https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-december-2026/

#GoogleAI #Gemini #LargeLanguageModels #MultimodalAI #ModelEvaluation #Inference #AICost #ImageEditing #MusicGeneration #MachineLearning
