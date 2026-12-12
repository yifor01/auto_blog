---
title: How Traackr built AI-native creator marketing on Databricks
source: Databricks
url: https://www.databricks.com/blog/how-traackr-built-ai-native-creator-marketing-databricks
model: gpt-6.1-terra
generated_at: '2026-12-12T08:59:54.305814'
score: 51
---

📌 Traackr 的 AI 創作者行銷架構

TL;DR：Traackr 整合資料、模型與 API，讓工程團隊以受治理的資料支援 AI 決策。

創作者行銷的資料愈來愈多，但資料多不代表 AI 就能做出可靠判斷。當資料邏輯散落在不同儲存庫，同一個指標可能產生不同版本，連帶影響 AI 洞察與決策的一致性。

Traackr 因此花了約七個月，在 Databricks 上重建平臺的智慧層，目標是從資料紀錄系統轉向創作者行銷決策引擎。

🤔 **資料重複，讓 API 與 AI 難以共用一致指標**

Traackr 協助品牌跨市場規劃、衡量及比較創作者行銷活動，資料涵蓋創作者、內容、品牌與活動，來源包括社群平臺和第三方供應商。

隨著平臺成長，資料整合與解讀規則分散在不同儲存庫。每個 API、匯出功能或 AI 功能都得重新建立資料邏輯，數字也可能因此出現差異。團隊將 Databricks 從原本的分析沙盒，擴充為集中管理資料、指標與 AI 模型的平臺。

🧩 **模型透過統一閘道存取，依工作負載選用**

Traackr 的所有 AI 功能都透過 Databricks Unity Gateway 存取模型。團隊針對大量貼文分析、圖片與影片檢視，以及 AI 代理等工作負載，選擇適合的模型類型。

這個做法也讓團隊能在同一處切換模型，追蹤各功能的使用量、成本與品質；當某個供應商發生問題時，則可切換至備援供應商。

💡 **AI 策略顧問的評估結果，也用來補足資料缺口**

Traackr 的 AI 創作者行銷策略顧問 Abigail 於 2026 年 9 月推出，涵蓋從創作者探索到活動進行期間的每日建議。它使用在 Databricks 上產生的 AI 內容洞察，評估創作者、建議各階段行動，並呈現表現較佳的內容類型與平臺。

這些洞察可透過 Databricks 追蹤；團隊每天使用 LLM 評審（LLM judges）評估互動結果。若評估顯示某個市場的創作者資料涵蓋不足，平臺與資料營運團隊就會利用這個訊號補充資料。

🧩 **Lakebase 讓對外 API 與分析人員共用資料**

Traackr 的新 API 完全建置於 Databricks Lakebase，向客戶提供創作者、活動與內容相關的 AI 洞察。

過去，分析資料要進入客戶使用的系統，需經過 MongoDB 與 RDS 之間複雜的反向 ETL（reverse-ETL）；API 讀取的也是每晚更新一次的獨立副本。Lakebase 將交易與分析資料整合在一處，現在 API 使用的資料與分析人員相同，且全天持續更新。

品牌因此可直接將 Traackr 資料串接至既有工具，無須手動匯出。同一基礎上的 MCP 伺服器也讓 AI 助手能直接使用客戶自己的 Traackr 資料。

📊 **內部分析從數小時縮短至數分鐘**

Traackr 的專業服務、客戶成功與資料營運團隊，使用 Campaign Genie 代理自動化原本需要手動執行的分析。

Databricks 表示，在所述的最近 90 天內，40 名團隊成員向 Traackr 的 Genie 代理提出超過 5,000 個問題；原本需要數小時的分析，如今數分鐘即可完成。

🔒 **資料與模型共用存取控制**

Traackr 表示，每個 AI 工作流程在發布前都會接受評估，上線後也會持續以人工標註的參考資料集與標準問題集監控。

資料、模型與代理共用一套存取控制；代理只能在已登入客戶的帳戶範圍內操作，客戶擁有的資料也不會用於訓練 AI 模型。

🎯 **將資料品質納入 AI 功能的日常維運**

這個案例的重點不只在於選用模型，也在於讓 API、分析與 AI 功能共用受治理的資料，並把輸出評估結果回饋給資料團隊。對工程團隊而言，設計 AI 功能時，可同時規劃資料來源、存取權限、模型監控，以及發現資料缺口後的處理流程。

🔗 **來源**
- 標題：How Traackr built AI-native creator marketing on Databricks
- 作者／機構：Databricks
- 連結：https://www.databricks.com/blog/how-traackr-built-ai-native-creator-marketing-databricks

#AI #CreatorMarketing #Databricks #DataGovernance #AIAgents #LLM #ModelEvaluation #Lakebase #API #DataEngineering
