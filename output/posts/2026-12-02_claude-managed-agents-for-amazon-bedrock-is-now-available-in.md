---
title: Claude Managed Agents for Amazon Bedrock is now available in public preview
source: Claude Blog
url: https://claude.com/resources/articles/claude-managed-agents-for-amazon-bedrock
model: gpt-6.1-terra
generated_at: '2026-12-02T14:42:45.902793'
pinned: true
---

📌 Anthropic 託管代理進駐 Bedrock

TL;DR：Claude Managed Agents 公開預覽，讓團隊在 AWS 治理框架下建置長時間執行的代理。

🎣 建置 AI 代理不只要考慮模型能力：工具在哪裡執行、資料由誰處理，以及如何沿用既有的安全政策，同樣影響能否投入正式環境。

Anthropic 宣布 Claude Managed Agents for Amazon Bedrock 開放公開預覽，由 AWS 操作服務並處理資料，讓 Bedrock 客戶透過既有的 AWS 基礎設施建置自主代理。

🧩 **代理執行框架針對 Claude 調整**

Claude Managed Agents 是一組可組合的 API，用來大規模建置與部署代理。其代理執行框架（agent harness）包含安全控制與基礎設施，並針對 Claude 調整工具呼叫、上下文處理與重試機制，支援長時間執行的任務。

在 Amazon Bedrock 方案中，提示、輸出、代理記憶與工作階段歷史紀錄保留在 AWS；代理執行程式碼所使用的工具與環境則位於客戶自己的 AWS 帳戶。

🤔 **沿用 AWS 工具執行環境與治理機制**

這項服務可與既有的 AWS 資源整合：

- **工具執行**：代理工具在客戶 AWS 帳戶中的 AgentCore Runtime 沙箱執行，每個工作階段使用一個容器。
- **檔案存取**：代理可使用從 Amazon S3 儲存貯體掛載的檔案。
- **系統整合**：代理可透過 AgentCore Gateway 存取模型上下文協定（Model Context Protocol，MCP）工具與內部系統。Gateway 保存憑證，並套用團隊定義的 IAM 角色。
- **安全治理**：安全與合規團隊可沿用 Bedrock 審查流程和政策；服務包含靜態加密、IAM 政策與 CloudTrail。

💡 **兩種 AWS 部署方式，差別在服務營運與資料處理**

AWS 客戶可選擇兩種 Claude Managed Agents 使用方式：

- **Claude Managed Agents for Amazon Bedrock**：由 AWS 操作服務，適合需要 AWS 作為資料處理者，或希望推論保留在支援地理區域的企業。
- **Claude Managed Agents on Claude Platform on AWS**：由 Anthropic 操作服務並處理資料，適合需要完整 Claude Platform 的團隊；新功能通常在推出當天提供。存取與計費透過 AWS 帳戶進行，使用量計入 AWS 承諾消費額。

此外，Claude Managed Agents 也可透過原生 Claude Platform 使用；自我託管方案則處於私人測試階段。

📊 **早期客戶測試涵蓋審批與長時間工作流程**

Anthropic 表示，早期客戶正測試跨系統、長時間執行的代理任務，其中包含需要審批的流程。例如，Ripple 表示數天內便從初步測試進展到執行排程發布與部署後審查代理。

Above Security 則表示，將其 Discovery 代理遷移至 Bedrock 方案後，在維持相同準確度的情況下，模型成本降低 41%。這是單一客戶的回報，素材未提供評估條件，因此不宜視為通用效益。

🎯 **先從跨系統且需要治理的任務評估**

如果團隊已在 Amazon Bedrock 上建立安全審查與 AWS 資源管理流程，可以評估將長時間任務交由代理處理，例如程式碼現代化、事件管理、研究實驗或稽核資料整理。對需要人工審批的流程，也可參考早期客戶的測試方向。

Anthropic 表示，Claude Managed Agents 不收取額外費用；素材未進一步說明其他相關費用或定價細節。

🔗 **來源**
- 標題：Claude Managed Agents for Amazon Bedrock is now available in public preview
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/claude-managed-agents-for-amazon-bedrock

#Anthropic #Claude #AIAgents #AmazonBedrock #AWS #AgentCore #MCP #CloudSecurity #AgentOrchestration #EnterpriseAI
