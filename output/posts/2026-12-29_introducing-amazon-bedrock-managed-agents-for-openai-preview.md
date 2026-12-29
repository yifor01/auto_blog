---
title: Introducing Amazon Bedrock Managed Agents for OpenAI (preview)
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/
evidence_grade: B
insights:
  facts: 範例展示狀態與紀錄，未提供效能數據 AWS 文章指出，每個回合會留下持久化項目（items），包含工具結果；命令執行項目會記錄命令、結束代碼與輸出，並以
    `turn_id` 標示所屬回合。執行期間也可透過事件（events）即時觀察。 文章另描述一個使用 OpenAI Python SDK 的入門範例：在不使用執行環境的情況下，第二個回合回應
    `14`，用來展示工作階段在回合之間保留數值。這個範例測試的是工作階段狀態，不是工具執行。素材未提供效能、成本或可靠性數據。
  analysis: 先驗證工作階段，再決定是否加入運算環境 如果團隊想減少自行維護代理迴圈與工作階段儲存的工作，同時保留對工具執行環境的控制，BMA 值得評估。代價與責任並未全部消失：團隊仍需設定指令、工具、環境與權限。
    AWS 建議先從無執行環境的工作階段熟悉 API。範例執行前需設定工作階段角色的 `BMA_ROLE_ARN`，也可選擇設定 `AWS_REGION`。若改用
    AgentCore runtime 執行命令，runtime 必須包含 `codex exec-server`，工作階段角色也需要對該 runtime 的
    `bedrock-agentcore:InvokeAgentRuntime` 與 `bedrock-agentcore:StopRuntimeSession`
    權限。
  limitations: 示範可行流程，不等於已證明正式環境成效 目前素材展示的是預覽版功能與代表性範例，沒有提供與自行建置方案的量化比較，也不足以判斷實際任務中的成本、穩定性或效能。發票代理不能付款是該範例的設計限制，不應直接推論所有
    BMA 代理都有相同限制。
  validation: 建議用同一任務比較管理負擔與結果 評估時可先選一個需要後續追問的多步驟任務，以相同模型、指令、工具與輸入，比較既有自行建置流程和 BMA。建議觀察任務是否完成、後續回合能否使用先前脈絡，以及團隊需要維護哪些元件；若要評估成本或可靠性，仍需自行蒐集測試資料。
title_zh: AWS 託管 OpenAI 代理迴圈
tldr: BMA 託管代理迴圈與工作階段，讓團隊保留工具執行環境的控制權。
evidence:
- claim: AWS 以發票檢查示範有狀態的代理：供應商對 400 支螢幕支架開立 18,400 美元發票，但採購單為每支 40 美元、總計 16,000 美元。代理比對發票、採購單與交付資訊後，標記
    2,400 美元的差額，並呼叫 `hold_payment` 暫緩付款。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-29T01:12:42.734145'
score: 88
---

📌 AWS 託管 OpenAI 代理迴圈

TL;DR：BMA 託管代理迴圈與工作階段，讓團隊保留工具執行環境的控制權。

🎣 **代理不只需要模型，還需要一套持續運作的機制**

模型回答問題，但代理（agent）要完成多步驟任務，還得反覆呼叫工具、讀取結果並決定下一步。這通常意味著團隊不只要寫提示詞，還要維護迴圈、工作階段儲存與執行環境。

AWS 推出的 Amazon Bedrock Managed Agents for OpenAI（BMA，目前為預覽版），試圖把其中的代理迴圈與工作階段管理交給 Amazon Bedrock。

🧩 **託管 Codex harness，工具仍在使用者控制的環境執行**

BMA 在 Amazon Bedrock 上執行 OpenAI 的 Codex harness，也就是模型周圍負責推進任務的軟體。使用者選擇模型、提供指令與工具；BMA 則負責執行代理迴圈、呼叫模型並儲存對話。

與自行建置相比，差異在責任分工。自行建置時，團隊需要撰寫並託管迴圈、儲存工作階段、處理持續增長的上下文，並串接驗證與稽核等機制。BMA 將迴圈與工作階段儲存交由 AWS 管理；使用者仍需決定代理的指令、工具、環境與限制。

其基本流程是：

