---
title: 'Workload Authorization Grant: an open standard for secure agent access'
source: Claude Blog
url: https://claude.com/resources/articles/workload-authorization-grant
model: gpt-6.1-terra
generated_at: '2026-12-09T02:46:46.471742'
pinned: true
---

📌 Anthropic 推 WAG，讓 AI Agent 存取可追蹤

TL;DR：WAG 基於 OAuth，讓 Agent 使用獨立憑證與限定權限存取系統。

🎣 當多個 Agent 共用一把 API key，系統很難知道究竟是哪個 Agent 發出的請求；想停用其中一個，也可能得替所有 Agent 更換金鑰。

Anthropic 共同撰寫的 Workload Authorization Grant（WAG），試圖讓 Agent 擁有可追蹤的身分，並只取得所需權限。

🤔 **共用憑證讓身分追蹤與權限撤銷變得困難**

現有授權流程往往假設請求背後是人。當 Agent 代表單一使用者工作時，可以使用該使用者的登入身分；但代表團隊或組織運作時，Agent 可能改用共用 API key 或服務帳號。

問題是，當憑證沒有綁定個別 Agent，系統就無法區分呼叫來源，Agent 也可能取得超出需求的權限。若要切斷其中一個 Agent 的存取，其他共用同一把金鑰的部署也會受到影響。

🧩 **短效憑證讓每個 Agent 取得限定範圍的存取權**

WAG 建立在 OAuth 之上，其授權流程可概括為：

1. Agent 平臺為每個 Agent 發放獨立的短效憑證。
2. Agent 向目標系統的授權伺服器出示憑證。
3. 授權伺服器確認憑證來自受信任的平臺，並回傳存取權杖。
4. Agent 使用權杖存取系統，權限範圍受限於該 Agent 獲準的權限。

Anthropic 表示，這種做法不需要共用金鑰，因此企業可以跨系統追蹤個別 Agent，並在不影響其他部署的情況下撤銷存取權。

🧩 **平臺、MCP 伺服器與身分供應商各有分工**

WAG 是開放標準，Agent 平臺、Model Context Protocol（MCP）伺服器及身分供應商都可以採用：

- **Agent 平臺發放 WAG**：Claude Managed Agents 從憑證保管庫發放 WAG，讓長時間運行的 Agent 不必儲存 API key，就能連線 MCP 伺服器。Claude Tag 則讓管理員透過聯合式 Agent 存取，選擇哪些 Slack 頻道可以連接系統。
- **MCP 伺服器接受 WAG**：請求可綁定到特定 Agent。Datadog 與 PostHog 已在自家 MCP 伺服器支援 WAG。
- **身分供應商居中處理信任**：伺服器只需信任企業的身分供應商，不必分別信任每個 Agent 平臺。Defakto 已支援 WAG，Okta 正在建置支援。

Anthropic 也指出，CVS Health 使用 WAG 將 Claude Managed Agents 上建置的 Agent 連接到內部 MCP 伺服器，並將這套做法納入支援的參考架構，讓團隊不必由管理員逐一手動設定每個 Agent。

⚠️ **目前仍處於草案與 Beta 階段**

WAG 已作為 IETF 草案提出，由 Anthropic、Defakto、Okta、OpenAI 與 Ping Identity 的工程師共同撰寫。

產品支援方面，WAG 目前在 Claude Tag 提供公開 Beta；Claude Managed Agents 的代管與自行部署環境則提供私人 Beta。

🎯 **先盤點共用憑證，再評估平臺支援**

對正在部署多個 Agent 的工程團隊，WAG 值得關注的重點是：能否把存取權限和個別 Agent 綁定，而不是讓多個部署共用憑證。

若正在建置 MCP 伺服器，可評估加入 WAG 支援；若使用 Claude Tag 或 Claude Managed Agents，則可依各自的 Beta 開放方式查看文件或申請存取。

🔗 **來源**
- 標題：Workload Authorization Grant: an open standard for secure agent access
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/workload-authorization-grant

#Anthropic #WAG #OAuth #AIAgents #Authorization #IdentityManagement #MCP #AccessControl #AgentSecurity #OpenStandards
