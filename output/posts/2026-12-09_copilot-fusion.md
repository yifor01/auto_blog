---
title: Copilot Fusion
source: Hacker News
url: https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/
model: gpt-6.1-terra
generated_at: '2026-12-09T02:48:36.747138'
score: 98
---

📌 GitHub 逐輪調度模型降低程式代理成本

TL;DR：Copilot Fusion 逐輪選擇模型與工作流程，兼顧編程任務品質與成本。

🎣 一小時的編程任務可能呼叫模型數百次，但不是每次都需要最強模型。讀取檔案、執行測試與修正 import，所需的推理能力可能不同。

GitHub 的 Copilot Fusion 嘗試逐回合決定如何分配模型。根據文章，Fusion Max 在獨立的 Artificial Analysis Coding Agent Index 排名第一，每項任務成本約為指定 Claude Code 組合的三分之一。

🧩 **每回合選的不只是模型，還有協作方式**

使用者先選擇 Standard、High 或 Max 等級；Fusion 再根據當前回合需求，從該等級允許的方案中，透過決策表選擇工作流程、模型與各角色的推理強度。

文章描述三種工作流程：

- **Single**：由一個模型處理回合，多數回合採用此方式。
- **Cascade**：先由較有效率的模型處理，再由唯讀評審以 1 到 5 分評分。3 分以上接受結果，低於 3 分則交給更強的模型修正。
- **Critique**：一個模型產生草稿，最多由三個來自不同模型家族的評審檢視，再由原模型修改。

Fusion Max 開放超過 150 種方案，包括最強模型搭配最高推理強度；Standard 則限制在少數較有效率的方案。

💡 **多模型切換要算進快取成本**

多模型協作不只要考慮模型呼叫價格。文章指出，供應商通常以約新處理價格十分之一的費用計收快取讀取；若長對話切換至另一模型，整段歷史可能需要重新計費。

Fusion 因此讓一個根模型（root model）持有主要對話脈絡，評審只讀取工作內容並回傳意見，不接管主要脈絡。後續回合預設優先維持現有根模型與工作流程，只有任務確實改變時才重新路由。

線上實驗中，預設維持根模型讓根模型變更的回合比例從 52% 降至 37%。文章另指出，Fusion Max 在 Artificial Analysis 指標上的快取命中率為 95%。

📊 **品質與成本必須一起看**

依據文章轉述的 Artificial Analysis 評測，Coding Agent Index 對三項測試等權重計分，並同時報告成本、token 數與時間。Fusion Max 在 17 個代理中排名第一：

| 指標 | Fusion Max |
|---|---:|
| Coding Agent Index 分數 | 60 |
| 每項任務成本 | 4.13 美元 |
| 每項任務 token 數 | 770 萬 |
| 每項任務時間 | 30 分鐘 |

文章也指出，Fusion Max 在 Terminal-Bench 4.1 的任務解決率為 71.2%，比 Opus 5.5 與 Fable 5.2 高出 5.4 個百分點；成本分別比兩者低 57% 與 88%。這些比較是文章提供的評測結果，適用於所述的測試與計價方式。

💡 **多模型流程並非每種任務都佔優**

團隊依據數萬次不同方案的編程代理執行結果，衡量任務是否解決及其成本。文章指出，在長時間、多步驟的終端機任務中，測得的成本與品質最佳配置都是多模型流程；但在多回合對話任務中，沒有任何工作流程勝過最佳單一模型。

此外，在 Copilot CLI 的線上路由實驗中，依使用者近期訊息於工作階段內重新檢查任務，相比每個工作階段只路由一次，使用者流失率降低 10.5%，成本則增加 7%。

🧩 **正式環境以健康檢查與備援處理模型異常**

Fusion 的決策表以版本化檔案管理，啟動時會驗證；每次路由也會標記觸發的規則。發出方案前，系統會檢查模型存取權、端點可用性與即時健康狀態。

若 Cascade 或 Critique 中的模型不健康，系統會退回使用一個健康模型，並記錄被跳過的模型與備援事件。管理員也能控制 Fusion 可使用的模型清單。

🎯 **依任務複雜度選擇推理等級**

Copilot Fusion 已在所有 Copilot 方案正式提供。文章建議：

- **Standard**：日常修改、提問與快速修正。
- **High**：多數功能開發與除錯工作。
- **Max**：大型重構、遷移或困難的終端機任務等長時間、多步驟工作。

對建置代理系統的工程師而言，值得參考的不只是模型路由：工作流程是否能驗證結果、切換是否破壞快取，以及備援是否可觀測，都會影響實際成本與使用體驗。

🔗 **來源**
- 標題：Copilot Fusion
- 作者／機構：gmays
- 連結：https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/

#CopilotFusion #CodingAgents #ModelRouting #MultiModel #AgenticCoding #PromptCaching #Reasoning #LLM #SoftwareEngineering #AIEvaluation
