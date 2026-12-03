---
title: NVIDIA Open-Sources Kumo Engine to Train GNNs on Relational Databases
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/03/nvidia-kumo-engine-open-source-relational-graph-learning/
model: gpt-6.1-terra
generated_at: '2026-12-03T19:17:05.848585'
score: 81
---

📌 NVIDIA 開源磁碟圖學習引擎

TL;DR：Kumo Engine 讓工程師直接從關聯式資料訓練預測模型，並以磁碟圖讀取鄰近資料。

🎣 **預測前，不一定要先把關聯資料攤平成特徵表**

客戶連到訂單，訂單再連到商品。傳統機器學習流程通常先將這些表格 join、聚合，模型最後看到的是摘要，而不是原本的關聯結構。

NVIDIA 開源的 Kumo Engine 選擇保留結構：把關聯式資料轉成圖，再為預測實體擷取相關紀錄，訓練圖神經網路（GNN）。

🧩 **表格轉成磁碟圖，預測時取樣相關紀錄**

Kumo Engine 採用 Apache 2.0 授權，在資料匯入時將表格轉為圖：每一列成為節點，每個外鍵成為邊。預測時，引擎會沿著關聯取樣多跳的鄰近資料，並以預測時間作為界線，避免未來資料洩漏到訓練中。

其 Rust 核心 DiskGraph 從本機 NVMe SSD 讀取這些鄰近資料，而不是依賴將圖資料放在記憶體中。

🧩 **以預測查詢定義目標，再交給引擎訓練**

Kumo Engine 的工作流程使用 Python：

1. 定義資料表、鍵值與時間欄位，並將表格連結成圖。
2. 以預測查詢（predictive query）描述目標，例如預測每位使用者在未來 30 天是否會產生訂單：
   `PREDICT COUNT(orders.*, 0, 30, days) > 0 FOR EACH users.user_id`
3. 引擎建立附有標籤的訓練表格、取樣上下文，訓練內建的時序 GNN，最後執行批次預測。

引擎支援分類、迴歸、預測與推薦任務。基本套件可讀取本機 CSV 和 Parquet；選用套件則提供 S3、GCS、Azure Data Lake、BigQuery、Snowflake 和 Databricks 的支援，也能整合 MLflow 與 SageMaker。

📊 **訓練測試中記憶體用量較低，準確率略低**

以下數據由 NVIDIA 在基準測試頁面自行公布。訓練測試使用具有 1.11 億個節點的引文圖，兩組皆以一張 A10G GPU 訓練 15 個 epoch：

| 指標 | Kumo Engine | 記憶體內 PyG 設定 |
|---|---:|---:|
| 訓練時間 | 41 分 14 秒 | 64 分 13 秒 |
| 訓練記憶體 | 17 至 37 GiB | 約 166 GiB |
| 測試準確率 | 63.26% | 63.93% |

另一項端到端測試使用 500 億節點的合成資料集：從原始 Parquet 到訓練完成的模型，Kumo 流程耗時 5.2 小時，手工建立的 DuckDB 特徵流程耗時 9.9 小時。NVIDIA 指出兩者使用的模型家族不同，因此這是**工作流程比較**，不能直接視為同模型的效能比較。

🎯 **先定義預測時間與資料關聯，再評估流程**

對處理關聯式資料的工程師而言，Kumo Engine 提供了一種不必先將所有關聯壓成聚合特徵的工作流程。評估時可從資料表之間的鍵值、時間欄位與預測目標著手，再依自己的任務測試訓練時間、記憶體用量與準確率；素材中的基準數據則應視為 NVIDIA 自報結果。

🔗 **來源**
- 標題：NVIDIA Open-Sources Kumo Engine to Train GNNs on Relational Databases
- 作者／機構：Michal Sutter
- 連結：https://www.marktechpost.com/2026/12/03/nvidia-kumo-engine-open-source-relational-graph-learning/

#NVIDIA #KumoEngine #GNN #GraphLearning #RelationalData #MachineLearning #DiskGraph #TemporalGNN #PredictiveModeling #OpenSource
