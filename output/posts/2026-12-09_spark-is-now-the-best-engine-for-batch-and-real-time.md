---
title: Spark is now the best engine for batch and real-time processing
source: Databricks
url: https://www.databricks.com/blog/spark-now-best-engine-batch-and-real-time-processing
model: gpt-6.1-terra
generated_at: '2026-12-09T02:54:01.512876'
score: 75
---

📌 Spark 4.3 支援有狀態即時串流

TL;DR：Spark 4.3 擴充即時模式，讓批次與低延遲串流可共用處理引擎。

🎣 **低延遲串流一定要再部署一套引擎嗎？**

過去，使用 Apache Spark 的團隊若需要毫秒級延遲，可能得加入 Apache Flink 等第二套引擎，同時維護兩套系統、安全模型與技術能力。

Databricks 表示，Spark 4.3 的 Real-Time Mode（即時模式）補上有狀態查詢，並降低無狀態管線的尾端延遲，讓更多串流工作負載能留在 Spark 中處理。

🧩 **即時模式從無狀態擴充到有狀態查詢**

Spark 在 4.1 加入 Real-Time Mode，逐筆處理到達的事件，而不是採用微批次（micro-batch）。Databricks 表示，相較微批次模式，延遲最多可降低至原本的 1/100。

第一版僅支援無狀態查詢，無法處理需要記住既有事件的工作負載。Spark 4.3 則新增支援：

- **串流聚合（streaming aggregation）**：例如持續統計每張卡的交易次數。
- **dropDuplicates**：對串流資料進行去重。
- **Scala／Java transformWithState**：處理需要維護狀態的查詢。

這些操作使用既有的 Structured Streaming API，可用於詐欺偵測、系統監控與個人化等場景。

🧩 **背景儲存進度，減少檢查點造成的停頓**

檢查點（checkpoint）會儲存進度與狀態，讓查詢在故障後恢復。Spark 4.1 使用同步儲存，處理程序必須等待儲存完成，因而可能出現延遲尖峰。

Spark 4.3 為即時模式加入非同步進度追蹤（asynchronous progress tracking），在背景儲存進度，讓事件持續流動。這項功能預設用於**無狀態**即時查詢；有狀態查詢目前仍在每次檢查點同步儲存。

📊 **Databricks 測試中，無狀態管線 P99 降至 61.3 毫秒**

Databricks 在 Amazon EKS 上測試每秒 10 萬筆事件的無狀態 Kafka → Spark → Kafka 管線，使用 7 個 CPU 核心、14 GB 記憶體，並將持久化檢查點存於 Amazon S3。

| Spark 4.3 進度儲存方式 | 端到端 P99 延遲 |
|---|---:|
| 同步 | 849 毫秒 |
| 非同步 | 61.3 毫秒 |

端到端延遲包含 Spark 處理時間，以及讀取和寫入 Kafka 的時間。這組結果顯示，開啟非同步進度追蹤後，P99 降低超過 90%。

在 Databricks 重新執行的另一項第三方基準測試中，Spark 4.3 的無狀態管線 P99 為 **27.7 毫秒**，Flink DataStream 為 **27.4 毫秒**，兩者中位數約為 6 毫秒。測試使用相同資源與每 60 秒一次的持久化檢查點；數值為多次執行結果的幾何平均。

這些數據來自特定測試環境，不能直接視為所有工作負載的延遲保證。

💡 **長時間執行的串流，改用並行階段與管線化 shuffle**

傳統 Spark shuffle 要求產生資料的階段完整結束後，消費資料的階段才能開始。這適用於有界批次工作，但即時串流的產生階段可能持續執行。

為了支援即時模式的有狀態操作，Spark 4.3 加入**並行階段排程（concurrent stage scheduling）**與**管線化 shuffle（pipelined shuffle）**。其中，Streaming Shuffle 讓產生與消費階段並行執行，不必等待完整 shuffle 結果產生。

有狀態操作仍使用 Structured Streaming 既有的狀態儲存與檢查點機制，因此低延遲模式不會改變其復原模型。

⚠️ **有狀態查詢仍會在檢查點停頓**

Databricks 指出，Spark 4.3 發行基準測試中的三種有狀態工作負載，端到端 P99 均低於 150 毫秒。不過，這類查詢尚未支援非同步進度追蹤，尾端延遲可能高於無狀態管線。

此外，Real-Time Mode 僅支援特定來源、接收端與操作，且只能使用 update 輸出模式。切換前應先確認查詢所需操作是否受支援。

🎯 **先從無狀態管線驗證，再測試自己的狀態規模**

現有 Spark 團隊可以先選一條無狀態管線試用即時模式，再加入有狀態查詢。啟用方式是調整查詢的 trigger：

- PySpark：`trigger(realTime=...)`
- Scala：`Trigger.RealTime(...)`

評估有狀態工作負載時，應依自己的狀態大小與檢查點間隔進行基準測試，再設定延遲目標。Spark 4.3 可透過 `pip install pyspark==4.3.0` 安裝；Databricks Runtime 19 也包含 Spark 4.3。

🔗 **來源**
- 標題：Spark is now the best engine for batch and real-time processing
- 作者／機構：Databricks
- 連結：https://www.databricks.com/blog/spark-now-best-engine-batch-and-real-time-processing

#ApacheSpark #RealTimeProcessing #StreamProcessing #StructuredStreaming #StatefulProcessing #LowLatency #Checkpointing #StreamingShuffle #ApacheFlink #Databricks
