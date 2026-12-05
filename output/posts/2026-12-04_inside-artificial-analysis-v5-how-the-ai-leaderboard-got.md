---
title: 'Inside Artificial Analysis v5: How the AI Leaderboard Got Rebuilt'
source: Latent Space
url: https://latent.space/p/inside_artificial_analysis_v5_how_the_ai_leaderboard_got_rebuilt/
model: gpt-6.1-terra
generated_at: '2026-12-05T00:15:20.170857'
score: 89
---

📌 AI 排行榜改版：私有測試佔六成

TL;DR：Intelligence Index v5 提高私有評測比重，提醒工程師比較模型時也要看任務成本。

🎣 **模型實驗室也能看到公開測試，排行榜還能衡量什麼？**

當模型開發者使用與排行榜相同的公開測試來訓練模型，評測分數就更難單純代表能力進步。

Latent Space 採訪 Artificial Analysis 共同創辦人 Micah Hill-Smith 和 George Cameron，討論 Intelligence Index v5 如何重新設計評測，以及為什麼比較 AI 代理（agent）時，不能只看 token 價格。

🧩 **四類能力各佔四分之一，六成權重涉及非公開答案**

Intelligence Index v5 將評測分成四個等權重領域：

- 程式設計
- 科學
- 知識工作
- 通用能力

其中，**60% 的權重來自使用私有測試集或保留答案的評測**。這項設計回應了一個問題：當公開測試同時被用來訓練與衡量模型，評測如何維持區辨能力？

訪談也討論了如何公開範例，同時保留實際計分任務的私密性。不過，摘要沒有提供具體的題目設計或計分方式。

📊 **一份投資委員會簡報，代理花了約兩小時**

AA-Briefcase 提供了一個觀察長程任務的例子：在一次執行中，代理先花了約兩小時，在資料室中完成數百個步驟，才產出可供評分的投資委員會簡報。

這個案例顯示，單看 token 價格不足以理解整次代理任務的成本。比較時還需要考慮互動輪數、上下文重複使用的程度，以及最終簡報的品質。摘要並未提供這次執行的具體費用或評分結果。

💡 **排行榜分數可做篩選，還要搭配任務成本**

錄製後，Artificial Analysis 推出開源的 token 路由器與閘道 Tokedex。使用者可以用其基準測試分數設定品質門檻，再路由至符合門檻的最低成本模型。

這提供了一種運用排行榜的方式：先用評測分數篩選候選模型，再比較價格。不過，摘要沒有提供安裝方式、程式碼範例或路由實作細節。

🎯 **選模型時，同時觀察品質與完整任務成本**

對工程師而言，Intelligence Index v5 的重點不只是單一排名。評估模型時，可以留意分數涵蓋哪些能力，以及評測是否使用私有測試集或保留答案。

若工作負載是多步驟代理任務，也應比較整次執行的互動輪數、上下文使用與成果品質，而非只依 token 單價選型。現有摘要未提供各模型的比較結果，因此無法據此判定哪個模型最適合特定任務。

🔗 **來源**
- 標題：Inside Artificial Analysis v5: How the AI Leaderboard Got Rebuilt
- 作者／機構：Latent Space
- 連結：https://latent.space/p/inside_artificial_analysis_v5_how_the_ai_leaderboard_got_rebuilt/

#ArtificialAnalysis #IntelligenceIndex #AIEvaluation #LLMBenchmarks #PrivateTesting #AIAgents #TaskCost #ModelRouting #Tokedex #TokenEconomics
