---
title: How Carbon Arc builds data pipelines in hours with Amazon Bedrock AgentCore
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/how-carbon-arc-builds-data-pipelines-in-hours-with-amazon-bedrock-agentcore/
model: gpt-6.1-terra
generated_at: '2026-12-08T06:01:08.637804'
score: 81
---

📌 Agent 兩小時半打造資料管線

TL;DR：Carbon Arc 用 Agent 產生並測試管線程式碼，人工審查仍是交付關鍵。

🎣 **程式碼寫得更快，不代表資料馬上能交付**

Carbon Arc 的資料管線曾由工程師逐條手寫，新資料資產交付客戶的時間中位數為 59 天。導入 Agent 後，程式碼產生與測試約需兩個半小時，但端到端交付的中位數仍為 36 天。

差距反映了工程自動化的另一個瓶頸：當產生程式碼變快，人工審查就成了限制交付速度的關鍵環節。

🤔 **每份資料都需要不同的工程判斷**

Carbon Arc 接收交易、App 使用情況、點擊串流（clickstream）與監管申報等第三方資料，並將紀錄對應到自有的本體（ontology），涵蓋品牌、公司、公眾角色人物與地點。

資料資產必須通過法律與合規審查，再經過已測試的管線清理、對應與發布，才能交付客戶。管線雖然有共同規則，工程師仍須逐一判斷重複紀錄如何取捨、哪個欄位是業務鍵，以及哪個日期決定報告期間。

在 19 個資料資產中，工程師平均每個資產手寫的 Apache Spark 程式碼**中位數約為 2,050 行**。截至 2026 年第一季，手工流程每季交付 1 至 3 個資料資產，距離每週 2 至 3 個的規劃目標仍有差距。

🧩 **統一平臺讓不同入口共用 Agent 能力**

Carbon Arc 建立名為 MACARON 的 Agent 平臺，將相關工作流程集中到 Amazon Bedrock AgentCore runtime。Slack 訊息、排程的 Apache Airflow 任務、命令列呼叫或 GitHub 工作流程，都會觸發同一個入口。

入口會載入一項 skill，也就是定義 Agent 能做什麼、能使用哪些工具、支出上限與必須回傳結果的設定。Agent 使用 Claude Agent SDK，搭配 Amazon Bedrock 上的 Anthropic Claude 模型。

平臺透過工具存取 Amazon S3 與 Amazon EMR 上的資料，也透過 AgentCore Gateway 連接 GitHub 和 Linear。AgentCore 提供長時間執行環境、受管控的工具存取、憑證保管與 Amazon CloudWatch 遙測等能力。

🧩 **程式控制流程，Agent 處理步驟中的判斷**

MACARON 的主要工作負載是擷取、轉換與載入（ETL）工廠。它從分析師撰寫的資料規格出發，產生待人工審查的管線程式碼：

1. 分析師提供規格，描述各資料表、重複資料處理方式與交付內容。
2. 程式碼控制工作順序及每次寫入 GitHub 的操作；Agent 負責各步驟中的判斷。
3. 產出的 pull request（PR）先通過自動檢查、AI 審查及真實資料樣本測試；若失敗則交回修復 Agent。
4. 人員審查並合併 PR。工廠不會自行合併程式碼，也不會寫入正式環境資料。

處理新供應商之前，團隊會先只依據規格重建現有的正式資料資產，再與已知正確的管線比較。人工修正也會記錄在長期記憶圖譜中，供後續執行參考。

📊 **產生程式碼約兩個半小時，交付時間仍取決於審查**

Carbon Arc 表示，其結果取決於自身實作與資料，且平臺仍處於早期階段：

- Agent 約用**兩個半小時**撰寫並測試管線程式碼，模型成本約 **23 美元**。
- 導入後的端到端交付時間中位數為 **36 天**；優先安排審查的案例，在資料規格定稿後 **4 天**交付。
- 最近兩個資料資產中，合併的程式碼有不到 **2%** 由人員撰寫。
- 2026 年 9 月 4 日至 10 月 8 日，自動檢查在人工審查前攔下 **1,006 個問題**；多數是 Agent 產生的程式碼錯誤，並由修復 Agent 修正。
- 2026 年 9 月的 AgentCore 費用約為 **117 美元**。

🎯 **先設計審查邊界，再衡量自動化速度**

這個案例的重點不只是縮短程式碼產生時間，而是把 Agent 放在有明確邊界的流程中：由程式控制順序與寫入操作，透過多層檢查攔截問題，最後保留人工合併權限。

對工程團隊而言，評估類似工作流程時，應區分**程式碼產生時間**與**端到端交付時間**。Carbon Arc 的下一步也不是單純加快生成，而是縮短審查週期，以接近每週交付 2 至 3 個資料資產的目標。

🔗 **來源**
- 標題：How Carbon Arc builds data pipelines in hours with Amazon Bedrock AgentCore
- 作者／機構：Connor Moore、Shashank Ramachandran／Carbon Arc
- 連結：https://aws.amazon.com/blogs/machine-learning/how-carbon-arc-builds-data-pipelines-in-hours-with-amazon-bedrock-agentcore/

#AI #AIAgents #AmazonBedrock #AgentCore #DataPipelines #ETL #ApacheSpark #DataEngineering #CodeGeneration #HumanInTheLoop
