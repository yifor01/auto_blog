---
title: 'It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement
  Learning'
source: Apple ML
url: https://machinelearning.apple.com/research/co-evolving-generative-retriever
evidence_grade: A
insights:
  facts: 來源事實 - 發表機構/會議：Apple Machine Learning Research，ICLR 2026（素材標示 published December
    2026）。 - 作者：Runpeng Dai（UNC Chapel Hill，實習期間完成）、Kaili Huang、Changsung Kang、Ciya
    Liao。 - 基準測試：內部 App Marketplace 資料集、公開 WANDS 基準。 - 比較基準：10 個代表性基線，涵蓋稀疏、密集、生成式檢索方法。
    - 核心指標：檢索 F1 分數。 - 關鍵結果： - App Marketplace：優於最強基線 10.9%。 - WANDS：優於最強基線 36.1%。
  analysis: 編輯分析 CoGR 的創新在於將「生成式檢索」從單邊查詢擴充推進為雙邊表示共學，並巧妙解決了物品端無直接監督訊號的難題：引入反事實邊際獎勵，將物品端的優化目標轉化為對查詢端檢索品質的邊際貢獻。這在理論上符合雙邊市場匹配的博弈邏輯，實驗上也確認了協同演化的收斂性。
    對工程團隊而言，最大誘因在於部署相容性——輸出關鍵字直接寫入倒排索引，無需重構向量檢索管線，即可獲得生成式語意理解的增益。然而，雙生成器架構意味著線上服務需維護兩套
    LLM 推理路徑（或離線預生成物品關鍵字），延遲與成本壓力較單純查詢擴充方案顯著增加。
  limitations: 適用邊界 1. 離線物品端生成可行性：若物品庫極大（億級以上）且頻繁更新，物品端 LLM 推理成本與索引重建頻率可能成為瓶頸；論文未揭露物品端生成延遲與索引更新策略。
    2. 獎勵函數對噪聲敏感度：反事實邊際獎賴賴凍結查詢端索引估算貢獻，若查詢端生成器尚未收斂，物品端收到的梯度方向可能有偏；論文僅呈現最終穩定狀態，冷啟動階段的訓練動態未詳述。
    3. 關鍵字粒度與覆蓋率：生成關鍵字集合的大小、詞彙表限制對召回率影響大，素材未給出具體超參數設定（如 top-k、生成長度懲罰）。 4. 缺乏開源驗證：無程式碼與模型權重釋出，外部團隊難以在自有資料上複現
    10.9%/36.1% 的提升幅度。
  validation: 驗證建議 若團隊評估導入 CoGR 概念，建議依序執行最小可行驗證： 1. 靜態物品端基線：先用強 LLM 離線為物品庫生成關鍵字（單次成本），建立倒排索引，測試查詢端僅用
    BM25/SPLADE 的召回上限。 2. 查詢端生成器微調：固定物品索引，以 SFT + GRPO 訓練查詢生成器，觀察 F1 提升幅度是否達預期。 3.
    雙邊協同微調：若步驟 2 有顯著增益，再引入物品端生成器與反事實獎勵，比較協同訓練與單邊訓練的邊際收益。 4. 決策指標：關注「單查詢端到端延遲增加量」與「F1
    提升比」的比值，若延遲增長超過 2 倍而 F1 僅升 <5%，則 ROI 可能不合理。
title_zh: Apple 發表 CoGR：雙側生成關鍵字配合 GRPO 協同演化，檢索 F1 大幅領先基準模型
tldr: CoGR 讓 LLM 同時為查詢與物品生成關鍵字，透過雙階段訓練與反事實獎勵機制，在雙基準測試上將 F1 提升 10.9% 至 36.1%。
evidence:
- claim: TL;DR：CoGR 讓 LLM 同時為查詢與物品生成關鍵字，透過雙階段訓練與反事實獎勵機制，在雙基準測試上將 F1 提升 10.9% 至 36.1%。
  excerpt: Across 10 representative sparse, dense, and generative baselines, CoGR
    achieves the best performance on both an internal APP Marketplace dataset and
    the public WANDS benchmark, improving F1 over the strongest baseline by 10.9%
    and 36.1%, respectively.
- claim: '- App Marketplace：優於最強基線 10.9%。'
  excerpt: Across 10 representative sparse, dense, and generative baselines, CoGR
    achieves the best performance on both an internal APP Marketplace dataset and
    the public WANDS benchmark, improving F1 over the strongest baseline by 10.9%
    and 36.1%, respectively.
- claim: '- WANDS：優於最強基線 36.1%。'
  excerpt: Across 10 representative sparse, dense, and generative baselines, CoGR
    achieves the best performance on both an internal APP Marketplace dataset and
    the public WANDS benchmark, improving F1 over the strongest baseline by 10.9%
    and 36.1%, respectively.
- claim: 4. 缺乏開源驗證：無程式碼與模型權重釋出，外部團隊難以在自有資料上複現 10.9%/36.1% 的提升幅度。
  excerpt: Across 10 representative sparse, dense, and generative baselines, CoGR
    achieves the best performance on both an internal APP Marketplace dataset and
    the public WANDS benchmark, improving F1 over the strongest baseline by 10.9%
    and 36.1%, respectively.
- claim: 4. 決策指標：關注「單查詢端到端延遲增加量」與「F1 提升比」的比值，若延遲增長超過 2 倍而 F1 僅升 <5%，則 ROI 可能不合理。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-22T22:47:11.239736'
score: 96
---

📌 Apple 發表 CoGR：雙側生成關鍵字配合 GRPO 協同演化，檢索 F1 大幅領先基準模型

