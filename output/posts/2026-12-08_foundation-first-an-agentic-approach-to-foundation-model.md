---
title: 'Foundation first: an agentic approach to foundation model development'
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/foundation-first-an-agentic-approach-to-foundation-model-development/
model: gpt-6.1-terra
generated_at: '2026-12-08T06:02:18.105563'
score: 79
---

📌 **AWS：先建代理系統，再決定是否訓練模型**

TL;DR：AWS 主張先建代理系統，以評估結果決定是否訓練模型。

🎣 **有企業資料，不代表該先訓練模型**

把大量企業專有資料交給基礎模型（foundation model，FM）訓練，並不保證它能完成業務任務。資料可能過時、內容不一致，或與預期結果不符；資料本身也不會告訴模型該採取哪些行動、如何定義成功。

AWS 提出的替代起點是：先從業務問題出發，用現成模型建立系統，再依評估結果找出缺口。

🧩 **先讓現成模型與資料、工具及防護機制協作**

文章所稱的代理式方法（agentic approach），是將現有 FM 與相關資料、工具、明確指示、防護機制及人工監督結合，而不是一開始就訓練模型。

建置流程可整理為：

1. **選定業務問題**：優先找出支援業務目標，且成果可衡量的問題。
2. **定義成功標準**：同時設定技術指標與業務指標。
3. **建立基線**：用能完成任務的最基本代理系統作為衡量起點。
4. **分析失敗案例**：先嘗試系統層級的修正，再判斷是否需要訓練。

文章舉例，重複執行、但每個步驟仍需判斷的流程，例如回覆例行客戶問題或處理理賠，可作為考慮代理系統的場景。

📊 **技術指標要能對應業務成果**

文章建議將衡量方式分成兩層。以工單分派為例，分類準確率、精確率（precision）與召回率（recall）衡量模型行為；平均解決時間則衡量業務結果。

技術指標可在系統上線前，使用已有正確答案的資料離線評估。業務指標通常需要上線後的真實使用者資料，可能數週或數月後才取得。**若技術指標無法合理反映業務成果，即使離線表現良好，上線後仍可能不如預期。**

基線不一定要重新打造：如果已有運作中的系統，就可以直接以它作為起點。若從零開始，文章建議用現成模型連接任務所需的資料、API 與防護機制。

例如，工單分派系統可先用提示詞描述各團隊的職責，再以已知處理團隊的歷史工單評估準確率。若系統反覆把帳單問題送錯團隊，檢查失敗案例就可能發現，它缺少內部職責分工的資訊。

💡 **先修正系統，仍有缺口才考慮訓練**

AWS 的建議是先嘗試成本較低的修正，再依缺口類型決定是否客製化模型：

- **回應正確，但首個 token 產生時間（time to first token，TTFT）過慢**：先嘗試較小的現成模型或提示詞快取（prompt caching）。若較小模型的回應品質下降太多，可用較大模型產生範例，再透過蒸餾（distillation）微調小模型。
- **呼叫錯誤的工具或 API**：先改善工具描述與系統提示詞，讓模型更清楚何時該使用各個工具。

當系統層級的調整無法彌補缺口時，文章建議依需求考慮監督式微調（Supervised Fine-Tuning，SFT）或持續預訓練（Continued Pre-Training，CPT）：前者對應任務行為缺口，例如速度、工具使用或語氣；後者對應深度領域知識缺口，且需要大量資料。

🎯 **先留下可衡量的基線，再決定投資方向**

對技術團隊而言，實務上可先選一項有明確業務成果的任務，建立基線並保留失敗案例。若系統已達標，就不必為了客製化而訓練模型；若未達標，再確認問題能否透過資料、指示或工具配置解決。

這也讓訓練資料的準備有更明確的目的，而不是先投入大量資源，才驗證模型是否符合需求。

🔗 **來源**
- 標題：Foundation first: an agentic approach to foundation model development
- 作者／機構：Andy Lapastora／AWS
- 連結：https://aws.amazon.com/blogs/machine-learning/foundation-first-an-agentic-approach-to-foundation-model-development/

#FoundationModels #AgenticAI #LLM #ModelEvaluation #AIEngineering #FineTuning #ContinuedPretraining #Distillation #AIGuardrails #BusinessMetrics
