---
title: From better models to faster inference with Etched
source: OpenAI Blog
url: https://openai.com/index/faster-inference-with-etched
evidence_grade: B
insights:
  facts: 從核心程式到整體推論，效能均有提升 以下數據由 OpenAI 提供，均針對 Etched 硬體： - Kimi-K3 Gated MLA 核心程式：28
    小時內達到 roofline 的 97%，餘弦相似度（cosine similarity）大於 0.999。Roofline 是根據硬體運算能力與記憶體頻寬限制估算的工作負載效能上限。
    - Kimi-K3-2.8T 的預填階段（prefill）：相較於已由專家核心程式工程師與 AI 代理最佳化的實作，30 小時後每顆晶片吞吐量提升約 14.2%，輸出餘弦相似度大於
    0.999。 - DeepSeek-V3.
  analysis: 既有最佳化成果也可能再受益，但需要文件與回饋 這次展示不只涵蓋從頭開發，也涵蓋改善已最佳化的實作。若團隊能提供目標硬體的程式設計文件與可用的效能測量回饋，這種方式可能適合用來探索核心程式的最佳化空間；相對地，也需要投入執行測量與確認輸出正確性的工作。
  limitations: 接近理論上限，不代表所有工作負載都能重現 97% 指的是特定 Kimi-K3 MLA 核心程式相對於 roofline 估算上限的結果，不能直接推論為整個模型的效能或其他硬體上的表現。素材也未提供與工程師單獨作業的直接計時比較，以及完整測試設定，因此無法獨立判斷時間節省幅度或結果的普遍性。
  validation: 建議以相同工作負載驗證效能與正確性 若要評估類似做法，建議固定晶片、模型、輸入與並行數，比較原始實作和最佳化版本的吞吐量或解碼效能，同時檢查輸出相似度與開發時間，再依團隊需求決定是否採用。
title_zh: OpenAI 用模型加速晶片推論最佳化
tldr: OpenAI 展示模型為陌生晶片開發核心程式，並提升推論效能。
evidence:
- claim: OpenAI 與 Etched 的合作展示了一個結果：模型在 28 小時內建立 Kimi-K3 的 Gated MLA 核心程式，效能達到 roofline
    上限的 97%。
  excerpt: Given documentation for Etched’s programming model and architecture, our
    models created a numerically accurate Kimi-K3 Gated MLA kernel and optimized it
    to 97% of roofline in 28 hours .
- claim: '- Kimi-K3 Gated MLA 核心程式：28 小時內達到 roofline 的 97%，餘弦相似度（cosine similarity）大於
    0.999。Roofline 是根據硬體運算能力與記憶體頻寬限制估算的工作負載效能上限。'
  excerpt: 97% of roofline on Kimi K3 MLA kernel for Etched, with >0.999 cosine similarity.
- claim: '- Kimi-K3-2.8T 的預填階段（prefill）：相較於已由專家核心程式工程師與 AI 代理最佳化的實作，30 小時後每顆晶片吞吐量提升約
    14.2%，輸出餘弦相似度大於 0.999。'
  excerpt: ''
- claim: '- DeepSeek-V3.1 671B 的解碼階段（decode）：並行數分別為 1、16、256 時，效能提升 27%、49%、116%；各組的
    KL 散度（KL divergence）均不超過 0.015。'
  excerpt: ''
- claim: '- Kimi KDA 解碼核心程式：並行數為 8 時，相較工程師最佳化基準，效能提升 21.25%。'
  excerpt: For the Kimi KDA Decode kernel at concurrency 8, we saw a 21.25% improvement
    over the engineer-optimized baseline.
- claim: 97% 指的是特定 Kimi-K3 MLA 核心程式相對於 roofline 估算上限的結果，不能直接推論為整個模型的效能或其他硬體上的表現。素材也未提供與工程師單獨作業的直接計時比較，以及完整測試設定，因此無法獨立判斷時間節省幅度或結果的普遍性。
  excerpt: Given documentation for Etched’s programming model and architecture, our
    models created a numerically accurate Kimi-K3 Gated MLA kernel and optimized it
    to 97% of roofline in 28 hours .
model: gpt-6.1-terra
generated_at: '2026-12-19T20:23:46.537441'
pinned: true
---

📌 OpenAI 用模型加速晶片推論最佳化

TL;DR：OpenAI 展示模型為陌生晶片開發核心程式，並提升推論效能。

🎣 為新晶片撰寫高效能核心程式，通常需要深入理解硬體，並反覆進行工程最佳化。若模型的訓練資料從未涵蓋該架構，僅靠文件與實測回饋，能做到什麼程度？

OpenAI 與 Etched 的合作展示了一個結果：模型在 28 小時內建立 Kimi-K3 的 Gated MLA 核心程式，效能達到 roofline 上限的 97%。

🧩 **提供架構文件，讓模型依實測回饋最佳化**

傳統核心程式開發仰賴工程師對目標硬體的深入理解與細緻調校。這次 OpenAI 提供 Etched 的程式設計模型與架構文件，由模型開發並最佳化推論軟體，再利用測量回饋判斷哪些修改有效。

OpenAI 表示，Etched 的架構與程式設計環境不在模型訓練資料中。除了從頭建立 Gated MLA 核心程式，模型也改善了既有的 Kimi-K3 與 DeepSeek-V3.1 推論實作。

📊 **從核心程式到整體推論，效能均有提升**

以下數據由 OpenAI 提供，均針對 Etched 硬體：

- **Kimi-K3 Gated MLA 核心程式**：28 小時內達到 roofline 的 97%，餘弦相似度（cosine similarity）大於 0.999。Roofline 是根據硬體運算能力與記憶體頻寬限制估算的工作負載效能上限。
- **Kimi-K3-2.8T 的預填階段（prefill）**：相較於已由專家核心程式工程師與 AI 代理最佳化的實作，30 小時後每顆晶片吞吐量提升約 14.2%，輸出餘弦相似度大於 0.999。
- **DeepSeek-V3.1 671B 的解碼階段（decode）**：並行數分別為 1、16、256 時，效能提升 27%、49%、116%；各組的 KL 散度（KL divergence）均不超過 0.015。
- **Kimi KDA 解碼核心程式**：並行數為 8 時，相較工程師最佳化基準，效能提升 21.25%。

💡 **既有最佳化成果也可能再受益，但需要文件與回饋**

這次展示不只涵蓋從頭開發，也涵蓋改善已最佳化的實作。若團隊能提供目標硬體的程式設計文件與可用的效能測量回饋，這種方式可能適合用來探索核心程式的最佳化空間；相對地，也需要投入執行測量與確認輸出正確性的工作。

⚠️ **接近理論上限，不代表所有工作負載都能重現**

97% 指的是特定 Kimi-K3 MLA 核心程式相對於 roofline 估算上限的結果，不能直接推論為整個模型的效能或其他硬體上的表現。素材也未提供與工程師單獨作業的直接計時比較，以及完整測試設定，因此無法獨立判斷時間節省幅度或結果的普遍性。

🎯 **建議以相同工作負載驗證效能與正確性**

若要評估類似做法，建議固定晶片、模型、輸入與並行數，比較原始實作和最佳化版本的吞吐量或解碼效能，同時檢查輸出相似度與開發時間，再依團隊需求決定是否採用。

🔗 **來源**
- 標題：From better models to faster inference with Etched
- 作者／機構：OpenAI
- 連結：https://openai.com/index/faster-inference-with-etched

#OpenAI #Etched #AIInference #KernelOptimization #InferenceOptimization #Prefill #Decode #Roofline #Kimi #DeepSeek
