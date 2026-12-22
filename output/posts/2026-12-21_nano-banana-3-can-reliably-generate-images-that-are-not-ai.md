---
title: Nano Banana 3 can reliably generate images that are not “AI Slop”
source: Max Woolf
url: https://minimaxir.com/2026/12/nano-banana-3/
evidence_grade: B
insights:
  facts: 公開排名、價格與作者觀察各有不同條件 素材指出，Arena.ai 的文字生成圖像排行榜由使用者比較兩張輸出並選出較喜歡的一張；作者查看時，Nano
    Banana 3 排名第 8，GPT-Image-2.5 Sunburst 排名第 1，Nano Banana 2.1 排名第 11。素材未提供比較次數或測試圖像數量。
    價格方面，作者列出的 Nano Banana 3 單張圖像價格為 1K 解析度 0.033 美元、2K 解析度 0.05 美元，與 2.1 相同。作者因額外細節而建議盡可能使用
    2K。
  analysis: 選型不只看排名，也要看自己的視覺目標 若團隊在意的是降低生硬光澤、改善光線與構圖，作者的比較提供了測試 Nano Banana 3 的理由；若工作流程依賴特定人物服裝或物件比例，則仍需要檢查輸出。選用
    2K 也代表每張圖像成本高於 1K，是否值得取決於額外細節對用途的價值。
  limitations: 「更少 AI 感」仍是主觀結論 作者承認圖像品質判斷反映個人品味，排行榜偏好也可能不同。素材沒有提供完整提示詞、測試次數或標準化評分，因此不足以證明模型能穩定產生符合所有人審美的圖像。
    作者也推測，品質改善可能與模型內部系統提示詞有關，但這只是可能的解釋，並非已證實的原因。Google 公布的部分評測結果缺少計算方式，無法據此判斷其推理能力對圖像品質的實際影響。
  validation: 建議用相同提示詞與人工檢查評估選型 實務上可選幾個代表性任務，固定提示詞與輸出解析度，比較現有模型和 Nano Banana 3。建議分別記錄文字遵循度、光線、物件比例與必要細節是否保留，再連同單張成本判斷是否適合導入；這是驗證建議，並非素材中已完成的測試。
title_zh: Nano Banana 3 能避開 AI 圖像感嗎？
tldr: 作者以既有提示詞測試 Nano Banana 3，為圖像生成選型提供參考。
evidence:
- claim: 價格方面，作者列出的 Nano Banana 3 單張圖像價格為 1K 解析度 0.033 美元、2K 解析度 0.05 美元，與 2.1 相同。作者因額外細節而建議盡可能使用
    2K。
  excerpt: ''
- claim: 若團隊在意的是降低生硬光澤、改善光線與構圖，作者的比較提供了測試 Nano Banana 3 的理由；若工作流程依賴特定人物服裝或物件比例，則仍需要檢查輸出。選用
    2K 也代表每張圖像成本高於 1K，是否值得取決於額外細節對用途的價值。
  excerpt: 1 Cost-wise Nano Banana 3 is the same as 2.1, at $0.033 for a 1K image
    but only $0.05 for a 2K image; therefore the latter is recommended whenever possible
    for the extra detail.
model: gpt-6.1-terra
generated_at: '2026-12-21T23:58:18.356005'
score: 79
---

📌 Nano Banana 3 能避開 AI 圖像感嗎？

TL;DR：作者以既有提示詞測試 Nano Banana 3，為圖像生成選型提供參考。

🎣 **模型遵循提示詞的能力進步了，為何 AI 圖像仍常被嫌棄？**

部落格作者 Max Woolf 曾嘗試用提示詞工程（prompt engineering）減少 AI 圖像的生硬光線與不自然光澤，卻發現修掉一個問題，往往又產生另一個問題。

他改用相同的複雜提示詞測試 Nano Banana 3，認為幾乎所有結果都有改善，但也強調這個判斷取決於個人審美。

