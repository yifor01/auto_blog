---
title: Placer.ai goes real-time with Databricks
source: Databricks
url: https://www.databricks.com/blog/placerai-goes-real-time-databricks
evidence_grade: B
insights:
  facts: 中位數請求延遲改善約 5 至 6 倍，但缺少絕對數值 根據 Databricks 提供的案例，遷移後即使負載成長，服務成本仍下降，請求的 p50
    延遲約改善 5 至 6 倍。不過，素材未提供絕對延遲、成本金額或負載規模。 其他可核對的結果包括： - 團隊以典型正式環境查詢進行壓力測試；資料代理團隊表示，Lakehouse//RT
    的延遲與成本均優於其開源 Spark 叢集。其他團隊也自行測試，觀察到相同的並行與吞吐表現，但素材未列出具體數值。 - 切換前後的結果核對中，一項關鍵受眾指標的
    260 個值全部吻合。 - 送往 Lakehouse//RT 的請求中，約 0.7% 使用 Spark 自動備援。 - 資料代理分析請求的時間由服務層客戶端量測，比較切換前兩週與切換後兩週；素材未提供該比較的個別時間數值。
  analysis: 已有共用治理資料表的團隊，可能較容易採用 這個案例的關鍵不只是更換查詢引擎，也包括把部分原本分散在服務與預先計算副本中的邏輯改為 SQL，並共用同一套服務平臺。
    如果團隊已在 Unity Catalog 中維護可供查詢的資料表，且現有工作能改寫為 Spark SQL，類似遷移可能減少資料搬移與多套服務系統的維護工作。相對地，仍需投入
    SQL 改寫、結果核對與備援機制的工作。
  limitations: 案例尚不足以證明所有工作負載都有相同收益 素材未說明 Reyden 的引擎內部設計，也沒有提供完整基準測試設定、延遲分布、成本數值或其他系統的量化比較。因此，不能直接將此案例的延遲與成本改善幅度套用到不同資料規模或查詢。
    此外，部分大型請求仍使用 Spark，表示案例並未證明所有工作負載都已由 Lakehouse//RT 承接。
  validation: 建議先以代表性查詢驗證，再決定遷移範圍 建議選取現有服務中的代表性查詢，在相同資料與可比負載下，比較舊引擎與新方案的結果一致性、p50
    延遲及服務成本；同時記錄需要備援的請求比例。若結果符合產品需求，再逐項擴大遷移，而非一次切換所有工作負載。
title_zh: Databricks 助 Placer.ai 整合即時查詢
tldr: Placer.ai 改用 Lakehouse//RT 服務線上分析，減少資料副本與維運負擔。
evidence:
- claim: 📊 中位數請求延遲改善約 5 至 6 倍，但缺少絕對數值
  excerpt: ''
- claim: 根據 Databricks 提供的案例，遷移後即使負載成長，服務成本仍下降，請求的 p50 延遲約改善 5 至 6 倍。不過，素材未提供絕對延遲、成本金額或負載規模。
  excerpt: ''
