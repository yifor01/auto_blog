---
title: Cross-agent semantic memory with Amazon Bedrock AgentCore
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/cross-agent-semantic-memory-with-amazon-bedrock-agentcore/
model: gpt-6.1-terra
generated_at: '2026-12-08T05:57:01.980604'
score: 87
---

📌 Amazon Bedrock 跨 Agent 共享記憶

TL;DR：AgentCore memory 讓多個 Agent 共享客戶脈絡，減少重複提問與回應不一致。

🎣 **客戶說過的偏好，下一個 Agent 卻不知道**

企業可能分別用 Agent 處理銷售、客服與推薦。但如果每個 Agent 都從零開始對話，客服無法取得銷售過程的脈絡，推薦系統也無法利用客戶在客服對話中表達的偏好。

AWS 這篇文章介紹如何使用已正式推出的 Amazon Bedrock AgentCore memory，讓多個 Agent 共用客戶記憶，同時處理資料隔離與敏感資訊風險。

🤔 **文件檢索能補知識，對話記憶還需要額外設計**

檢索增強生成（Retrieval Augmented Generation，RAG）擅長讓 Agent 根據文件知識回答，但跨 Agent 分享對話脈絡與習得的偏好，仍需要額外工程。

文章指出，專用記憶服務可以自動從互動中擷取並整合知識，與 RAG 互補。示範架構讓銷售、客服與推薦 Agent 共用一個記憶儲存資源。

🧩 **共用記憶資源，靠一致的客戶 ID 串接脈絡**

AgentCore memory 的設計重點是記憶策略（memory strategies）與命名空間（namespace）。文章的實作流程如下：

1. 建立供所有 Agent 共用的記憶資源，並定義要擷取哪些知識的策略。
2. 各 Agent 寫入對話事件，對同一位客戶使用一致的 `actorId`，讓記憶落在相同的客戶範圍。
3. AgentCore memory 非同步擷取長期記憶；其他 Agent 可在對話前或對話中查詢客戶脈絡。
4. 新互動持續產生記憶，系統會比較既有紀錄，並可能調和或合併相關內容。

`{actorId}` 與 `{sessionId}` 會在事件進入時動態解析，不需要把 ID 寫死在命名空間模板中。策略名稱則使用底線，因為 API 命名規則不允許連字號。

⚠️ **記憶更新不是即時完成，衝突也不一定自動解決**

長期記憶擷取與後續整合都是非同步作業，可能需要數分鐘。工程師應輪詢結果，而不是假設寫入事件後就能立即查到記憶。

新舊事實也可能同時存在。文章建議 Agent 在資訊衝突時優先採用較新的紀錄，但不能假設系統會自動解決每個衝突。

💡 **命名空間決定共享範圍，但不等於寫入隔離**

文章提出幾種組織方式：可以讓所有 Agent 共享同一個客戶視圖，也可以為各 Agent 保留領域專屬命名空間，另設共享空間存放跨領域知識。

需要租戶隔離時，文章建議為不同組織或租戶建立獨立記憶資源。`{orgId}`、`{customerId}`、`{tenantId}` 和 `{agentId}` 都不是受支援的模板變數；可使用 `{actorId}` 表示客戶，並用 `{sessionId}` 區分 Agent 的工作階段。

**重要差異是：命名空間用來限制檢索，不直接指定事件寫入位置。** 每個事件都會經過所有已設定的策略處理；若需要寫入隔離，應使用獨立記憶資源，而不是依賴個別命名空間的寫入權限。

⚠️ **IAM 控制 Agent 權限，敏感資訊還需另外防護**

AgentCore memory 的 API 呼叫透過 AWS IAM 驗證。文章建議每個 Agent 使用自己的 IAM 角色，並以最小權限限制存取範圍：

- 用 `actorId` 條件控制 Agent 可替哪位客戶寫入事件。
- 用命名空間條件控制 Agent 可讀取哪些紀錄。
- 將條件綁定至已驗證的客戶身分；IAM 驗證的是 Agent 工作負載，並非終端客戶。
- 例如，推薦 Agent 只需要偏好與事實，可限制其讀取範圍，避免存取原始互動逐字稿。

由於記憶可能從原始對話中擷取，客戶提供的敏感資料也可能被存成紀錄。文章建議以 Amazon Bedrock Guardrails 作為個人識別資訊（PII）偵測與遮蔽的主要防線，正規表示式（regex）只能作為額外的前置過濾層；也應考慮過濾 API 金鑰與連線字串等機密。

🎯 **先設計身分、隔離與更新處理，再串接 Agent**

規劃跨 Agent 記憶時，先確認同一客戶在各 Agent 間使用一致的 `actorId`，再依共享需求劃分命名空間，並為需要寫入隔離的租戶配置獨立資源。同時，應讓應用程式處理記憶尚未產生或新舊紀錄並存的情況。

文章中的程式碼僅供示範與教學，不能直接用於正式環境。部署前仍須進行安全審查與測試、套用最小權限，並依組織合規要求驗證 PII 處理方式。

🔗 **來源**
- 標題：Cross-agent semantic memory with Amazon Bedrock AgentCore
- 作者／機構：Amit Banerjee
- 連結：https://aws.amazon.com/blogs/machine-learning/cross-agent-semantic-memory-with-amazon-bedrock-agentcore/

#AIAgents #SemanticMemory #AgentCore #AmazonBedrock #MultiAgent #RAG #IAM #DataIsolation #PII #AWS
