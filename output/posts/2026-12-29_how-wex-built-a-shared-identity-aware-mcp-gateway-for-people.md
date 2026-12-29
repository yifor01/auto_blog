---
title: How WEX built a shared, identity-aware MCP Gateway for people and agents with
  Amazon Bedrock AgentCore
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/how-wex-built-a-shared-identity-aware-mcp-gateway-for-people-and-agents-with-amazon-bedrock-agentcore/
evidence_grade: B
insights:
  facts: 來源描述兩種代理流程，但未提供效能數據 AWS 部落格指出，WEX 在建立共享服務前，驗證了兩種模式：一種是依預定任務圖執行維護工作的確定性流程；另一種是多代理協作、跨系統傳遞使用者身分的非確定性流程。
    文章也指出，近 6,500 名團隊成員與日益增加的 AI 代理透過共享 MCP 服務存取企業系統。素材未提供 Gateway 的延遲、吞吐量、成本或與其他方案的比較數據。
  analysis: 共同治理適合多團隊，但接入仍需要協調 如果多個團隊需要讓代理存取不同企業系統，共享身分驗證、路由與可觀測性，可能減少各團隊重複建立這些機制的工作。不過，依領域拆分
    Gateway 也意味著要管理更多 Gateway；WEX 的做法是用共用模組與一致的設定模式降低接入負擔。
  limitations: 個人權限歸屬不等於所有服務都使用個人憑證 WEX 針對需要個人歸屬的操作使用個人權限，部分唯讀服務仍使用方案管理憑證。素材也未提供足以判斷此架構在其他企業環境中之效能、成本或安全效果的比較證據。
  validation: 導入前先比較身分追蹤與政策影響 建議選一個需要個人權限的服務，以及一個適合受限唯讀憑證的服務進行小規模驗證。在相同操作與權限需求下，比較呼叫者是否可追蹤、下游操作是否正確歸屬，以及接入所需時間。
    政策可先以僅記錄、不強制執行的模式觀察可能被阻擋的請求，再依服務領域啟用強制執行；這也是 WEX 分享的做法。
title_zh: WEX 如何治理代理身分與權限
tldr: WEX 用共享 MCP Gateway 區分呼叫者身分與下游憑證，治理代理的系統存取。
model: gpt-6.1-terra
generated_at: '2026-12-29T01:12:13.181836'
score: 89
---

📌 WEX 如何治理代理身分與權限

TL;DR：WEX 用共享 MCP Gateway 區分呼叫者身分與下游憑證，治理代理的系統存取。

當 AI 代理不只回答問題，還要建立工單或查詢企業系統時，安全團隊需要知道：**這個動作是誰發起的，又使用了誰的權限？**

WEX 與 AWS Professional Services 以 Amazon Bedrock AgentCore 建立共享 Gateway，讓人員與代理透過受治理的入口存取企業服務。

🤔 **共享入口要處理的不只是連線**

WEX 的內部助理從回答問題逐漸走向操作企業系統，團隊因此需要一個集中控制點，驗證呼叫者、判斷可執行的操作、取得下游憑證並記錄結果。

相較於一律使用共享服務帳號，WEX 的設計是：需要歸屬到個人的操作，以該使用者的權限執行；部分唯讀服務則使用受限的方案管理憑證，同時仍驗證並記錄呼叫者身分。

🧩 **入口身分與下游憑證分開管理**

WEX MCP Gateway 建置於 AgentCore gateway 與 AgentCore identity。其設計重點是區分兩件事：

- **入口驗證**：Okta 證明呼叫者身分。Gateway 接受的權杖，不代表下游系統也接受。
- **下游存取**：AgentCore identity 提供適合目標系統的憑證。需要個人歸屬的操作採用使用者自己的權限；唯讀的可觀測性與目錄查詢等服務，則可使用存放於 AWS Secrets Manager 的受限憑證。

在 Jira 或 GitHub 執行的操作，會顯示為觸發該操作的人員。使用者可預先完成一次同意授權，避免在聊天介面或 IDE 首次執行時漏看授權提示。

🧩 **依服務領域拆分 Gateway，讓政策與工具清單各自管理**

WEX 為 Atlassian、GitHub、Google Workspace、Splunk 等服務領域配置獨立 Gateway，用來隔離故障與政策變更，並讓各領域獨立部署。每個環境則共用一個 CloudFront distribution 與一個 Okta audience。

Gateway、憑證提供者、目標、interceptor 與 Cedar 政策都以同一個儲存庫中的 Terraform 模組管理。政策與其管轄的目標放在一起，讓新工具與政策能透過同一個 pull request 交付。

新系統的接入主要包括建立憑證提供者、部署 Gateway、註冊目標、加入主機名稱路由與冒煙測試（smoke test）。不過，選擇存取路徑、權限範圍、工具與維護責任，仍需和系統負責人討論。

📊 **來源描述兩種代理流程，但未提供效能數據**

AWS 部落格指出，WEX 在建立共享服務前，驗證了兩種模式：一種是依預定任務圖執行維護工作的確定性流程；另一種是多代理協作、跨系統傳遞使用者身分的非確定性流程。

文章也指出，近 6,500 名團隊成員與日益增加的 AI 代理透過共享 MCP 服務存取企業系統。素材未提供 Gateway 的延遲、吞吐量、成本或與其他方案的比較數據。

💡 **共同治理適合多團隊，但接入仍需要協調**

如果多個團隊需要讓代理存取不同企業系統，共享身分驗證、路由與可觀測性，可能減少各團隊重複建立這些機制的工作。不過，依領域拆分 Gateway 也意味著要管理更多 Gateway；WEX 的做法是用共用模組與一致的設定模式降低接入負擔。

⚠️ **個人權限歸屬不等於所有服務都使用個人憑證**

WEX 針對需要個人歸屬的操作使用個人權限，部分唯讀服務仍使用方案管理憑證。素材也未提供足以判斷此架構在其他企業環境中之效能、成本或安全效果的比較證據。

🎯 **導入前先比較身分追蹤與政策影響**

建議選一個需要個人權限的服務，以及一個適合受限唯讀憑證的服務進行小規模驗證。在相同操作與權限需求下，比較呼叫者是否可追蹤、下游操作是否正確歸屬，以及接入所需時間。

政策可先以僅記錄、不強制執行的模式觀察可能被阻擋的請求，再依服務領域啟用強制執行；這也是 WEX 分享的做法。

🔗 **來源**
- 標題：How WEX built a shared, identity-aware MCP Gateway for people and agents with Amazon Bedrock AgentCore
- 作者／機構：Dan DeLauro／WEX
- 連結：https://aws.amazon.com/blogs/machine-learning/how-wex-built-a-shared-identity-aware-mcp-gateway-for-people-and-agents-with-amazon-bedrock-agentcore/

#MCP #AIAgents #IdentityManagement #Authorization #AmazonBedrock #AgentCore #OAuth #Terraform #CedarPolicy #EnterpriseAI
