---
title: Optimize biomedical database agents on AgentCore with reinforcement learning
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/optimize-biomedical-database-agents-on-agentcore-with-reinforcement-learning/
model: gpt-6.1-terra
generated_at: '2026-12-08T05:56:31.873786'
score: 87
---

📌 AWS 強化生醫資料庫代理

TL;DR：AWS 用 RL 訓練生醫查詢代理，讓主代理可透過 MCP 委派完整資料庫任務。

生醫研究中的一個問題，往往需要連續查詢資料庫：先確認表型，再找到相關研究，最後檢視候選基因或變異。這些任務雖然問題不同，卻可能反覆使用相似的資料結構與查詢模式。

AWS 探索的做法是：讓專門訓練過的代理處理資料庫查詢，再把結果與佐證交回主代理。

🤔 **重複查詢交給專門代理，主代理專注研究規劃**

這項工作建立了兩個生醫資料庫代理，分別透過 GraphQL 查詢 Open Targets，以及透過 SQL 查詢 GWAS Catalog。兩者都以 Qwen3.6-27B 為基礎模型，使用 Strands 建置。

主代理以自然語言提交完整任務，提供問題、候選項、相關背景與輸出要求。資料庫代理接著負責：

1. 依資料庫結構建立並執行查詢。
2. 檢視結果，決定是否調整查詢或取得更多證據。
3. 處理識別碼對應與錯誤恢復。
4. 判斷何時停止，回傳答案及佐證。

訓練後的代理會以 Model Context Protocol（MCP）工具形式提供，讓團隊將它們接入現有代理。

🧩 **以完整查詢任務訓練代理，而非只訓練單次工具呼叫**

作者使用 AgentCore RL Toolkit（ART）與 AgentCore runtime，以強化學習（reinforcement learning，RL）訓練兩個代理。訓練方法採用 Group Relative Policy Optimization（GRPO）和 Low-Rank Adaptation（LoRA）配接器。

每次訓練執行涵蓋完整任務，包括代理迴圈與工具呼叫。最終答案與參考答案相符時，獎勵為 1；否則為 0。

兩組訓練資料來自經調整的 Biomni Eval1 任務：

- **Open Targets**：497 個基因任務與 148 個變異任務；透過對變異任務進行上採樣，平衡兩類任務，形成 994 筆訓練資料。
- **GWAS Catalog**：370 個任務。

作者檢視並釐清原始問題，同時保留原有參考答案。例如，為有歧義的 GWAS 問題補上變異識別碼，並在 Open Targets 基因任務中指定何時應優先考量臨床與已知藥物證據。

💡 **固定資料庫版本，避免更新與限流干擾訓練**

為了讓訓練與評估期間的證據保持一致，團隊自行託管固定版本的 Open Targets，並使用 DuckDB 查詢儲存在 Amazon S3 的版本化 GWAS Catalog 快照。這也避免平行執行時受到公開 API 速率限制影響。

執行架構則將代理工作與模型訓練分開：

- AgentCore runtime 在隔離工作階段中執行代理迴圈與資料庫工具。
- ART 的 rollout gateway 將代理的模型 API 呼叫導向訓練後端，記錄 token ID、log probability 和 loss mask 等訓練資訊。
- 訓練器結合這些軌跡與任務獎勵，進行模型最佳化。

本文結果使用 ART 的 verl 整合，並在 Amazon SageMaker HyperPod 叢集上訓練。訓練後，團隊部署同一套 Strands 代理與已訓練模型，沿用資料庫工具和任務流程。

📊 **138 題評估中，準確率從 47.8% 升至 73.2%**

原始模型與訓練後模型在相同的 138 題上評估，準確率以答案與參考答案完全一致為準。

| 評估 | 訓練前 | 訓練後 |
|---|---:|---:|
| 全部資料庫代理任務 | 47.8% | 73.2% |
| GWAS 評估集 | 52.0% | 72.0% |

整體提升了 25.4 個百分點。其中，17.4 個百分點來自原本碰到上下文或回合限制、訓練後能正確回答的問題；另外 8.0 個百分點來自原本已完成的任務中，答案選擇變得更準確。

不過，查詢成本的變化並不一致。GWAS 評估集的 prefill 與輸出 token 總量增加 160%；Open Targets 的同類 token 總量則在基因選擇任務減少 37.1%，在變異優先排序任務減少 12.0%。

📊 **整合比較中，委派查詢降低 Astra token 用量**

在另一項整合比較中，Codex 搭配 GPT Astra 透過 MCP 使用訓練後代理，準確率為 73.9%；直接使用原始資料庫工具則為 71.7%。委派資料庫任務也讓 Astra 的 token 用量降低 75%。

這項數字描述的是 Astra 的 token 用量，不能直接解讀為整個系統的 token 用量或成本降低幅度；尤其 GWAS 代理本身在評估中的 token 用量有所增加。

🎯 **適合從可重複、可驗證的資料庫工作流程切入**

這個案例的實務價值，在於把完整且反覆出現的資料庫任務封裝成可委派的工具，讓主代理不必自行處理每一步查詢。若要評估類似做法，除了最終答案準確率，也應分別檢視主代理與專門代理的 token 用量，以及任務是否因上下文或回合限制而未完成。

素材指出，ART 的 Strands 生醫資料庫代理範例包含代理程式碼、資料庫整合、訓練設定與 MCP 部署指南。

🔗 **來源**
- 標題：Optimize biomedical database agents on AgentCore with reinforcement learning
- 作者／機構：Bryan Lu
- 連結：https://aws.amazon.com/blogs/machine-learning/optimize-biomedical-database-agents-on-agentcore-with-reinforcement-learning/

#AI #ReinforcementLearning #BiomedicalAI #DatabaseAgents #AgentCore #MCP #GRPO #LoRA #GWAS #OpenTargets