1. 應用程式傳送訊息，啟動一個回合（turn）。
2. BMA 讓模型決定下一步；需要時呼叫工具或在指定環境執行命令。
3. 代理讀取結果並反覆推進任務，最後回傳回應。
4. 工作階段（session）保留對話，供後續回合延續。

推論與工作階段狀態留在 Amazon Bedrock，工具則在使用者控制的運算環境中執行。現有身分與權限也會套用。

🧩 **執行環境可選，遠端 MCP 工具可獨立使用**

使用者可在工作階段的 `environment` 設定中選擇不使用執行環境、使用自行託管環境，或使用 Amazon Bedrock AgentCore；三者使用相同的工作階段 API。

需要執行命令或使用本機工具時，環境中的 `codex exec-server` 會透過對外連線接上 BMA，不需要開放對內連接埠。本機 Model Context Protocol（MCP）伺服器可透過標準輸入／輸出（STDIO）運作，並以 `allowed_tools` 指定可公開的工具。

另一種方式是透過 Amazon Bedrock AgentCore gateway 呼叫遠端 MCP 工具，這種方式不一定需要執行環境。至於放在 `environment.capability_directories` 指定路徑下的 skills，則需要執行環境。

🧩 **每張發票一個工作階段，保留後續追蹤脈絡**

AWS 以發票檢查示範有狀態的代理：供應商對 400 支螢幕支架開立 18,400 美元發票，但採購單為每支 40 美元、總計 16,000 美元。代理比對發票、採購單與交付資訊後，標記 2,400 美元的差額，並呼叫 `hold_payment` 暫緩付款。

這個範例中的代理不能付款；是否付款由人員審查決定。供應商之後修正發票時，團隊可在同一工作階段要求代理再次檢查，而不必開始全新的對話。

工作階段可在數小時或數天後繼續，也可由多個用戶端共同使用；新工作階段則不會繼承其他工作階段的上下文。**工作階段與工作區檔案各有獨立生命週期**。

📊 **範例展示狀態與紀錄，未提供效能數據**

AWS 文章指出，每個回合會留下持久化項目（items），包含工具結果；命令執行項目會記錄命令、結束代碼與輸出，並以 `turn_id` 標示所屬回合。執行期間也可透過事件（events）即時觀察。

文章另描述一個使用 OpenAI Python SDK 的入門範例：在不使用執行環境的情況下，第二個回合回應 `14`，用來展示工作階段在回合之間保留數值。**這個範例測試的是工作階段狀態，不是工具執行**。素材未提供效能、成本或可靠性數據。

💡 **先驗證工作階段，再決定是否加入運算環境**

如果團隊想減少自行維護代理迴圈與工作階段儲存的工作，同時保留對工具執行環境的控制，BMA 值得評估。代價與責任並未全部消失：團隊仍需設定指令、工具、環境與權限。

AWS 建議先從無執行環境的工作階段熟悉 API。範例執行前需設定工作階段角色的 `BMA_ROLE_ARN`，也可選擇設定 `AWS_REGION`。若改用 AgentCore runtime 執行命令，runtime 必須包含 `codex exec-server`，工作階段角色也需要對該 runtime 的 `bedrock-agentcore:InvokeAgentRuntime` 與 `bedrock-agentcore:StopRuntimeSession` 權限。

⚠️ **示範可行流程，不等於已證明正式環境成效**

目前素材展示的是預覽版功能與代表性範例，沒有提供與自行建置方案的量化比較，也不足以判斷實際任務中的成本、穩定性或效能。發票代理不能付款是該範例的設計限制，不應直接推論所有 BMA 代理都有相同限制。

🎯 **建議用同一任務比較管理負擔與結果**

評估時可先選一個需要後續追問的多步驟任務，以相同模型、指令、工具與輸入，比較既有自行建置流程和 BMA。建議觀察任務是否完成、後續回合能否使用先前脈絡，以及團隊需要維護哪些元件；若要評估成本或可靠性，仍需自行蒐集測試資料。

🔗 **來源**
- 標題：Introducing Amazon Bedrock Managed Agents for OpenAI (preview)
- 作者／機構：Fahad Ahmed
- 連結：https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/

#AmazonBedrock #OpenAI #AIAgents #Codex #AgentOrchestration #SessionManagement #MCP #AgentCore #ToolUse #AWS
