---
title: 'Instructed-Retriever-2: frontier-quality search across enterprise data'
source: Databricks
url: https://www.databricks.com/blog/instructed-retriever-2-frontier-quality-search-across-enterprise-data
model: gpt-6.1-terra
generated_at: '2026-12-12T08:57:22.720426'
score: 72
---

📌 Databricks 用專用模型搜尋企業資料

TL;DR：Instructed-Retriever-2 以單一模型跨域搜尋，協助代理取得精簡證據。

🎣 **搜尋到相似內容，不代表找到答案**

企業代理回答問題前，可能得先從資料表、文件和商務應用中找出可靠證據。即使在同一個工作區，也可能有數十萬個名稱相似或描述不完整的資產。

Databricks 的做法不是讓通用模型處理每一步搜尋，而是使用專為搜尋訓練的 Instructed-Retriever-2，負責產生查詢並重新排序結果。

🧩 **單一模型處理三類搜尋內容**

Instructed-Retriever-2 可由主代理作為搜尋工具或子代理呼叫，涵蓋三個領域：

- **工作區資產**：例如資料表和儀表板，模型需要理解名稱、綱要及簡短描述。
- **文件內容**：例如合約或掃描收據；素材指出，複雜 PDF 中的文字、表格與圖表可透過 ai_prep_search 轉成可搜尋內容。
- **企業應用**：透過 MCP 存取非正式訊息、工單與會議紀錄等內容。

模型的兩項核心能力是**產生搜尋查詢**，以及依照候選結果是否真正回答問題進行**重新排序**（reranking）。主代理最後只取得排名靠前的證據，避免原始搜尋結果填滿其上下文。

🧩 **Wide & Deep 同時擴大覆蓋與搜尋深度**

Databricks 將兩種測試時擴展（test-time scaling）策略結合：平行搜尋提高覆蓋範圍，循序搜尋則進一步探索。每條搜尋路徑、每個步驟的結果最後會合併重新排序。

素材提供兩種設定：

- **10×1**：執行十條平行路徑，每條各搜尋一步。
- **5×2**：執行五條平行路徑，每條最多搜尋兩步。

Databricks 表示，在其測試設定中，增加平行搜尋每次查詢約多花半秒；增加一個循序步驟則約多花四秒。這讓代理可依搜尋需求選擇投入多少運算，但不同設定的延遲成本並不相同。

📊 **跨域評估強調品質、延遲與成本**

Databricks 使用涵蓋企業搜尋、工作區資產搜尋與文件內容搜尋的公開及內部基準，評估查詢產生和重新排序品質，並以跨領域 IR Search Index 彙整。

依 Databricks 的比較，Instructed-Retriever-2 單獨使用時，準確度高於素材列出的多個模型，延遲約為它們的一半；搭配 Wide & Deep 時，則在其比較中取得最高的跨領域 IR Search Index，且比部分對照模型更快。摘要未提供各模型的完整指標數值，因此無法從這些資訊判斷差距大小。

此外，Databricks 表示模型在指令遵循基準 IFEval 上，各項指標與基礎模型接近，差異位於信賴區間內。

💡 **重新排序要辨別的是「看似相關」的結果**

素材中的案例詢問某項工具呼叫追蹤變更的分階段推出計畫與控制開關。部分對照模型把一個標題措辭相近、但描述不同變更的結果排在第一位；Instructed-Retriever-2 則辨識出另一個結果中的「function-call telemetry」才與問題所指的追蹤變更相關。

這個例子說明，搜尋不只要找到包含相似詞彙的候選結果，還要判斷它是否真的對應問題。Databricks 表示，其難負例（hard-negative）訓練任務正是為了處理這類近似但不正確的結果。

🎯 **將搜尋視為可獨立調整的代理能力**

對建置企業代理的工程師而言，這項設計提供兩個值得關注的方向：以專用搜尋模型減少主代理接收的原始結果，以及依問題需求調整平行路徑與搜尋深度。

素材也指出，可透過 Databricks AI Runtime（AIR）開始使用自有資料訓練搜尋模型；但未提供具體訓練步驟或設定。

🔗 **來源**
- 標題：Instructed-Retriever-2: frontier-quality search across enterprise data
- 作者／機構：Databricks
- 連結：https://www.databricks.com/blog/instructed-retriever-2-frontier-quality-search-across-enterprise-data

#AgenticSearch #EnterpriseSearch #InformationRetrieval #Reranking #QueryGeneration #AIAgents #TestTimeScaling #Databricks #FineTuning #SearchModels
