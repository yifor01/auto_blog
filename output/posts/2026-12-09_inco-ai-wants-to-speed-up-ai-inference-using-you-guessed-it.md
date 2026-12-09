---
title: Inco AI wants to speed up AI inference using, you guessed it, AI agents
source: TechCrunch AI
url: https://techcrunch.com/2026/12/08/inco-ai-wants-to-speed-up-ai-inference-using-you-guessed-it-ai-agents/
model: gpt-6.1-terra
generated_at: '2026-12-09T02:55:07.566947'
score: 64
---

📌 Inco AI 用代理最佳化推論效能

TL;DR：Inco AI 用代理調整模型推論，並以推測解碼加速 token 生成。

🎣 **讓 AI 代理執行任務之前，先用代理找出效能瓶頸**

AI 代理處理長串資料時，模型逐 token 生成回應的成本也會增加。問題是，推論效率不只取決於模型，還受到晶片與可用記憶體等條件影響，難以套用單一最佳化方案。

Inco AI 的做法是提供推論服務，並使用 AI 代理持續分析工作負載，調整模型的服務方式。

🧩 **從推測解碼出發，讓代理持續尋找瓶頸**

推測解碼（speculative decoding）的基本流程是：

1. 較小、較快的模型預測接下來的數個 token。
2. 較大的模型一次驗證這些預測，加快生成過程。

Inco 的平臺以 DFlash 為基礎。DFlash 是 UC San Diego 的 Liu 實驗室研究成果，也是進一步加速推測解碼的免費開源框架。Inco 表示，公司已在 DFlash 的基礎上改進，並用它建立 AI 代理，即時調整模型的服務方式。

執行長 Lucas Liebenwein 表示，這些代理會持續分析並拆解工作負載，找出從晶片到使用者看到的 token 之間的瓶頸；最佳化範圍涵蓋核心程式（kernel）、晶片、記憶體與模型。

📊 **客戶案例顯示吞吐量提升，但缺少細部條件**

Inco 表示，針對一家機器人客戶的最佳化，讓影片處理吞吐量從每週數百小時，提升至每天超過一千小時。不過，報導未提供該案例的硬體配置、工作負載細節或具體最佳化方式，因此難以直接推估其他場景的效果。

公司也宣稱目前每天處理約 4 兆個 token，其中企業與 AI 原生公司佔 token 使用量的 70% 至 80%。Liebenwein 表示，營收年化速率自 8 月以來幾乎每月翻倍，但未透露實際營收或客戶數。

💡 **推論服務的難題不只有速度，還有算力利用率**

Inco 使用自己的伺服器執行客戶工作負載：小型客戶按 token 計費，大量採購可獲折扣，最大客戶則可購買專用推論容量。

這種模式需要持續投入伺服器與晶片。長期租用或購買更多晶片，理論上可降低計算成本，但閒置晶片也很昂貴；需求突然上升時臨時租用算力，則可能侵蝕利潤。Inco 因此必須在大型客戶的穩定需求與小型客戶較難預測的需求之間，衡量如何分配容量。

公司完成 4,500 萬美元種子輪融資，由 B Capital、E14 與 Tectonic 領投。大部分資金將用於擴充運算容量及招募工程師；Liebenwein 表示，公司希望盡可能維持輕資產模式，在適合的情況下租用算力，或在客戶硬體上執行軟體。

🎯 **評估推論服務時，同時檢查效能與容量需求**

對工程師而言，推測解碼是值得關注的加速手段，但實際效果仍取決於模型、晶片、記憶體及任務特性。評估類似服務時，除了比較吞吐量，也應確認測試是否反映自身工作負載，以及計費和專用容量方案是否符合需求。

🔗 **來源**
- 標題：Inco AI wants to speed up AI inference using, you guessed it, AI agents
- 作者／機構：Ram Iyer／TechCrunch AI
- 連結：https://techcrunch.com/2026/12/08/inco-ai-wants-to-speed-up-ai-inference-using-you-guessed-it-ai-agents/

#AIInference #AIAgents #SpeculativeDecoding #DFlash #LLM #InferenceOptimization #TokenGeneration #ComputeEfficiency #Throughput #IncoAI
