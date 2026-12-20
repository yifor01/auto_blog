---
title: 'Best AI Agent Frameworks in 2026: LangGraph, OpenAI Agents SDK, Pydantic AI,
  Mastra'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/20/best-ai-agent-frameworks/
evidence_grade: B
insights:
  facts: 現有數據不足以排名框架 原文沒有執行框架間的直接比較測試，也指出 GitHub stars 只能視為關注度或採用訊號之一，不能代表品質。 文章另引用
    Google 的示意測試：每次執行的 token 數從 5,152 降至 2,265，約減少 56%（換算：(5,152 − 2,265) / 5,152）。但
    Google 將其標為使用模擬 API 回應的示意數字；素材未交代完整比較基準，不能據此推論 ADK 在真實工作負載下的節省幅度。
  analysis: 先確認控制需求，再看團隊技術棧 如果流程需要明確的人工核准與中斷後恢復，團隊可優先檢查 LangGraph 的狀態與檢查點設計，或確認其他框架的外部持久化整合是否符合需求。
    如果團隊更重視現有語言與開發習慣，Pydantic AI 的 Python 型別設計、Mastra 的 TypeScript 全端定位，以及 MAF 的 .NET
    和 Python SDK，都是可進一步評估的方向。額外整合、授權確認與升級相容性則應納入選型成本。
  limitations: 功能清單不能證明實際可靠性或效率 素材沒有提供各框架在相同條件下的可靠性、開發速度或成本比較，也無法判定哪個框架產生的 Agent 品質最佳。不同框架的持久化、人工核准與部署能力涉及不同組件，不能只憑名稱視為等價。
  validation: 建議用同一個任務驗證執行與恢復流程 建議選一個代表性任務，固定模型、工具與提示詞，再比較候選框架的： - 工具呼叫與流程控制是否符合需求。
    - 暫停、人工核准及中斷後恢復是否能完成預期流程。 - 完成實作與整合所需的開發時間，以及相關執行成本。 這是建議的最小比較方式，並非原文已完成的測試。
title_zh: Agent 框架選型：控制與取捨
tldr: 七款 Agent 框架各有側重，選型應比較控制、可靠性與開發效率。
evidence:
- claim: 文章另引用 Google 的示意測試：每次執行的 token 數從 5,152 降至 2,265，約減少 56%（換算：(5,152 − 2,265)
    / 5,152）。但 Google 將其標為使用模擬 API 回應的示意數字；素材未交代完整比較基準，不能據此推論 ADK 在真實工作負載下的節省幅度。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-20T20:41:48.061431'
score: 80
---

📌 Agent 框架選型：控制與取捨

TL;DR：七款 Agent 框架各有側重，選型應比較控制、可靠性與開發效率。

🎣 同樣的模型、工具與提示詞，換一套 Agent 框架，不代表 Agent 就會更聰明。

MarkTechPost 的整理指出，框架主要改變的是執行可靠性、控制能力與開發速度；Agent 的品質則主要取決於模型、工具和提示詞。這份整理沒有進行框架間的直接效能測試。

🤔 **框架負責執行模型與工具之間的迴圈**

AI Agent 框架位於模型 API 與託管執行環境之間。開發者撰寫指令和工具，框架則處理模型與工具之間的執行迴圈，包括工具呼叫、狀態、記憶、重試、串流及多 Agent 移交。

選型時，要先分清楚：**框架本身提供什麼，以及哪些能力需要額外的執行引擎或託管服務**。

🧩 **LangGraph 與 OpenAI Agents SDK：明確流程控制或精簡元件**

- **LangGraph** 用節點與邊組成圖，並在共用狀態上執行。Checkpointer 可在每個步驟儲存狀態；`interrupt()` 暫停後，可從儲存的檢查點繼續。它適合需要明確控制流程、檢查點與人工核准步驟的團隊。文件建議正式環境使用 PostgresSaver；LangGraph 本身不要求使用 LangChain。
- **OpenAI Agents SDK** 提供 Agent、工具、移交、護欄、工作階段與追蹤等元件，適合偏好較少基本元件的團隊。README 表示它不限於 OpenAI 模型。核心 SDK 有工作階段，但不是持久化工作流程引擎；需要故障後繼續執行時，文章列出 Temporal 整合作為選項。

