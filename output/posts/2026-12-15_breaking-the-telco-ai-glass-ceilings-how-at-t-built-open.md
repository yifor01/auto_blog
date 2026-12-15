---
title: 'Breaking the Telco AI Glass Ceilings: How AT&T Built Open Telco (OTel) 2.5
  on Databricks'
source: Databricks
url: https://www.databricks.com/blog/breaking-telco-ai-glass-ceilings-how-att-built-open-telco-25-databricks
evidence_grade: B
insights:
  facts: 已知資料規模與下載量，尚無 2.5 成效數據 依 Databricks 提供的資訊，資料階段處理超過 3 兆個 token；這是處理量，不等於最終用於訓練的
    token 數。文章也指出，OTel 模型家族在 Hugging Face 的下載量已超過約 3,100 萬次，並在評比電信知識與推理能力的 GSMA 排行榜領先。
    這些數字分別描述資料處理規模、模型家族使用情形與排行榜位置，不能直接代表 OTel 2.5 在實際網路營運中的表現。素材未提供 2.5 的具體分數、比較基準或任務成功率。
  analysis: 領域資料與跨雲治理，是兩個不同層面的設計 相較於只依賴通用資料或單一資料產生模型，OTel 2.5 的資料設計結合電信知識、營運軌跡與多模型篩選。若團隊的目標是處理電信專屬任務，這種資料組合提供了一個值得評估的方向，但素材沒有量化各部分的貢獻。
    平臺方面，Unity Gateway 將多個供應商的模型服務置於共同的存取控制、速率限制與成本可視性之下；Unity Catalog 則用於資料、模型與血緣的治理。這主要處理跨平臺部署與管理問題，與模型本身是否理解電信任務，需要分開評估。
  limitations: 模型可攜不等於已證實能自主營運 Databricks 表示 OTel 的設計不綁定特定硬體或軟體，但素材未提供不同環境間的移轉成本、效能比較，也未說明完整的資料篩選與訓練方法。
    對真實營運能力，文章提出的下一步仍是規劃合成的電信營運環境，植入已知事件與標準答案，評估代理處理工單與追查故障的表現；這是規劃中的方向，並非已完成的實驗結果。
  validation: 導入前先比較電信任務表現與治理成本 建議有興趣的團隊先選定一項具明確答案的電信任務，在相同資料、評估方式與部署條件下，比較 OTel 2.5
    和現有模型。決策指標可同時涵蓋任務正確性、部署成本與存取治理需求，避免只憑下載量或排行榜位置判定是否適合正式環境。
title_zh: AT&T 電信模型跨雲訓練實錄
tldr: OTel 2.5 結合電信資料與跨雲訓練，嘗試補足網路營運和代理任務能力。
evidence:
- claim: 4. 跨環境訓練：資料產生與前處理在 Azure Databricks 執行；部分訓練使用 AWS 上的 Databricks AI Runtime，包括以無伺服器
    GPU 微調 30B 參數語言模型。
  excerpt: Databricks AI Runtime (AIR) handles fine-tuning of OTel's 30B-parameter
    language model on serverless GPUs, so AT&T doesn't have to build or maintain a
    GPU cluster.
model: gpt-6.1-terra
generated_at: '2026-12-15T13:45:15.676818'
score: 79
---

📌 AT&T 電信模型跨雲訓練實錄

TL;DR：OTel 2.5 結合電信資料與跨雲訓練，嘗試補足網路營運和代理任務能力。

🎣 電信 AI 的難題不只在於模型懂不懂專業術語：知道電信標準，也不代表能處理真實網路事件。

Databricks 介紹 AT&T 如何訓練 Open Telco（OTel）2.5，並透過跨雲資料與 AI 平臺處理模型開發流程。不過，模型能否勝任實際營運，仍需要進一步驗證。

🤔 **從電信知識走向營運與代理任務**

