---
title: Bring dashboards, datasets, and agents into one AWS Quick conversation
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/bring-dashboards-datasets-and-agents-into-one-aws-quick-conversation/
model: gpt-6.1-terra
generated_at: '2026-12-08T05:59:02.838726'
score: 83
---

📌 AWS Quick 整合儀表板與分析代理

TL;DR：AWS 整合儀表板、資料集與代理，讓使用者不必先選工具再提問。

🎣 **工具越多，答案反而越難找**

企業可能已經有可靠的儀表板、受治理的資料集，以及能回答問題的 AI 代理。但使用者仍得先知道：這個問題該去哪裡問？

AWS 的團隊發現，問題不在單一工具的能力，而在於如何讓使用者找到合適的來源，並信任答案。

🤔 **14 個工具與連接器，讓使用者承擔選擇成本**

AWS 的 Sales、Marketing and Global Services 團隊過去一年建立了三個對話式分析代理，分別處理績效洞察、客戶洞察與文字轉 SQL（text-to-SQL）。這些代理各自在其範圍內運作，但使用者也有數百個儀表板與受治理的資料集可供選擇。

團隊最初將代理各自部署為獨立連接器。幾個月內，工具與連接器增加到 14 個，帶來幾個問題：

- 使用者必須在提問前，先判斷該選哪個工具。
- 不同來源可能對同一名詞採用不同定義，導致同一問題得到不同數字。
- 每個代理各自執行資料存取控管，新增代理或擴大範圍都會增加審查負擔。

既有儀表板則有負責人與多年驗證經驗。因此，團隊選擇整合它們，而不是要求使用者放棄它們。

🧩 **保留各來源，用共同介面連接**

團隊曾評估用單一代理處理所有工作，最終選擇保留獨立來源。原因包括：不同任務需要不同系統，而且代理團隊與儀表板負責人各有自己的開發與維護節奏。

文章描述的設計，使用 AWS Quick、Amazon Bedrock AgentCore 與 MCP（Model Context Protocol）連接既有來源：

- **AWS Quick**：作為 MCP 客戶端，讓使用者在同一個介面中接觸代理、儀表板與資料集。
- **Quick 的技能層**：使用一組技能檔案處理理解工作。
- **AgentCore Gateway**：負責路由、身分與後端清單，並透過工具目錄納入來源。
- **既有後端**：各自保留適合其資料的處理方式，例如驗證產生的 SQL、推理知識圖譜關係，或提供經整理的儀表板。

MCP 提供客戶端探索與呼叫工具的共同介面，但不負責路由、驗證身分或管理後端。文章也指出，MCP 沒有定義授權；團隊的做法是使用共用身分層，將呼叫者經驗證的身分傳遞給各後端，由後端執行存取控管。

💡 **相同問題，也可能需要不同形式的答案**

統一入口不代表所有人都需要同一種輸出。文章舉例指出，業務主管詢問區域上月表現時，可能需要包含主要驅動因素與建議的簡短摘要；財務分析師提出相同問題時，則可能需要數字、差異拆解與來源資料表。

另一方面，最佳答案有時就是既有圖表。文章指出，從原始資料表重新計算可能與受信任的報表產生衝突，因此系統也能回傳現有圖表。

🎯 **先整合可信來源，再考慮新增入口**

對正在導入分析代理的團隊而言，這個案例提醒工程師：除了代理本身，也要規劃來源探索、路由、身分與資料治理。

可先盤點既有儀表板與資料集，以及各來源對指標的定義，再評估如何讓使用者從共同入口取得適合的答案。素材未詳述技能檔案的內容或路由實作，因此無法進一步判斷其具體設定與效果。

🔗 **來源**
- 標題：Bring dashboards, datasets, and agents into one AWS Quick conversation
- 作者／機構：Monica Jain
- 連結：https://aws.amazon.com/blogs/machine-learning/bring-dashboards-datasets-and-agents-into-one-aws-quick-conversation/

#AWS #AWSQuick #AmazonBedrock #AgentCore #MCP #AIAgents #BusinessIntelligence #DataGovernance #ConversationalAnalytics #TextToSQL