- claim: '- 送往 Lakehouse//RT 的請求中，約 0.7% 使用 Spark 自動備援。'
  excerpt: Spark remains as an automatic fallback (about 0.7% of the requests sent
    to Lakehouse//RT), and for a few very large requests that need a data layout the
    team is still building.
model: gpt-6.1-terra
generated_at: '2026-12-14T07:14:19.380579'
score: 68
---

📌 Databricks 助 Placer.ai 整合即時查詢

TL;DR：Placer.ai 改用 Lakehouse//RT 服務線上分析，減少資料副本與維運負擔。

要讓產品快速回應分析查詢，不一定只能為每種需求建立獨立的服務系統。Placer.ai 原本正是這麼做的，但多套系統也帶來多份資料、管線與安全模型。

Databricks 分享的案例指出，Placer.ai 將多種線上分析工作負載整合到 Lakehouse//RT，直接查詢受 Unity Catalog 管理的資料表。

🤔 **多套服務系統讓資料交付變得繁重**

Placer.ai 提供人流與消費相關的市場情報，服務零售、商用不動產和地方政府等組織。其資料平臺需要支援產品互動功能、分析、批次匯出與內部工具；其中，互動功能需要在一秒內回應。

過去，各團隊為不同需求建立服務路徑，包括嵌入式 Spark 叢集、雲端資料倉儲、代管鍵值儲存，以及 ClickHouse 和 DuckDB。各系統分別維護資料副本、管線和安全模型，逐漸增加維運負擔。

🧩 **從預先計算的副本，轉向直接查詢治理後的資料**

Lakehouse//RT 是由 Databricks Reyden 引擎驅動的即時資料倉儲。Placer.ai 將其用作共用服務平臺，直接讀取 Unity Catalog 中的資料表；Unity Catalog 原本已提供資料治理、中繼資料與資料血緣。

這次調整包括：

- **資料代理的分析請求**：原本作為嵌入式開源 Spark 叢集的工作執行，複雜請求需時數十秒；遷移後，多數分析讀取改寫為 Lakehouse//RT 上的單一 SQL 陳述式。
- **熱門資料讀取**：原本依賴代管鍵值儲存中的預先計算副本，並以每晚工作更新；遷移後，資料代理的大多數讀取不再依賴需要同步的獨立儲存。
- **指標計算**：原本讀取預先建立的寬表，新增或變更指標時需要重建；遷移後，資料團隊將 SQL 邏輯發布至 Unity Catalog，服務層再透過 Lakehouse//RT 即時計算結果。
- **線上分析平臺**：Lakehouse//RT 取代原有雲端資料倉儲、傳統 SQL 倉儲及 DuckDB 的線上分析用途，並承載整合後的工作負載。

這並不代表 Spark 完全退出。案例指出，Spark 仍是自動備援，也處理少數需要團隊仍在建置之資料布局的大型請求。

🧩 **沿用 Spark SQL 與資料表，逐項核對後切換**

Databricks 表示，Lakehouse//RT 使用相同的 Spark SQL，並讀取相同的 Unity Catalog 資料表，因此團隊不需要遷移資料。遷移方式是將 Spark 工作改寫為 SQL 陳述式，在相同資料上與舊版 Spark 程式碼核對，再切換服務，並保留 Spark 作為自動備援。

第一項工作負載在首次測試後第十天上線；接下來五週，約有 13 項工作負載完成遷移。每次切換前，團隊都會與舊引擎比對結果。

📊 **中位數請求延遲改善約 5 至 6 倍，但缺少絕對數值**

根據 Databricks 提供的案例，遷移後即使負載成長，服務成本仍下降，請求的 p50 延遲約改善 5 至 6 倍。不過，素材未提供絕對延遲、成本金額或負載規模。

其他可核對的結果包括：

- 團隊以典型正式環境查詢進行壓力測試；資料代理團隊表示，Lakehouse//RT 的延遲與成本均優於其開源 Spark 叢集。其他團隊也自行測試，觀察到相同的並行與吞吐表現，但素材未列出具體數值。
- 切換前後的結果核對中，一項關鍵受眾指標的 260 個值全部吻合。
- 送往 Lakehouse//RT 的請求中，約 0.7% 使用 Spark 自動備援。
- 資料代理分析請求的時間由服務層客戶端量測，比較切換前兩週與切換後兩週；素材未提供該比較的個別時間數值。

💡 **已有共用治理資料表的團隊，可能較容易採用**

這個案例的關鍵不只是更換查詢引擎，也包括把部分原本分散在服務與預先計算副本中的邏輯改為 SQL，並共用同一套服務平臺。

如果團隊已在 Unity Catalog 中維護可供查詢的資料表，且現有工作能改寫為 Spark SQL，類似遷移可能減少資料搬移與多套服務系統的維護工作。相對地，仍需投入 SQL 改寫、結果核對與備援機制的工作。

⚠️ **案例尚不足以證明所有工作負載都有相同收益**

素材未說明 Reyden 的引擎內部設計，也沒有提供完整基準測試設定、延遲分布、成本數值或其他系統的量化比較。因此，不能直接將此案例的延遲與成本改善幅度套用到不同資料規模或查詢。

此外，部分大型請求仍使用 Spark，表示案例並未證明所有工作負載都已由 Lakehouse//RT 承接。

🎯 **建議先以代表性查詢驗證，再決定遷移範圍**

建議選取現有服務中的代表性查詢，在相同資料與可比負載下，比較舊引擎與新方案的結果一致性、p50 延遲及服務成本；同時記錄需要備援的請求比例。若結果符合產品需求，再逐項擴大遷移，而非一次切換所有工作負載。

🔗 **來源**
- 標題：Placer.ai goes real-time with Databricks
- 作者／機構：Databricks
- 連結：https://www.databricks.com/blog/placerai-goes-real-time-databricks

#Databricks #PlacerAI #LakehouseRT #Reyden #UnityCatalog #SparkSQL #RealTimeAnalytics #DataWarehouse #DataGovernance #DataEngineering