OTel 是面向電信領域的模型家族，涵蓋 LLM、嵌入（embedding）、重排序（reranker）、安全與決策模型。AT&T 透過 GSMA 開放模型權重、資料集與基準測試。

根據 Databricks，OTel 2.0 的模型卡列出兩項缺口：缺少電信營運資料，以及尚未準備好支援代理（agent）任務。OTel 2.5 因此不只著重電信知識，也將網路營運軌跡納入訓練資料。

🧩 **先混合多模型產生的資料，再進行訓練**

OTel 2.5 的資料與訓練流程可概括為：

1. **資料產生與整理**：使用多個已核准供應商的模型產生合成資料，並整理資料；整個資料階段處理超過 3 兆個 token。
2. **品質篩選**：透過多模型評分與「多數決」篩選，降低由單一模型偏誤主導資料的風險。
3. **建立訓練混合資料**：結合電信專業知識、營運網路軌跡與通用領域資料，支援一般與代理任務。
4. **跨環境訓練**：資料產生與前處理在 Azure Databricks 執行；部分訓練使用 AWS 上的 Databricks AI Runtime，包括以無伺服器 GPU 微調 30B 參數語言模型。

Databricks 表示，模型檢查點（checkpoint）也可移至本地 GPU，進行後續訓練與評估。素材指出 OTel 2.5 訓練了四個模型，但未列出完整模型清單或各自的訓練細節。

📊 **已知資料規模與下載量，尚無 2.5 成效數據**

依 Databricks 提供的資訊，資料階段處理超過 3 兆個 token；這是**處理量**，不等於最終用於訓練的 token 數。文章也指出，OTel 模型家族在 Hugging Face 的下載量已超過約 3,100 萬次，並在評比電信知識與推理能力的 GSMA 排行榜領先。

這些數字分別描述資料處理規模、模型家族使用情形與排行榜位置，**不能直接代表 OTel 2.5 在實際網路營運中的表現**。素材未提供 2.5 的具體分數、比較基準或任務成功率。

💡 **領域資料與跨雲治理，是兩個不同層面的設計**

相較於只依賴通用資料或單一資料產生模型，OTel 2.5 的資料設計結合電信知識、營運軌跡與多模型篩選。若團隊的目標是處理電信專屬任務，這種資料組合提供了一個值得評估的方向，但素材沒有量化各部分的貢獻。

平臺方面，Unity Gateway 將多個供應商的模型服務置於共同的存取控制、速率限制與成本可視性之下；Unity Catalog 則用於資料、模型與血緣的治理。這主要處理跨平臺部署與管理問題，與模型本身是否理解電信任務，需要分開評估。

⚠️ **模型可攜不等於已證實能自主營運**

Databricks 表示 OTel 的設計不綁定特定硬體或軟體，但素材未提供不同環境間的移轉成本、效能比較，也未說明完整的資料篩選與訓練方法。

對真實營運能力，文章提出的下一步仍是規劃合成的電信營運環境，植入已知事件與標準答案，評估代理處理工單與追查故障的表現；這是規劃中的方向，並非已完成的實驗結果。

🎯 **導入前先比較電信任務表現與治理成本**

建議有興趣的團隊先選定一項具明確答案的電信任務，在相同資料、評估方式與部署條件下，比較 OTel 2.5 和現有模型。決策指標可同時涵蓋任務正確性、部署成本與存取治理需求，避免只憑下載量或排行榜位置判定是否適合正式環境。

🔗 **來源**
- 標題：Breaking the Telco AI Glass Ceilings: How AT&T Built Open Telco (OTel) 2.5 on Databricks
- 作者／機構：Databricks
- 連結：https://www.databricks.com/blog/breaking-telco-ai-glass-ceilings-how-att-built-open-telco-25-databricks

#TelecomAI #OpenTelco #LLM #FoundationModels #SyntheticData #AIAgents #ModelTraining #AIGovernance #CloudComputing #Databricks
