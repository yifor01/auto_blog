---
title: 'Efficient column updates: add and update columns 10x faster'
source: Databricks
url: https://www.databricks.com/blog/efficient-column-updates-add-and-update-columns-10x-faster
model: gpt-6.1-terra
generated_at: '2026-12-03T19:16:15.140929'
score: 81
---

📌 Databricks 新欄位回填快 10 倍

TL;DR：Databricks 推出 Beta 功能，僅寫入新增欄位的值，減少特徵回填時的檔案重寫。

🎣 **新增欄位很快，填入資料卻可能很慢**

AI 與 ML 資料表經常因新特徵、標籤或嵌入向量而增加欄位。新增空欄位本身很快，但把值回填進去，可能需要重寫既有資料檔。

當代理程式持續提出特徵、訓練模型並檢查結果時，這個成本會隨實驗次數增加。Databricks 的 Efficient Column Updates 正是針對欄位回填的重寫成本而設計。

🧩 **新值寫入附屬檔案，讀取時再合併**

傳統的寫入時複製（copy-on-write）更新方式，會完整重寫受影響的資料檔，即使只有新欄位的值改變。

Efficient Column Updates 則把新值存入既有資料檔旁的附屬檔案（sidecar file），不重寫原有檔案。查詢時，引擎會讀取並結合兩者，查詢結果維持不變。

這項功能省去的是**既有欄位的重寫**；更新仍需讀取輸入並計算新值。

📊 **50 GB 資料表測試從 15 分鐘縮短至 88 秒**

Databricks 使用一張包含 600 萬列、1,000 個欄位的 50 GB 資料表進行測試。新增欄位並填入資料時：

- 一般更新：15 分鐘
- Efficient Column Updates：88 秒

Databricks 表示，該測試的速度提升約為 10 倍。這是特定資料表與操作下的結果，不能直接推定其他工作負載也有相同提升。

🎯 **啟用後仍以原有 SQL 新增及更新欄位**

這項功能目前為 Beta，適用於 Unity Catalog 管理的 Delta 資料表，讀寫時需使用 Databricks Runtime 19 以上版本。

使用流程如下：

1. 由工作區管理員在 Previews 頁面啟用 Efficient Column Updates，並設定資料表屬性。
2. 以 `ALTER TABLE ... ADD COLUMN` 新增欄位，再以 `UPDATE` 填入資料。
3. 像使用其他欄位一樣查詢、檢查，或將其加入模型特徵清單。

資料表還需要 catalog commits、row tracking、deletion vectors，以及 `id` 模式的 column mapping；這些設定須在建立資料表時考量。

⚠️ **停用後仍有版本要求，Beta 階段宜先用非關鍵資料表測試**

將資料表屬性設為 `false` 可停止寫入新的欄位檔案，再執行 `REORG TABLE ... APPLY (PURGE)`，將既有欄位檔案合併回資料檔，欄位值會保留。

但停用後，資料表仍要求 Databricks Runtime 19 以上；Beta 階段也不支援 `DROP FEATURE`。Databricks 因此建議先在非關鍵資料表上試用。

Apache Iceberg 的支援仍在規劃中，Databricks 表示正與開源社群合作，將此能力加入其規格。

🔗 **來源**
- 標題：Efficient column updates: add and update columns 10x faster
- 作者／機構：Databricks
- 連結：https://www.databricks.com/blog/efficient-column-updates-add-and-update-columns-10x-faster

#Databricks #DeltaLake #DataEngineering #MachineLearning #FeatureEngineering #ColumnUpdates #CopyOnWrite #UnityCatalog #SQL #ApacheIceberg
