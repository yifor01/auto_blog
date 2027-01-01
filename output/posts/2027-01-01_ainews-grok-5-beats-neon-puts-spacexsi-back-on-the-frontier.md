---
title: '[AINews] Grok 5 beats Neon, puts SpaceXSI back on the frontier: #3 overall,
  #1 in knowledge work and AI research'
source: Latent Space
url: https://latent.space/p/ainews-grok-5/
evidence_grade: B
insights:
  facts: 多項評測進步，但排名取決於任務 以下數據由 Latent Space 引述各評測提供者，不能直接視為所有實務任務的表現： - Artificial
    Analysis Intelligence Index：Grok 5 在 high 與 max 均為 60 分，比 Grok 4.7 高 25 分，與 Gemini
    4 Neon 的 xhigh 強度同分。 - SemiAnalysis GDPx：Grok 5 得分 29.9%，排名第三，Grok 4.7 為 3.9%。以牌價計算，Grok
    5 平均每項任務 51.28 美元，GPT-6.3 Astra 為 117.89 美元，Claude Opus 5.6 則為 48.36 美元。 - Mercor
    APEX-Agents 1.
  analysis: 推理強度可能比一味使用最高設定更值得比較 如果團隊的任務與 Intelligence Index 的測試條件相近，high 在該評測中同分、成本較低的結果，值得作為設定選擇的起點。但這不代表
    high 在所有任務都能取代 max，仍需要用實際工作負載確認。
  limitations: 早期 beta 與排行榜都不能代表所有場景 目前版本仍在進行補充訓練與 RL，且需申請使用。素材也未提供完整架構細節或各評測的完整測試設定，因此無法判斷迴圈架構對成績的貢獻，也不能把特定排行榜的優勢直接推廣到其他任務。
  validation: 建議先以固定任務比較 high 與 max 若取得使用權限，建議先選一小組代表性任務，固定提示詞與評分方式，比較 high 和 max
    的任務成功率及每項任務成本，再決定是否有必要使用最高推理強度。
title_zh: Grok 5 迴圈架構與評測躍升
tldr: Grok 5 以迴圈架構躋身多項評測前列，選用時仍須比較成本與任務表現。
evidence:
- claim: 模型提供 low、medium、high、max 四種推理強度。Artificial Analysis 的 Intelligence Index
    顯示，Grok 5 的 high 與 max 均為 60 分；在該評測中，high 每項任務成本為 2.98 美元，max 為 6.97 美元。
  excerpt: ''
- claim: '- SemiAnalysis GDPx：Grok 5 得分 29.9%，排名第三，Grok 4.7 為 3.9%。以牌價計算，Grok 5 平均每項任務
    51.28 美元，GPT-6.3 Astra 為 117.89 美元，Claude Opus 5.6 則為 48.36 美元。'
  excerpt: ''
- claim: '- Mercor APEX-Agents 1.1：Grok 5 的首次嘗試通過率（Pass@1）為 84.0%，排名第二，僅次於 Gemini
    4 Carbon 的 84.2%；Grok 4.7 為 70.0%。'
  excerpt: 'Mercor APEX-Agents : On APEX-Agents 1.1 (Pass@1), Grok 5 jumps from 70.0%
    to 84.0% (+14.0), trailing only Gemini 4 Carbon (84.2%).'
model: gpt-6.1-terra
generated_at: '2027-01-01T22:49:14.712968'
score: 83
---

📌 Grok 5 迴圈架構與評測躍升

**TL;DR：**Grok 5 以迴圈架構躋身多項評測前列，選用時仍須比較成本與任務表現。

模型參數規模很大，並不代表每次推理的成本都一樣。Grok 5 在同一項評測中，high 與 max 推理強度拿到相同分數，單次任務成本卻相差超過一半。

根據 Latent Space 整理，Grok 5 已進入須申請的早期 beta，並在多項第三方評測中較 Grok 4.7 明顯進步。不過，評測排名與實際工作負載之間仍有距離。

🧩 **1.8 兆參數採迴圈架構，細節尚未公開**

報導引述 Elon Musk 表示，目前的 Grok 5 beta 建立在 **1.8 兆參數的迴圈式基礎模型（looped foundation model）**上，仍在進行補充訓練與強化學習（reinforcement learning，RL）。

素材沒有說明迴圈如何運作、執行次數，或各次推理實際啟用多少參數，因此無法據此比較它與其他模型架構的運算效率。

模型提供 low、medium、high、max 四種推理強度。Artificial Analysis 的 Intelligence Index 顯示，Grok 5 的 high 與 max 均為 60 分；在該評測中，high 每項任務成本為 2.98 美元，max 為 6.97 美元。

📊 **多項評測進步，但排名取決於任務**

以下數據由 Latent Space 引述各評測提供者，不能直接視為所有實務任務的表現：

- **Artificial Analysis Intelligence Index**：Grok 5 在 high 與 max 均為 60 分，比 Grok 4.7 高 25 分，與 Gemini 4 Neon 的 xhigh 強度同分。
- **SemiAnalysis GDPx**：Grok 5 得分 29.9%，排名第三，Grok 4.7 為 3.9%。以牌價計算，Grok 5 平均每項任務 51.28 美元，GPT-6.3 Astra 為 117.89 美元，Claude Opus 5.6 則為 48.36 美元。
- **Mercor APEX-Agents 1.1**：Grok 5 的首次嘗試通過率（Pass@1）為 84.0%，排名第二，僅次於 Gemini 4 Carbon 的 84.2%；Grok 4.7 為 70.0%。
- **FrontierRSI**：在 24 項 AI 研究任務中，Grok 5 得到 83.44/150，總分排名第一。報導也指出，Astra 在四個類別中贏得三個；Grok 5 在 GPU kernel 類別領先 Astra 36 分，該類別佔 24 項任務中的九項。

💡 **推理強度可能比一味使用最高設定更值得比較**

如果團隊的任務與 Intelligence Index 的測試條件相近，high 在該評測中同分、成本較低的結果，值得作為設定選擇的起點。但這不代表 high 在所有任務都能取代 max，仍需要用實際工作負載確認。

⚠️ **早期 beta 與排行榜都不能代表所有場景**

目前版本仍在進行補充訓練與 RL，且需申請使用。素材也未提供完整架構細節或各評測的完整測試設定，因此無法判斷迴圈架構對成績的貢獻，也不能把特定排行榜的優勢直接推廣到其他任務。

🎯 **建議先以固定任務比較 high 與 max**

若取得使用權限，建議先選一小組代表性任務，固定提示詞與評分方式，比較 high 和 max 的任務成功率及每項任務成本，再決定是否有必要使用最高推理強度。

🔗 **來源**
- 標題：[AINews] Grok 5 beats Neon, puts SpaceXSI back on the frontier: #3 overall, #1 in knowledge work and AI research
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ainews-grok-5/

#Grok5 #LargeLanguageModels #LoopedArchitecture #ModelEvaluation #AIAgents #Reasoning #InferenceCost #ArtificialAnalysis #GDPx #FrontierRSI