🧩 **沿用舊提示詞，比較不同模型的圖像輸出**

Nano Banana 3 是以 Gemini 3.6 Flash 多模態 LLM 為基礎的自迴歸（autoregressive）圖像生成模型；素材指出，其前代 Nano Banana 2.1 也使用相同的基礎模型。

這篇文章沒有提出新的生成方法，而是重用作者先前為 Nano Banana 和 Nano Banana Pro 設計、經過大量提示詞工程的提示詞，再比較新舊輸出。與持續修改提示詞來補救瑕疵的做法相比，這次比較更著重觀察：**相同提示詞交給新模型後，輸出有何變化**。

作者觀察到的改善包括較中性的光線、較合理的貓身體比例，以及程式碼圖像中較少的冗餘內容。不過，部分輸出仍有比例與透視問題，例如草莓和藍莓的相對大小不合理。

🤔 **簡單提示詞不一定夠，複雜提示詞也不是保證**

作者認為，Nano Banana 3 在簡單提示詞下的墨西哥捲餅圖像仍不夠理想，因此文章主要使用他既有的複雜提示詞。即使如此，在「吃到一半的墨西哥捲餅」測試中，新圖像雖有更豐富的餅皮紋理，餡料卻看不出被吃過。

另一組測試以作者的照片生成貼圖，涵蓋風格轉換、文字排版、透明背景與白色描邊。作者認為這些要求大致達成，但部分圖像移除了原照片中的外套。

Nano Banana 3 也支援 SVG 生成、將單張圖像生成為多個構圖圖層，以及物件分割（object segmentation）；不過，本文主要測試的是文字生成圖像，貼圖案例另使用了輸入照片，不能據此推論這些新功能的整體表現。

📊 **公開排名、價格與作者觀察各有不同條件**

素材指出，Arena.ai 的文字生成圖像排行榜由使用者比較兩張輸出並選出較喜歡的一張；作者查看時，Nano Banana 3 排名第 8，GPT-Image-2.5 Sunburst 排名第 1，Nano Banana 2.1 排名第 11。素材未提供比較次數或測試圖像數量。

價格方面，作者列出的 Nano Banana 3 單張圖像價格為 1K 解析度 0.033 美元、2K 解析度 0.05 美元，與 2.1 相同。作者因額外細節而建議盡可能使用 2K。

💡 **選型不只看排名，也要看自己的視覺目標**

若團隊在意的是降低生硬光澤、改善光線與構圖，作者的比較提供了測試 Nano Banana 3 的理由；若工作流程依賴特定人物服裝或物件比例，則仍需要檢查輸出。選用 2K 也代表每張圖像成本高於 1K，是否值得取決於額外細節對用途的價值。

⚠️ **「更少 AI 感」仍是主觀結論**

作者承認圖像品質判斷反映個人品味，排行榜偏好也可能不同。素材沒有提供完整提示詞、測試次數或標準化評分，因此不足以證明模型能穩定產生符合所有人審美的圖像。

作者也推測，品質改善可能與模型內部系統提示詞有關，但這只是可能的解釋，並非已證實的原因。Google 公布的部分評測結果缺少計算方式，無法據此判斷其推理能力對圖像品質的實際影響。

🎯 **建議用相同提示詞與人工檢查評估選型**

實務上可選幾個代表性任務，固定提示詞與輸出解析度，比較現有模型和 Nano Banana 3。建議分別記錄文字遵循度、光線、物件比例與必要細節是否保留，再連同單張成本判斷是否適合導入；這是驗證建議，並非素材中已完成的測試。

🔗 **來源**
- 標題：Nano Banana 3 can reliably generate images that are not “AI Slop”
- 作者／機構：Max Woolf
- 連結：https://minimaxir.com/2026/12/nano-banana-3/

#NanoBanana3 #ImageGeneration #TextToImage #PromptEngineering #GenerativeAI #Gemini #MultimodalAI #ImageQuality #ModelEvaluation #AIGeneratedImages
