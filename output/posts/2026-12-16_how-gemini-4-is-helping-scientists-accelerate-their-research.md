---
title: How Gemini 4 is helping scientists accelerate their research
source: Google DeepMind
url: https://deepmind.google/blog/how-gemini-4-is-helping-scientists-accelerate-their-research/
evidence_grade: B
insights:
  facts: 15 個蛋白質目標的平均 TM-score 從 0.66 升至 0.84 根據 Google DeepMind，在 15 個已有新公布實驗結構的
    CASP17 目標上，使用 Gemini 處理輸入後，AlphaFold 3 的平均三維結構準確度指標 TM-score 從 0.66 升至 0.84。達到接近實驗結構門檻、即
    TM-score 至少 0.90 的目標，從 5 個增至 10 個。 在細菌 Rubisco 實驗中，約 300 個設計有約三分之一轉化二氧化碳的速度高於天然酵素，最高為其
    1.37 倍；特異性維持的結果則仍屬初步測量。
  analysis: 代理的價值在於串接工具與驗證步驟 從蛋白質案例看，若研究團隊已使用 AlphaFold 3，且目標缺少容易取得的相關序列，代理輔助搜尋與篩選可能值得評估。相較直接使用既有輸入，這會增加序列處理與結果檢查的工作，但也提供可針對困難目標調整輸入的空間。
  limitations: 有限案例與初步結果不能直接推廣 15 個蛋白質目標的結果，不能單憑摘要推定適用於所有蛋白質。酵素結果則需要區分不同反應與起始條件；細菌
    Rubisco 的結果尤其不能直接外推到植物版本。量子證明仍待同儕審查，且 Google 也註明生成式 AI 屬實驗性技術。
  validation: 先在同一批目標上比較輸入處理方式 建議有意採用的團隊，選擇一批具有實驗結構的蛋白質目標，固定 AlphaFold 3 與評估方式，比較既有輸入和代理處理後的輸入；以
    TM-score、接近實驗結構的目標數，以及額外處理工作量作為決策依據。這是驗證建議，不是已執行的測試。
title_zh: Google DeepMind：科研代理串起預測與實驗
tldr: Google DeepMind 展示科研代理案例，讓工程師理解 AI 如何串接模型與驗證。
evidence:
- claim: 在一項標準酯酶反應中，Gemini 以現有酵素為起點產生 30 個針對性修改設計；Google DeepMind 表示，這些設計都保有活性，最佳者的反應速度為原始酵素的
    1.6 倍。
  excerpt: 'Testing on a standard esterase reaction: Starting with an existing enzyme,
    Gemini generated 30 designs with targeted edits; all stayed active, and the best
    increased in speed by 1.6x.'
- claim: 📊 15 個蛋白質目標的平均 TM-score 從 0.66 升至 0.84
  excerpt: Across 15 CASP17 targets with newly released experimental structures, Gemini
    lifted average 3D accuracy (TM-score) when using AlphaFold 3 from 0.66 to 0.84,
    doubling the number of targets with near-experimental predictions (TM-score ≥
    0.90) from 5 to 10.
- claim: 根據 Google DeepMind，在 15 個已有新公布實驗結構的 CASP17 目標上，使用 Gemini 處理輸入後，AlphaFold
    3 的平均三維結構準確度指標 TM-score 從 0.66 升至 0.84。達到接近實驗結構門檻、即 TM-score 至少 0.90 的目標，從 5 個增至
    10 個。
  excerpt: Across 15 CASP17 targets with newly released experimental structures, Gemini
    lifted average 3D accuracy (TM-score) when using AlphaFold 3 from 0.66 to 0.84,
    doubling the number of targets with near-experimental predictions (TM-score ≥
    0.90) from 5 to 10.
- claim: 在細菌 Rubisco 實驗中，約 300 個設計有約三分之一轉化二氧化碳的速度高於天然酵素，最高為其 1.37 倍；特異性維持的結果則仍屬初步測量。
  excerpt: Overall, roughly a third of ~300 designs converted carbon dioxide faster
    than the natural enzyme (up to 1.37x faster), while initial measurements suggest
    specificity is maintained.
model: gpt-6.1-terra
generated_at: '2026-12-16T08:21:32.291665'
score: 115
---

📌 Google DeepMind：科研代理串起預測與實驗

TL;DR：Google DeepMind 展示科研代理案例，讓工程師理解 AI 如何串接模型與驗證。

🎣 **AI 代理不只產生答案，還能協助組織研究流程**

