---
title: Elsewhere
source: Simon Willison
url: https://simonwillison.net/elsewhere/
model: gpt-6.1-terra
generated_at: '2026-12-05T23:28:21.274527'
score: 52
---

📌 Datasette 圖表涵蓋完整查詢結果

TL;DR：Datasette Charts 用 SQL 彙整完整結果集，讓工程師不必只看當前頁面的圖表。

🎣 查詢結果有好幾頁時，圖表呈現的是全部資料，還是只有眼前這一頁？

Simon Willison 介紹的 Datasette Charts 外掛，將圖表轉成 SQL 查詢，針對完整結果集進行彙整，改善過去部分圖表外掛只處理當前頁面資料的限制。

🧩 **圖表由完整結果集彙整而成**

Datasette Charts 可處理 Datasette 中的資料表或任意 SQL 查詢。作者描述的圖表產生流程如下：

1. 外掛依資料列的特徵，透過啟發式規則建議適合的圖表類型。
2. 建議縮圖直接以資料產生；選取後可展開圖表並修改，也可以從頭手動建立。
3. 外掛將圖表編譯成 SQL 查詢，使用 GROUP BY、時間分桶（time bucketing）和視窗函式（window functions），彙整完整結果集。
4. 每次查詢回傳的結果以 5,000 列為上限，供圖表顯示。

對較大的資料表，外掛會以取樣方式協助建議圖表，避免為了推薦圖表而評估完整結果集。

相較之下，作者指出，先前的部分圖表外掛只會顯示當前頁面的結果，通常最多 100 列。新外掛則能在彙整階段納入完整結果集，即使資料規模可能達數百萬列。

💡 **圖表狀態可分享，也能由其他外掛擴充**

圖表目前的設定會保存在網址的 fragment（片段識別碼）中，因此可以加入書籤或分享。外掛內含 D3、Observable Plot 和 topojson-client，用來提供多種圖表類型。

Datasette Charts 也提供外掛掛鉤（plugin hook），讓其他外掛定義新的圖表類型。作者在試作時發現掛鉤設計有一些使用上的摩擦，後續版本因此進行調整。

圖表支援以線條、陰影區域和標籤加上註解。若同時安裝 Datasette Agent，也可以透過對話要求產生圖表，包括帶有註解的圖表。

⚠️ **作者將外掛描述為 alpha 階段**

作者在介紹初版時表示，Datasette Charts 仍處於 alpha 階段。素材沒有提供完整的限制清單或效能測試數據，因此不宜據此推論其正式環境的適用程度。

🎯 **先確認圖表的資料涵蓋範圍**

對使用 Datasette 探索資料的工程師而言，這個外掛提供了一個值得留意的做法：讓資料庫先彙整完整查詢結果，再將結果交給圖表顯示。評估圖表工具時，也應確認它處理的是完整結果集，還是僅目前載入的頁面。

🔗 **來源**
- 標題：Elsewhere
- 作者／機構：Simon Willison
- 連結：https://simonwillison.net/elsewhere/

#Datasette #DataVisualization #SQL #DataAnalytics #OpenSource #PluginArchitecture #DataAggregation #InteractiveCharts #DataExploration #DatasetteAgent
