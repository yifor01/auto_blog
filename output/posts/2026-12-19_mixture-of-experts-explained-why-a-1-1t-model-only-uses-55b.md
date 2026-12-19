---
title: 'Mixture of Experts Explained: Why a 1.1T Model Only Uses 55B Parameters'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/19/mixture-of-experts-explained/
evidence_grade: B
insights:
  facts: Ergo 每個 token 啟用約 5% 的總參數 依素材引述的模型資訊，Amazon Ergo 有 1.1T 總參數，每個 token 啟用 55B；換算為
    55B / 1,100B，約佔 5.0%。 每個 MoE 層另有 256 個路由專家，每個 token 選用其中 8 個，另加 1 個共享專家。路由專家的選用比例為
    8 / 256，約 3.1%。這與整體參數啟用比例不同：attention、embedding 和共享專家也會計入每個 token 的運算。 素材以每個啟用參數約
    2 次浮點運算的經驗法則估算前向傳播成本；但該估算不含隨上下文長度成長的 attention 項，因此不能視為完整的實際運算量。
  analysis: 選用 MoE 時，需同時規劃運算與記憶體 如果團隊希望在每個 token 的運算中使用較少參數，MoE 提供了與稠密 FFN 不同的設計選擇；但實際部署還要處理專家權重與跨裝置通訊。
    以素材的 BF16 權重估算，1.1T 參數每個佔 2 bytes，約為 2.2 TB；55B 參數的稠密模型則約為 110 GB。這是權重大小的粗估，不是完整硬體需求。素材也指出，Amazon
    未公布 Ergo 的最低硬體規格。
  limitations: 啟用比例不足以推定實際加速幅度 素材提供了參數量與運算估算法則，但沒有提供在相同工作負載與硬體條件下，Ergo 對應稠密模型的完整延遲或吞吐量比較。因此，不能只憑
    5.0% 的啟用比例推論實際加速幅度。
  validation: 建議以相同工作負載比較部署成本 建議在目標硬體上，以相同的輸入與輸出長度比較候選 MoE 和稠密模型，記錄延遲、吞吐量與 GPU 記憶體用量；若採跨
    GPU 專家平行化，也應觀察通訊成本，再依實際部署需求決策。
title_zh: MoE 如何以少量參數處理 token
tldr: MoE 每次只啟用部分專家，降低單 token 運算量，但部署仍須考量總參數與通訊成本。
evidence:
- claim: 🎣 一個有 1.1T 參數的模型，處理每個 token 時卻只用到 55B 參數。這不代表其餘參數不存在，而是模型透過路由決定哪些部分參與運算。
  excerpt: Amazon Ergo has 1.1T parameters, yet each token touches only 55B of them.
- claim: 📊 Ergo 每個 token 啟用約 5% 的總參數
  excerpt: 'Here is the arithmetic, step by step: Why is the overall share (5.0%)
    higher than the routed share (3.1%)?'
- claim: 依素材引述的模型資訊，Amazon Ergo 有 1.1T 總參數，每個 token 啟用 55B；換算為 55B / 1,100B，約佔 5.0%。
  excerpt: ''
- claim: 每個 MoE 層另有 256 個路由專家，每個 token 選用其中 8 個，另加 1 個共享專家。路由專家的選用比例為 8 / 256，約 3.1%。這與整體參數啟用比例不同：attention、embedding
    和共享專家也會計入每個 token 的運算。
  excerpt: 8 of 256 routed experts (3.1%) fire per token.
- claim: 以素材的 BF16 權重估算，1.1T 參數每個佔 2 bytes，約為 2.2 TB；55B 參數的稠密模型則約為 110 GB。這是權重大小的粗估，不是完整硬體需求。素材也指出，Amazon
    未公布 Ergo 的最低硬體規格。
  excerpt: A 55B dense model would need about 110 GB in BF16.
- claim: 素材提供了參數量與運算估算法則，但沒有提供在相同工作負載與硬體條件下，Ergo 對應稠密模型的完整延遲或吞吐量比較。因此，不能只憑 5.0% 的啟用比例推論實際加速幅度。
  excerpt: 'Here is the arithmetic, step by step: Why is the overall share (5.0%)
    higher than the routed share (3.1%)?'
model: gpt-6.1-terra
generated_at: '2026-12-19T20:27:36.378731'
score: 81
---

📌 MoE 如何以少量參數處理 token

TL;DR：MoE 每次只啟用部分專家，降低單 token 運算量，但部署仍須考量總參數與通訊成本。

🎣 一個有 1.1T 參數的模型，處理每個 token 時卻只用到 55B 參數。這不代表其餘參數不存在，而是模型透過路由決定哪些部分參與運算。