兩者的差異不只是 API 風格：若持久化與人工介入是必要條件，應確認這些能力由框架核心提供，還是依賴額外整合。

🧩 **Pydantic AI 重視型別，Mastra 對準 TypeScript 團隊**

- **Pydantic AI** 強調端到端型別：輸出、相依項目與工具都使用經驗證的 Python 型別。v2 的 capability 可將指令、工具、hooks 與模型設定打包；持久化執行則透過外部引擎整合。人工核准流程可暫停並透過 token 恢復，但框架只檢查載荷，不驗證核准者身分，授權必須由使用者自行實作。
- **Mastra** 是開源 TypeScript 框架，可在 React、Next.js 或 Node 中執行，也可作為獨立伺服器，適合希望在同一套程式碼中處理 Agent、工作流程與 API 路由的全端團隊。其核心採 Apache 2.0，但 `ee/` 目錄中的程式碼使用另一套授權：開發免費，正式環境需要付費授權。上線前應確認匯入的套件。

🧩 **角色、圖形工作流程與既有遷移路徑也是選型依據**

- **CrewAI** 用 Crews 表示具有角色、目標與任務的 Agent 團隊；Flows 則以事件驅動方式管理狀態與執行。若需要嚴格且可稽核的步驟，文章建議將 Crews 放入 Flow，避免角色抽象掩蓋控制流程。
- **Google Agent Development Kit（ADK）** 是以程式碼為核心的框架，用於建置、評估與部署 Agent。2.0 加入圖形化工作流程執行環境，支援路由、分支展開、迴圈、重試與人工介入。它可搭配其他模型，但文章指出其最佳支援路徑偏向 Gemini 與 Google Cloud；從 1.x 升級也需留意事件模型與工作階段結構變更。
- **Microsoft Agent Framework（MAF）** 整合 Semantic Kernel 的企業基礎與 AutoGen 的多 Agent 協作能力，主要 SDK 為 .NET 與 Python。文章指出，Semantic Kernel 和 AutoGen 已進入維護模式，既有使用者可參考 Microsoft 提供的遷移指南。

📊 **現有數據不足以排名框架**

原文沒有執行框架間的直接比較測試，也指出 GitHub stars 只能視為關注度或採用訊號之一，不能代表品質。

文章另引用 Google 的示意測試：每次執行的 token 數從 5,152 降至 2,265，約減少 56%（換算：(5,152 − 2,265) / 5,152）。但 Google 將其標為使用模擬 API 回應的示意數字；素材未交代完整比較基準，不能據此推論 ADK 在真實工作負載下的節省幅度。

💡 **先確認控制需求，再看團隊技術棧**

如果流程需要明確的人工核准與中斷後恢復，團隊可優先檢查 LangGraph 的狀態與檢查點設計，或確認其他框架的外部持久化整合是否符合需求。

如果團隊更重視現有語言與開發習慣，Pydantic AI 的 Python 型別設計、Mastra 的 TypeScript 全端定位，以及 MAF 的 .NET 和 Python SDK，都是可進一步評估的方向。額外整合、授權確認與升級相容性則應納入選型成本。

⚠️ **功能清單不能證明實際可靠性或效率**

素材沒有提供各框架在相同條件下的可靠性、開發速度或成本比較，也無法判定哪個框架產生的 Agent 品質最佳。不同框架的持久化、人工核准與部署能力涉及不同組件，不能只憑名稱視為等價。

🎯 **建議用同一個任務驗證執行與恢復流程**

建議選一個代表性任務，固定模型、工具與提示詞，再比較候選框架的：

- 工具呼叫與流程控制是否符合需求。
- 暫停、人工核准及中斷後恢復是否能完成預期流程。
- 完成實作與整合所需的開發時間，以及相關執行成本。

這是建議的最小比較方式，並非原文已完成的測試。

🔗 **來源**
- 標題：Best AI Agent Frameworks in 2026: LangGraph, OpenAI Agents SDK, Pydantic AI, Mastra
- 作者／機構：Michal Sutter／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/20/best-ai-agent-frameworks/

#AIAgents #AgentFrameworks #LangGraph #OpenAIAgentsSDK #PydanticAI #Mastra #CrewAI #AgentDevelopmentKit #MicrosoftAgentFramework #AgentWorkflows
