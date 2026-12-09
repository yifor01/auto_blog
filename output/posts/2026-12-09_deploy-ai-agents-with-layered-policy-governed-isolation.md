---
title: Deploy AI agents with layered, policy-governed isolation using Strands Box
  on Amazon Bedrock AgentCore runtime
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/deploy-ai-agents-with-layered-policy-governed-isolation-using-strands-box-on-amazon-bedrock-agentcore-runtime/
model: gpt-6.1-terra
generated_at: '2026-12-09T02:50:30.891104'
score: 87
---

📌 AWS 以分層隔離部署 AI 代理

TL;DR：Strands Box 結合 AgentCore，讓工程師以策略、網路與憑證隔離部署代理。

🎣 **代理需要行動能力，也需要可信的邊界**

能執行指令、呼叫 API 的 AI 代理才有實用價值；但這些能力也可能被用來讀取不該看的檔案、外傳資料或取得憑證。

AWS 在 re:Invent 2026 宣布，AgentCore CLI 新增部署 Strands Box 至 Amazon Bedrock AgentCore runtime 的能力，把沙箱策略、執行環境與憑證管理組合成多層防護。

🧩 **每一層隔離都控制不同的風險**

Strands Box 是開源沙箱，結合作業系統層級的限制與細緻策略。策略以開源治理語言 Dogwood 編寫，可控制代理的檔案路徑、指令、HTTP 請求，以及 Model Context Protocol（MCP）工具呼叫。

部署至 AgentCore runtime 後，防護由多層構成：

- **Strands Box**：透過核心限制代理，並由 Dogwood 判斷各項操作。策略也能考慮代理先前的行為，例如讀取客戶資料後禁止寄送對外郵件。
- **Firecracker microVM**：AgentCore runtime 為每個工作階段提供獨立的 microVM，形成硬體隔離邊界。
- **AgentCore gateway**：閘道位於 microVM 外，負責注入工具憑證，代理不必持有呼叫工具所需的秘密。
- **選用的私有 VPC**：網路沒有通往網際網路的路由，進一步限制代理的對外連線。

這些層次不能互相取代。例如，離開 microVM 的流量是加密的，網路控制本身無法分辨一個 API 呼叫是允許的操作，還是資料外傳；Box 則能在較高層級檢查 HTTP 的主機、方法與路徑。

💡 **本機與正式環境共用策略，但網路路徑不同**

開發者維護 `.box/agent/local/profile.toml`，透過 `agentcore dev` 在本機容器中的 Box 執行代理。部署時，AgentCore CLI 會從這份設定產生 runtime profile，保留相同的代理、策略與工具授權，並調整路徑及對外連線路由。

不過，本機測試沒有私有 VPC：允許的請求會直接前往目的地；正式環境中，代理的模型與工具呼叫則經由 AgentCore gateway。

範例使用 GitHub 工具展示憑證處理方式：代理看到的是 `GITHUB_TOKEN` 佔位值。本機執行時，Box 在請求離開時附上真實 token；部署後，token 儲存在 AgentCore identity，由 gateway 附加至請求，代理本身不持有該憑證。

📊 **允許與拒絕決策可在 CloudWatch Logs 查閱**

Box 預設會把每次允許或拒絕的決策送到 runtime 的 Amazon CloudWatch Logs 記錄群組。每筆記錄包含操作、資源、判定結果與適用規則；AgentCore gateway 也會記錄它轉送的呼叫。

代理自身的日誌可能寫入同一個記錄群組，但 Box 的決策記錄由代理無法觸及的位置寫入，方便工程師區分代理輸出與隔離層的判定。

⚠️ **隔離有成本，也需要權衡可用性**

邊界設得太嚴，代理可能無法完成工作；設得太寬，又可能允許非預期操作。素材也指出，不同隔離技術各自只能觀察部分行為，因此不能只依賴單一層。

範例部署的資源會產生費用。文中指出，私有 VPC 使用該容器範本約每月 88 美元；若使用程式碼 zip 代理則約每月 58 美元。測試結束後應清理部署資源。

🎯 **從本機策略測試開始，再檢查雲端邊界**

工程師可先在本機 Box 中驗證 Dogwood 策略與工具授權，再部署至 AgentCore runtime，並透過 CloudWatch Logs 檢查哪些操作被允許或拒絕。由於本機沒有範例中的私有 VPC，部署後仍應確認網路路徑與 gateway 行為符合預期。

🔗 **來源**
- 標題：Deploy AI agents with layered, policy-governed isolation using Strands Box on Amazon Bedrock AgentCore runtime
- 作者／機構：Brent Rabowsky／AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/deploy-ai-agents-with-layered-policy-governed-isolation-using-strands-box-on-amazon-bedrock-agentcore-runtime/

#AIAgents #StrandsBox #AmazonBedrock #AgentCore #Sandboxing #Dogwood #CloudSecurity #MicroVM #PolicyEnforcement #CredentialManagement