這正是專家混合（mixture of experts，MoE）的核心取捨：**總參數量與每次啟用的參數量不再相等**。

🧩 **MoE 把單一 FFN 換成多個專家**

Transformer 層中的注意力（attention）區塊負責混合不同 token 的資訊，前饋網路（feed-forward network，FFN）則個別處理每個 token。

在稠密模型（dense model）中，每個 token 都通過完整的 FFN；MoE 則將單一 FFN 換成多個較小的 FFN，稱為專家（experts）。處理流程如下：

1. 路由器（router 或 gate）根據 token 的隱藏狀態，為各專家產生分數。
2. 路由器選出該 token 要使用的少數專家。
3. 選中的專家處理 token，其餘專家不參與這次 FFN 運算。

路由發生在每個 token、每一層，因此相鄰 token，或同一個詞在不同層，都可能使用不同專家。Attention 與嵌入層（embedding）則由所有 token 共用。

🤔 **專家不一定對應人類看得懂的主題**

雖然名稱是「專家」，但不宜直接想像成「數學專家」或「法文專家」。素材指出，Mixtral 團隊檢查不同主題的專家分配時，沒有發現明顯的主題模式；路由器學到的是有助降低訓練損失的分工。

部分模型也設有**共享專家（shared expert）**，不經路由選擇，而是處理每個 token。素材指出，這項設計旨在捕捉共同知識，減少路由專家之間的重複。

📊 **Ergo 每個 token 啟用約 5% 的總參數**

依素材引述的模型資訊，Amazon Ergo 有 1.1T 總參數，每個 token 啟用 55B；換算為 55B / 1,100B，約佔 **5.0%**。

每個 MoE 層另有 256 個路由專家，每個 token 選用其中 8 個，另加 1 個共享專家。路由專家的選用比例為 8 / 256，約 **3.1%**。這與整體參數啟用比例不同：attention、embedding 和共享專家也會計入每個 token 的運算。

素材以每個啟用參數約 2 次浮點運算的經驗法則估算前向傳播成本；但該估算不含隨上下文長度成長的 attention 項，因此不能視為完整的實際運算量。

🧩 **路由需要兼顧負載、穩定性與跨 GPU 通訊**

若路由器持續把多數 token 送往少數專家，熱門專家可能超載，其他專家則閒置或訓練不足。素材列出幾種處理方式：

- **專家容量（expert capacity）**：限制每個批次送進單一專家的 token 數。Switch Transformer 讓超出容量的 token 略過專家，經殘差連接進入下一層。
- **輔助負載平衡損失（auxiliary load balancing loss）**：訓練時加入額外損失，鼓勵路由分配較均勻。
- **不使用輔助損失的平衡方式**：DeepSeek-V3 調整各專家的選擇偏差，降低過載專家被選中的機會，提高負載不足專家的機會；其 gating 權重仍來自原始分數。

訓練穩定性也是考量。素材指出，ST-MoE 使用 router z-loss 懲罰過大的 logits，以降低 bfloat16 運算的捨入誤差。

部署時，大型 MoE 可能以專家平行化（expert parallelism）將專家分散到多張 GPU。若 token 所需的專家位於另一張 GPU，就必須跨裝置傳送，再傳回結果；因此，較低的啟用參數量不等於可以忽略通訊成本。

💡 **選用 MoE 時，需同時規劃運算與記憶體**

如果團隊希望在每個 token 的運算中使用較少參數，MoE 提供了與稠密 FFN 不同的設計選擇；但實際部署還要處理專家權重與跨裝置通訊。

以素材的 BF16 權重估算，1.1T 參數每個佔 2 bytes，約為 2.2 TB；55B 參數的稠密模型則約為 110 GB。這是權重大小的粗估，不是完整硬體需求。素材也指出，Amazon 未公布 Ergo 的最低硬體規格。

⚠️ **啟用比例不足以推定實際加速幅度**

素材提供了參數量與運算估算法則，但沒有提供在相同工作負載與硬體條件下，Ergo 對應稠密模型的完整延遲或吞吐量比較。因此，不能只憑 5.0% 的啟用比例推論實際加速幅度。

🎯 **建議以相同工作負載比較部署成本**

建議在目標硬體上，以相同的輸入與輸出長度比較候選 MoE 和稠密模型，記錄延遲、吞吐量與 GPU 記憶體用量；若採跨 GPU 專家平行化，也應觀察通訊成本，再依實際部署需求決策。

🔗 **來源**
- 標題：Mixture of Experts Explained: Why a 1.1T Model Only Uses 55B Parameters
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/19/mixture-of-experts-explained/

#MixtureOfExperts #MoE #Transformer #LLM #ExpertRouting #LoadBalancing #ExpertParallelism #ModelInference #GPU #MachineLearning