TL;DR：CoGR 讓 LLM 同時為查詢與物品生成關鍵字，透過雙階段訓練與反事實獎勵機制，在雙基準測試上將 F1 提升 10.9% 至 36.1%。

現代搜尋與廣告系統的首階檢索，長期仰賴稀疏向量或密集向量匹配；近期雖有 LLM 介入查詢擴充或資料合成，但最終匹配仍交給下游檢索器，生成端僅停留在查詢側。Apple 最新 ICLR 2026 論文提出 CoGR，嘗試打破這個單邊生成的框架。

🤔 **單側生成的檢索瓶頸**

傳統生成式檢索多集中於查詢端擴充（Query Expansion）或合成訓練資料，物品端表示仍固定為預訓練嵌入或關鍵字。這導致查詢與物品的語意空間難以對齊，且無法直接利用既有倒排索引基礎設施的高效能特性。

🧩 **CoGR 架構：雙生成器 + 倒排索引 + 雙階段訓練**

CoGR（Co-Evolving Generative Retriever）的核心設計包含三大支柱：

1. **雙側關鍵字生成器**：分別部署在查詢端與物品端的 LLM，輸出緊湊關鍵字集合，而非稠密向量。匹配直接在倒排索引上進行，保留關鍵字檢索的解釋性與部署相容性。
2. **監督微調（SFT）建立對齊空間**：第一階段以平行資料微調雙生成器，建立初步對齊的關鍵字詞彙空間。
3. **協同演化強化學習（GRPO）**：第二階段交替凍結一方索引、最佳化另一方生成器。
   - **查詢端獎勵**：直接使用查詢到物品的檢索 F1 分數。
   - **物品端獎勵**：採用反事實邊際獎勵，衡量物品端生成的關鍵字對查詢端 F1 的貢獻變化量。

訓練流程為：SFT 初始化 → 凍結物品索引最佳化查詢生成器 → 凍結查詢索引最佳化物品生成器 → 循環迭代。

📊 **來源事實**

- **發表機構/會議**：Apple Machine Learning Research，ICLR 2026（素材標示 published December 2026）。
- **作者**：Runpeng Dai（UNC Chapel Hill，實習期間完成）、Kaili Huang、Changsung Kang、Ciya Liao。
- **基準測試**：內部 App Marketplace 資料集、公開 WANDS 基準。
- **比較基準**：10 個代表性基線，涵蓋稀疏、密集、生成式檢索方法。
- **核心指標**：檢索 F1 分數。
- **關鍵結果**：
  - App Marketplace：優於最強基線 10.9%。
  - WANDS：優於最強基線 36.1%。
- **消融/分析**：訓練過程呈現穩定協同演化，查詢-物品關鍵字空間對齊度隨訓練提升。
- **程式碼狀態**：素材未提及開源計畫，內部選題角度註記「未見程式碼」。

💡 **編輯分析**

CoGR 的創新在於將「生成式檢索」從單邊查詢擴充推進為雙邊表示共學，並巧妙解決了物品端無直接監督訊號的難題：引入反事實邊際獎勵，將物品端的優化目標轉化為對查詢端檢索品質的邊際貢獻。這在理論上符合雙邊市場匹配的博弈邏輯，實驗上也確認了協同演化的收斂性。

對工程團隊而言，最大誘因在於**部署相容性**——輸出關鍵字直接寫入倒排索引，無需重構向量檢索管線，即可獲得生成式語意理解的增益。然而，雙生成器架構意味著線上服務需維護兩套 LLM 推理路徑（或離線預生成物品關鍵字），延遲與成本壓力較單純查詢擴充方案顯著增加。

⚠️ **適用邊界**

1. **離線物品端生成可行性**：若物品庫極大（億級以上）且頻繁更新，物品端 LLM 推理成本與索引重建頻率可能成為瓶頸；論文未揭露物品端生成延遲與索引更新策略。
2. **獎勵函數對噪聲敏感度**：反事實邊際獎賴賴凍結查詢端索引估算貢獻，若查詢端生成器尚未收斂，物品端收到的梯度方向可能有偏；論文僅呈現最終穩定狀態，冷啟動階段的訓練動態未詳述。
3. **關鍵字粒度與覆蓋率**：生成關鍵字集合的大小、詞彙表限制對召回率影響大，素材未給出具體超參數設定（如 top-k、生成長度懲罰）。
4. **缺乏開源驗證**：無程式碼與模型權重釋出，外部團隊難以在自有資料上複現 10.9%/36.1% 的提升幅度。

🎯 **驗證建議**

若團隊評估導入 CoGR 概念，建議依序執行最小可行驗證：
1. **靜態物品端基線**：先用強 LLM 離線為物品庫生成關鍵字（單次成本），建立倒排索引，測試查詢端僅用 BM25/SPLADE 的召回上限。
2. **查詢端生成器微調**：固定物品索引，以 SFT + GRPO 訓練查詢生成器，觀察 F1 提升幅度是否達預期。
3. **雙邊協同微調**：若步驟 2 有顯著增益，再引入物品端生成器與反事實獎勵，比較協同訓練與單邊訓練的邊際收益。
4. **決策指標**：關注「單查詢端到端延遲增加量」與「F1 提升比」的比值，若延遲增長超過 2 倍而 F1 僅升 <5%，則 ROI 可能不合理。

🔗 **來源**
- 標題：It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement Learning
- 作者／機構：Runpeng Dai, Kaili Huang, Changsung Kang, Ciya Liao @ Apple Machine Learning Research
- 連結：https://machinelearning.apple.com/research/co-evolving-generative-retriever

#GenerativeRetrieval #ReinforcementLearning #GRPO #InformationRetrieval #AppleML #ICLR2026 #CoGR #SearchEngine #LLM #CounterfactualReward
