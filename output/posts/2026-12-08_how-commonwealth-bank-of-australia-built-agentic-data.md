---
title: How Commonwealth Bank of Australia built agentic data lineage
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/how-commonwealth-bank-of-australia-built-agentic-data-lineage/
model: gpt-6.1-terra
generated_at: '2026-12-08T06:02:46.369376'
score: 79
---

📌 CBA 用 AI 代理追蹤資料血緣

TL;DR：CBA 結合知識圖譜與 AI 代理，讓團隊以自然語言查詢資料依賴及變更影響。

🎣 **資料血緣不只藏在圖表裡，也藏在工程師腦中**

當企業有數千條資料管線與資料表，靜態圖表和關鍵字搜尋就難以支援血緣探索。更麻煩的是，資料依賴關係散落在程式碼、排程設定、查詢日誌與工程師的經驗中，底層程式碼一變，既有紀錄就可能過時。

澳洲聯邦銀行（Commonwealth Bank of Australia，CBA）與 AWS Generative AI Innovation Center 合作，為對話式資料智慧應用程式 CommDataIQ 建立知識圖譜與代理式資料血緣能力，讓使用者透過自然語言探索資料環境。

🤔 **跨系統依賴讓變更影響難以判斷**

CBA 的資料環境橫跨內部部署與雲端，涵蓋既有系統與現代資料應用程式。資料從匯入到業務端消費，會經過多次轉換與跨應用程式交接；上游工作稍有延遲，就可能連帶影響下游交付。

要評估變更影響，工程師往往必須彙整多個應用程式的血緣資訊，再仰賴專家知識解讀依賴關係。缺乏整體可見性也可能導致重複建立管線、儲存重複資料集，增加計算與儲存成本。

🧩 **屬性圖譜保存依賴，代理按問題選擇工具**

這套方案有兩個核心元件：代表資料環境的**屬性圖譜（property graph）**，以及在圖譜上執行推理的 AI 代理。

Amazon Neptune Analytics 儲存資料血緣：節點代表資料表、資料集、檢視與管線等實體；邊則代表資料流、轉換與依賴關係。團隊選用它的原因包括最佳化的遍歷查詢、記憶體內圖譜儲存及向量嵌入能力；代理工具可使用 openCypher 查詢圖譜。

Amazon Bedrock AgentCore 則託管代理。使用者提出自然語言問題後，代理選擇適合的技能與工具查詢血緣圖譜，再回傳有圖譜資料依據的答案。團隊沒有採用開放式 Model Context Protocol（MCP）連線，而是定義特定用途的工具與函式，以降低回答缺乏依據的可能性；超出工具範圍的問題，代理則會表明無法回答。

AgentCore Observability 會記錄工具呼叫、模型呼叫與回應，讓團隊能檢視代理如何處理複雜的血緣問題。

💡 **五種技能涵蓋追蹤、變更與資料品質**

代理提供五項對應使用需求的技能：

- **血緣追蹤**：跨應用程式追查資料來源與流向，例如找出某張資料表經過轉換後，被哪些報表或資料表使用。
- **管線最佳化**：找出多餘的處理環節與瓶頸，指出可移除環節或整併資料表的路徑，並說明變更為何安全。
- **影響分析**：根據圖譜中的使用與依賴訊號，列出欄位變更或移除可能影響的下游使用者，並給出高、中、低嚴重程度。
- **資料整潔度**：透過結構相似度、命名模式與血緣訊號，比對重複資料集、多餘管線及孤立產物，標記可整併的候選項。
- **資料新鮮度**：檢查資料是否為最新，並呈現管線延遲訊號。

⚠️ **摘要未提供可量化成果**

文章摘要指出團隊測量了成果，但提供的內容沒有列出結果數據，因此無法據此判斷這套方案實際縮短了多少分析時間或降低了多少成本。

🎯 **把血緣查詢設計成可追溯的工具操作**

對管理複雜資料環境的團隊來說，這個案例的重點不只是加入自然語言介面，而是先以圖譜表達資料實體與依賴，再讓代理透過用途明確的工具查詢。這種設計可用於支援變更前的下游影響評估，也讓團隊能透過呼叫紀錄檢視代理的處理過程。

🔗 **來源**
- 標題：How Commonwealth Bank of Australia built agentic data lineage
- 作者／機構：Nivedha Balakrishnan
- 連結：https://aws.amazon.com/blogs/machine-learning/how-commonwealth-bank-of-australia-built-agentic-data-lineage/

#DataLineage #KnowledgeGraph #AIAgents #DataEngineering #AmazonNeptune #AmazonBedrock #AgentCore #ImpactAnalysis #DataFreshness #GenerativeAI
