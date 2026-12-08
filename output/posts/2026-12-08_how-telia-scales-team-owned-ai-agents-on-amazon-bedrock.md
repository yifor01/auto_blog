---
title: How Telia scales team-owned AI agents on Amazon Bedrock AgentCore
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/how-telia-scales-team-owned-ai-agents-on-amazon-bedrock-agentcore/
model: gpt-6.1-terra
generated_at: '2026-12-08T06:00:06.809811'
score: 83
---

📌 Telia 如何擴展團隊自有 AI 代理

TL;DR：Telia 以團隊自有代理、身分驗證與人工審核，將 AI 導入日常營運。

🎣 一個企業 AI 代理若要回答所有團隊的問題，是否也得持有所有團隊的資料與權限？

Telia 選擇了另一條路：讓熟悉領域的團隊自行建置代理，再由協調層分派請求。這個設計把團隊權限邊界與人工審核納入架構，而非等試點完成後才補上。

🤔 **目錄問題集中在少數資深工程師身上**

Telia Play 是 Telia 的電視與串流服務，其內容探索功能仰賴中繼資料。當組織內部有人詢問欄位來源、內容項目或紀錄合併時，工程師往往需要查詢多個後端系統才能回答。

在 12 個月內，Content Quality 領域的三個團隊累積了 754 個支援討論串，多數落到少數熟悉系統的資深工程師身上。

負責中繼資料目錄的 Enrichment & Platform API 團隊因此打造了 Content Quality 代理，希望讓其他人取得團隊的領域知識，同時建立可供其他團隊採用的架構藍圖。

🧩 **領域團隊擁有代理，協調層只負責分派**

Telia 採用聯邦式設計：由領域團隊建置並運行自己的代理，前方的協調層則決定該向哪個領域代理提問，不必理解各領域的內部運作。

目前投入生產環境的設計包括：

- **Content Quality 代理**：由負責中繼資料目錄的團隊打造。
- **知識代理（knowledge agent）**：從組織程式碼儲存庫的知識圖譜（knowledge graph）回答架構問題。
- **協調層（orchestrator）**：連接領域代理。

Telia 使用 Amazon Bedrock AgentCore 建置代理基礎設施，並透過 Amazon Bedrock 使用基礎模型，避免綁定單一模型供應商。Amazon VPC Lattice 則承載帳戶內及跨帳戶的代理與服務流量。

同一團隊之後加入了知識代理；協調層已投入生產，另有兩個團隊正依照相同藍圖建置領域代理。領域代理之間透過目標代理閘道互相呼叫，則是架構圖中標示的下一步。

🧩 **每個團隊有獨立閘道，每次請求重新驗證身分**

每個團隊在 Telia 的身分提供者 Microsoft Entra ID 註冊自己的應用程式，並在自己的 AWS 帳戶運行 AgentCore Gateway。工具執行前，閘道會驗證使用者權杖，並依據 Cedar 授權政策檢查權限。

協調層不直接轉送原始權杖，而是透過 AgentCore Identity，代表同一位使用者交換取得發給目標團隊應用程式的新權杖。這讓使用者角色在抵達團隊邊界時重新驗證，而不是直接繼承。

文章指出，每團隊一個閘道是治理選擇，而非技術必要條件；其目的是避免某個團隊的政策錯誤影響其他團隊的工具。

🧩 **讀取自動執行，寫入必須由人批准**

當代理提出會修改生產資料的操作時，流程會暫停，等待提出請求的人批准。這項限制寫在程式碼中，而不是交由模型自行遵守，因此提示無法讓代理自行批准寫入。

批准請求會透過協調層送回使用者，並使用模型情境協定（Model Context Protocol，MCP）的 Multi Round-Trip Requests 機制。請求本身攜帶狀態，代理在使用者回覆後才繼續執行。

📊 **首個代理從白板設計走到每日使用**

Content Quality 代理從 2025 年 12 月的白板構想到 2026 年 5 月下旬，進入每日生產使用。文章指出：

- 支援工作量較高峰時下降近 90%。
- 潛在回報約為運行成本的 3.3 倍。

AgentCore 也提供內建評估，用於衡量生產環境中的回答品質；素材未提供這些評估的具體結果。

🎯 **把權限與寫入審核納入代理架構**

對規劃企業代理的工程團隊而言，這個案例提供了三個可參考的設計方向：由領域團隊維護代理、在團隊邊界重新驗證身分，以及用程式碼強制要求人工批准寫入。

這些做法不保證適用所有組織，但有助於將既有團隊責任與資料權限，對應到多代理系統的設計中。

🔗 **來源**
- 標題：How Telia scales team-owned AI agents on Amazon Bedrock AgentCore
- 作者／機構：Erkin Ekici；與 Telia 的 Tomas Brimor 共同撰寫
- 連結：https://aws.amazon.com/blogs/machine-learning/how-telia-scales-team-owned-ai-agents-on-amazon-bedrock-agentcore/

#AIAgents #MultiAgentSystems #AmazonBedrock #AgentCore #EnterpriseAI #IdentityAndAccess #Authorization #HumanInTheLoop #MCP #KnowledgeGraph