蛋白質結構預測的難題，有時不只是模型本身，而是能否找到合適的演化序列作為輸入。Google DeepMind 展示的案例中，Gemini 在 Google Antigravity 平臺上協助搜尋與篩選序列，再交給 AlphaFold 3 預測。

同一批案例也涵蓋量子物理證明與酵素設計。這些結果分別依靠形式化證明、實驗結構或濕實驗驗證，而不能只看 AI 產生的答案。

🧩 **替 AlphaFold 準備更有針對性的輸入**

AlphaFold 需要演化相關序列作為輸入，但稀有或快速演化的蛋白質可能缺少已知的近親。Google DeepMind 表示，研究團隊在 CASP17 的挑戰目標上，讓 Gemini 代理依各個目標客製化處理序列：

1. 從未註記資料集中搜尋較遠的演化近親。
2. 過濾不相關序列。
3. 利用演化推理，配對同一基因組中相鄰基因的共同演化序列。
4. 將處理後的序列用於 AlphaFold 3 結構預測。

這項做法的重點不是宣稱修改了 AlphaFold 3，而是讓代理改善其輸入準備。Google DeepMind 指出，這種工作流程適用於特定的困難案例。

🧩 **酵素設計從局部修改延伸到全新蛋白質**

團隊使用 Gemini 模型搭配不同工具，設計並實驗測試三類反應的酵素。做法包括對現有酵素提出局部修改、使用蛋白質序列工具進行較大幅度的變更，以及使用生成式蛋白質設計模型建立全新蛋白質。

在一項標準酯酶反應中，Gemini 以現有酵素為起點產生 30 個針對性修改設計；Google DeepMind 表示，這些設計都保有活性，最佳者的反應速度為原始酵素的 1.6 倍。

團隊也修改了細菌 *R. rubrum* 的 Rubisco。這種酵素較植物版本容易在實驗室操作，但效率較低；因此，其結果不能直接視為植物或作物產量的突破。

🤔 **量子記憶體案例以形式化證明驗證**

Google DeepMind 表示，史丹佛大學物理學家暨 Google DeepMind 訪問研究員 Patrick Hayden 與 Antigravity 中的 Gemini 合作，建立了一族三維局部量子模型，證明模型能抵抗熱雜訊與微小缺陷，並使用 Lean 4 形式化驗證證明。

這項結果主張被動式三維量子記憶體在數學上可行；相關預印本尚未經同儕審查，也不等同於已製造出實體記憶體。

📊 **15 個蛋白質目標的平均 TM-score 從 0.66 升至 0.84**

根據 Google DeepMind，在 15 個已有新公布實驗結構的 CASP17 目標上，使用 Gemini 處理輸入後，AlphaFold 3 的平均三維結構準確度指標 TM-score 從 0.66 升至 0.84。達到接近實驗結構門檻、即 TM-score 至少 0.90 的目標，從 5 個增至 10 個。

在細菌 Rubisco 實驗中，約 300 個設計有約三分之一轉化二氧化碳的速度高於天然酵素，最高為其 1.37 倍；特異性維持的結果則仍屬初步測量。

💡 **代理的價值在於串接工具與驗證步驟**

從蛋白質案例看，若研究團隊已使用 AlphaFold 3，且目標缺少容易取得的相關序列，代理輔助搜尋與篩選可能值得評估。相較直接使用既有輸入，這會增加序列處理與結果檢查的工作，但也提供可針對困難目標調整輸入的空間。

⚠️ **有限案例與初步結果不能直接推廣**

15 個蛋白質目標的結果，不能單憑摘要推定適用於所有蛋白質。酵素結果則需要區分不同反應與起始條件；細菌 Rubisco 的結果尤其不能直接外推到植物版本。量子證明仍待同儕審查，且 Google 也註明生成式 AI 屬實驗性技術。

🎯 **先在同一批目標上比較輸入處理方式**

建議有意採用的團隊，選擇一批具有實驗結構的蛋白質目標，固定 AlphaFold 3 與評估方式，比較既有輸入和代理處理後的輸入；以 TM-score、接近實驗結構的目標數，以及額外處理工作量作為決策依據。這是驗證建議，不是已執行的測試。

🔗 **來源**
- 標題：How Gemini 4 is helping scientists accelerate their research
- 作者／機構：Google DeepMind
- 連結：https://deepmind.google/blog/how-gemini-4-is-helping-scientists-accelerate-their-research/

#Gemini #GoogleDeepMind #AIAgents #ScientificResearch #ProteinStructure #AlphaFold #EnzymeEngineering #QuantumComputing #FormalVerification #WetLab
