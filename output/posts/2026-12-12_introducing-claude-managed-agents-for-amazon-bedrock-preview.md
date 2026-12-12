---
title: Introducing Claude Managed Agents for Amazon Bedrock (preview)
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/
model: gpt-6.1-terra
generated_at: '2026-12-12T08:56:58.219148'
score: 76
---

📌 AWS 託管 Claude Agent 迴圈

TL;DR：AWS 預覽版託管 Agent 迴圈，讓團隊專注任務與工具設計。

🎣 單次模型呼叫可以回答一則訊息，但要讓 Agent 完成一項任務，還得處理工具執行、對話狀態與進度回傳。原型能運作，不代表這些基礎設施在正式環境中容易維護。

AWS 推出 Claude Managed Agents for Amazon Bedrock 預覽版，將這一層交由 AWS 託管；團隊則決定 Agent 要做什麼、能使用哪些工具，以及如何判斷任務成果。

🤔 **Agent 不只呼叫模型，還得維持整個任務流程**

Agent 會分步完成任務，可能執行指令、讀取檔案或呼叫 API。由於模型在呼叫之間不保留記憶，每次呼叫都要帶上截至目前的對話，包括任務、工具請求與工具結果。

這個反覆呼叫模型與執行工具的循環稱為 Agent 迴圈（agent loop）。自行建置時，團隊需要撰寫模型呼叫程式碼、在安全環境中執行工具、保留步驟間的對話，並將進度串流回使用者。

🧩 **AWS 管理迴圈與狀態，工具在使用者控制的環境執行**

Anthropic 建置 Claude Managed Agents，並針對 Claude 調整；在 Amazon Bedrock 版本中，AWS 負責營運服務及處理資料。架構分成兩側：

- **AWS 託管服務**：執行 Agent 迴圈、呼叫 Claude，並保存工作階段（session）的對話狀態。
- **使用者端環境**：放置應用程式與工具執行器（tool runner），後者負責執行 Agent 的工具。

應用程式透過遵循 Claude API 的介面呼叫服務，並使用 AWS 憑證簽署請求，而不是使用 API 金鑰。服務也提供內建提示快取（prompt caching），執行期間可引導或中斷 Agent。

AWS 會保存工作階段歷史與記憶，直到使用者刪除；AWS Identity and Access Management（IAM）則決定誰能使用這些資源。

🧩 **工具執行器可託管，也可自行部署**

啟動工作階段時，可以選擇工具執行器的執行位置：

- **由服務管理**：工作階段收到第一則訊息後，服務使用該工作階段的角色，在使用者的 Amazon Bedrock AgentCore runtime 啟動新容器。每個工作階段都有自己的容器。
- **自行執行**：可在能執行容器映像檔或二進位檔的運算環境中部署，包括 Amazon EC2、Amazon ECS、Amazon EKS、AWS Lambda MicroVM 或筆記型電腦。應用程式先為工作階段要求啟用，並在送出第一則訊息前啟動一個工具執行器。

自行執行時，工具執行器會向外連線至服務，使用的 IAM 角色僅需 `bedrock:CreateAnthropicSessionConnection` 權限。若 Agent 需要特定機器或環境才有的檔案與工具，可考慮這個選項。

⚠️ **工具執行器不限制指令能做什麼**

兩種執行方式都有一個重要前提：每個指令都以工具執行器的使用者身分執行，而執行器本身不限制指令的行為。因此，應只提供任務需要的檔案、網路存取與憑證。

若使用 AgentCore runtime 容器，容器中的指令可以使用該 runtime 的 IAM 角色、網路與儲存空間，設定權限時也需要納入考量。

🧩 **工具、技能與跨工作階段記憶各自分工**

服務支援內建工具、自訂工具與 Model Context Protocol（MCP）工具。內建與 MCP 工具可設定存取控制：預設的 Auto 模式會由 Claude 模型在執行前檢查呼叫，也可選擇一律詢問、一律允許或一律拒絕。

MCP 工具透過使用者帳戶中的 Amazon Bedrock AgentCore Gateway 提供給 Agent。服務以 Agent 的角色簽署對 Gateway 的呼叫；Gateway 也能對收到的每次呼叫套用自己的政策。

其他可用能力包括：

- **技能（skills）**：以資料夾存放指令及選用的指令碼，讓 Agent 在需要時讀取特定任務的操作方式。技能可放在工具執行器中，或設定指定的 Amazon S3 資料夾。
- **多 Agent 協作**：協調 Agent 可呼叫最多 20 個 Agent；被呼叫的 Agent 不能再呼叫其他 Agent。它們在同一個工作階段及工具執行器中，各自依照自己的指示與工具工作。
- **跨工作階段記憶**：記憶儲存區以文字檔保存資訊。團隊需建立儲存區、將記憶工具加入 Agent，並把儲存區附加至工作階段；之後使用相同儲存區的工作階段即可讀取這些記憶。

🎯 **先用主控臺驗證流程，再縮小工具權限**

AWS 提供主控臺引導設定：配置 Agent → 配置工作階段 → 檢閱並建立。範例使用技術寫作 Agent 範本，啟動會執行兩個 shell 指令的工作階段，藉此觀察 Agent 迴圈。

對工程團隊而言，託管服務可減少自行維護迴圈與工作階段狀態的工作，但工具能接觸哪些資源仍是部署時需要決定的事。實作時可先釐清任務所需的工具、檔案、網路與憑證，再依執行位置配置權限。

🔗 **來源**
- 標題：Introducing Claude Managed Agents for Amazon Bedrock (preview)
- 作者／機構：Dani Mitchell／AWS
- 連結：https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/

#AI #AIAgents #Claude #AmazonBedrock #AWS #AgentLoop #AgentCore #MCP #IAM #AgentMemory
