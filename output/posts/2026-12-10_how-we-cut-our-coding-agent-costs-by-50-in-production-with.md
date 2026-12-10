---
title: How we cut our coding agent costs by 50% in production with Unity Gateway Smart
  Router
source: Databricks
url: https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router
model: gpt-6.1-terra
generated_at: '2026-12-10T07:07:50.105551'
score: 83
---

📌 Databricks 用模型路由降低程式代理成本

TL;DR：Smart Router 動態分配模型，Databricks 宣稱實際代理成本最多降低 50%。

🎣 **最強模型不必處理每一項工作**

程式代理的任務難度並不相同，但 Databricks 檢視內部使用情況時發現，82% 的工作階段使用了前沿模型，只有 12% 的工作階段需要能力最強的模型。

Unity Gateway Smart Router 的做法，是讓不同能力與成本的模型在同一個程式代理工作階段協作，把高成本模型留給更需要判斷力的工作。

🧩 **在同一個工作階段分配不同模型**

Smart Router 是 AI 模型路由器（model router），可將工作動態分配給團隊核准的模型，包括前沿模型、開放權重模型（open-weight models）與團隊自己的模型。

Databricks 提供的一個實際案例，是工程師調查正式環境問題：

1. 由能力較強的模型主導工作階段。
2. 其他模型平行檢查指標、儀表板與日誌。
3. 主導模型綜合結果，決定下一步調查方向。
4. 發現第二個問題後，再由成本較低的模型進行下一輪探索。

這種分工讓工程師在關鍵判斷上使用高能力模型，同時把部分探索工作交給較便宜的模型。

💡 **用研究代理持續更新路由策略**

模型能力與價格持續變動，固定的路由策略可能很快過時。Databricks 因此建立自我改進的研究代理迴圈：評估最新模型、提出並篩選路由方案，再由團隊審查較佳方案，產生下一版路由「配方」（recipe）並部署至正式環境。

Databricks 表示，其中一次迴圈執行了 40 小時，代理團隊提出並篩選約 130 萬個構想；最終有 10 個候選方案通過所有資格關卡，且表現優於當時的正式環境路由器。

在另一項離線測試中，跨 17 個最新模型進行路由，相較依賴表現最佳的單一模型，任務成功率從 72.6% 提升至 87.6%，每項任務成本則從 3.61 美元降至 0.35 美元。這是特定離線測試的結果，不代表所有工作負載都能得到相同幅度的改善。

📊 **內部與公開基準均呈現成本差異**

為了讓評估更貼近日常工作，Databricks 將工程師的實際程式代理工作階段轉換成可重播的基準任務，包含工作階段使用的工具與 MCP 呼叫。

Databricks 報告的結果包括：

- **內部程式開發基準**：Smart Router 的任務成功率與所有受測前沿模型相當或更高，每項任務成本比 Opus 5.5 低 94%。
- **公開基準的 Claude Code 合併結果**：在 Terminal-Bench 4.1 和 SWE Atlas Q&A 上，得分比 Gemini 4 Carbon 高 22.4 個百分點，所報告成本低 87%。
- **獨立的 Codex 評估**：得分比 GPT 6.2 Astra 高 12 個百分點，成本低 85%。

這些比較來自 Databricks，基準環境與比較對象各不相同，不能直接視為所有團隊的預期成效。

📊 **近 800 人的交叉研究觀察到成本下降**

Databricks 也進行了一項為期兩週的隨機交叉研究，近 800 位工程師各有一週啟用路由、另一週不啟用，讓每位參與者作為自己的對照。

結果顯示，最長的工作階段成本接近減半，典型互動式工作階段成本降低超過三分之一。Databricks 表示，開發者回饋與工作流程指標均未顯示程式碼品質或生產力有可衡量的下降；工程師選擇停用路由的工作階段比例不到 2%。

🎯 **以自己的工作負載衡量路由效果**

Smart Router 可直接搭配 Claude Code 和 Codex 使用。管理員可設定路由並推廣至團隊；開發者與管理員也能查看工作由哪些模型處理，以及路由帶來多少節省。團隊還可建立自己的路由配方，調整模型選擇。

實務上，值得參考的做法是同時追蹤**成本、任務成功率與開發者工作流程**，並用團隊實際處理的任務評估，而不是只依賴公開基準。Databricks 的結果提供了參考，但實際節省幅度與品質表現仍需在各自的程式碼庫和工作負載上衡量。

🔗 **來源**
- 標題：How we cut our coding agent costs by 50% in production with Unity Gateway Smart Router
- 作者／機構：Databricks
- 連結：https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router

#Databricks #UnityGateway #SmartRouter #CodingAgent #ModelRouting #AIModels #CostOptimization #SoftwareEngineering #AIEvaluation #DeveloperProductivity
