---
title: Enforce content safety with guardrails with Policy in Amazon Bedrock AgentCore
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/enforce-content-safety-with-guardrails-with-policy-in-amazon-bedrock-agentcore/
model: gpt-6.1-terra
generated_at: '2026-12-08T05:58:33.607490'
score: 85
---

📌 AgentCore 閘道加上內容安全防護

TL;DR：AWS 示範在 AgentCore Gateway 執行安全政策，不必修改 agent 程式碼。

🎣 Agent 的內容安全不只關乎模型：送進工具的請求、工具回傳的資料，也都可能需要檢查。AWS 的示範將這些檢查放在閘道邊界，讓政策引擎在 agent 程式碼之外做出允許或拒絕的決策。

🤔 **把內容安全納入授權決策**

Policy in Amazon Bedrock AgentCore 原本用來控制 AI agent 有權執行哪些動作。結合 Amazon Bedrock Guardrails 後，政策也能檢查動作的內容。

政策引擎會評估每次呼叫 AgentCore Gateway 目標時的輸入，並評估獲準動作的輸出。目標可以是工具、agent 或模型。偵測與阻擋發生在內容到達 agent 或下游系統之前，無須在 agent 程式碼中加入檢查邏輯。

🧩 **政策指定檢查欄位與防護規則**

請求進入閘道後，處理流程如下：

1. 政策引擎判定適用的 guardrails。
2. 引擎擷取政策指定的資料欄位，透過 Amazon Bedrock 執行評估。
3. 若評估結果超過設定門檻，政策會拒絕請求。工具呼叫結果也會經過相同流程檢查。

截至文章發布時，Policy 中的 guardrails 支援內容安全過濾、提示安全過濾，以及敏感資訊偵測。例如，政策可以根據內容過濾器的信心分數阻擋請求，也可以在輸出超過敏感資料門檻時抑制結果。

檢查欄位取決於目標宣告的結構描述（schema）。Model Context Protocol（MCP）工具目標具有工具結構描述；HTTP 目標則需要 OpenAPI 文件提供結構描述。範例中的 `agent/openapi.json` 宣告了 `prompt` 與 `result`，讓政策能解析 `context.input.prompt` 和 `context.output.result`。

🧩 **同一個範例涵蓋 HTTP agent 與 MCP 工具**

文章使用 AWS Cloud Development Kit（AWS CDK）部署一個堆疊，包含 agent runtime、閘道與兩個目標及其結構描述、政策引擎、七個政策，以及用來檢視決策的日誌傳送設定。

兩個目標分別是：

- 在 AgentCore runtime 上執行的 agent，以 HTTP 伺服器回傳固定回應。
- 由 AWS Lambda 函式支援的 MCP 工具。

這個示範不需要模型：其目的在於觀察政策如何檢查送往 agent 的請求，以及防止 MCP 工具輸出個人識別資訊。

💡 **執行案例時，不能只看 HTTP 狀態碼**

部署後，範例的 `run_scenarios.py` 會以一般語句和觸發語句測試三類防護。使用 `--agent`，可將案例送往 HTTP agent；使用 `--tool`，則送往 MCP 工具。讀者也可以測試自己的提示詞。

兩種目標的回應方式有差異：

- **輸出遭抑制**：HTTP 與 MCP 目標都回傳 HTTP 403，訊息本文為 `output blocked by policy`。
- **HTTP 目標的輸入遭拒**：回傳 HTTP 403，訊息本文為 `request denied`。
- **MCP 目標的輸入遭拒**：回傳 HTTP 200，但內容帶有 JSON-RPC 錯誤碼 `-32002` 與 `tool execution denied`。

因此，MCP 用戶端若只檢查 HTTP 狀態碼，可能將遭拒的工具呼叫誤判為成功。

⚠️ **日誌完整性與區域支援需要留意**

AgentCore Gateway 對 MCP 與 HTTP 目標的記錄方式不同。MCP 目標會記錄提示詞與決策；若發生拒絕或抑制，也會記錄執行動作的政策。HTTP 目標只記錄獲準的請求，不記錄請求本文，因此遭拒請求不會留下閘道紀錄。

範例中的 `scripts/inspect_logs.py` 會讀取閘道與 runtime 日誌，並以 `trace_id` 串接。文章也提醒，Policy 中的 guardrails 並非所有 AWS 區域都支援；測試結束後應移除堆疊，以停止產生費用。

🎯 **實作時先確認結構描述、回應與日誌**

若要套用這類閘道政策，工程師應先確認目標的結構描述是否暴露要檢查的欄位，並讓用戶端同時判讀 HTTP 狀態與 MCP 的 JSON-RPC 錯誤。排查政策決策時，也要考慮 HTTP 目標遭拒請求不會出現在閘道日誌中的限制。

🔗 **來源**
- 標題：Enforce content safety with guardrails with Policy in Amazon Bedrock AgentCore
- 作者／機構：Michael Butler
- 連結：https://aws.amazon.com/blogs/machine-learning/enforce-content-safety-with-guardrails-with-policy-in-amazon-bedrock-agentcore/

#AmazonBedrock #AgentCore #Guardrails #AIAgents #ContentSafety #Authorization #Gateway #MCP #PromptSecurity #AWSCDK
