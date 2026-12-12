---
title: '[AINews] GPT-6.3 Astra: OpenAI''s 11th Birthday gift is smarter, 3x cheaper
  cost per task, native audio/video, incredible at 3D rendering, persistent mode'
source: Latent Space
url: https://latent.space/p/ainews-template-substack-style-c0d3c3f9f64c1b07/
model: gpt-6.1-terra
generated_at: '2026-12-12T08:56:03.739945'
score: 80
---

📌 GPT-6.3 Astra：長時推理與影音輸入

TL;DR：新模型支援最長 24 小時推理與原生影音輸入，工程師需權衡任務成效和成本。

🎣 **推理時間拉長，不代表每次都更划算**

據 Latent Space 報導，OpenAI 在成立 11 週年推出 GPT-6.3 Astra，主打程式開發、專業工作與設計。新功能包括原生音訊／影片理解，以及最長可處理單一任務 24 小時的 Persistent Mode。

但長時間推理的效果並非在所有評測中都一致：有任務明顯進步，也有評測顯示成本上升、分數未超過其他推理設定。

🧩 **Persistent Mode 最長可處理任務 24 小時**

報導指出，Persistent Mode 讓模型可以在單一任務上運作最長 24 小時。OpenAI 的 KernelGen 1P 評測要求模型為客製化 AI 硬體撰寫快速且正確的核心程式碼；從 max effort 切換至 persistent 後，成績由 60.8% 升至 76.5%。

另一組 OpenAI 公布的數據顯示，在未解數學研究問題上，persistent mode 每題使用 24 小時，成績為 78.5%；max effort 則為 67.3%。

這些結果顯示，較長的運算時間可能有助於特定複雜任務，但不能直接推論所有任務都會改善。

🎧 **影音採不同處理方式，影片可回頭細看**

模型直接將音訊作為 token 輸入。影片則會聯合編碼連續影格，據報導比逐影格處理使用更少 token；模型也能回看特定時間點，以較高影格率或解析度檢視內容。

報導列出的音訊處理輸出包括說話者標籤、逐字時間戳記，以及背景聲音和語氣變化的辨識。這些能力可透過 Codex、Responses API 與 Agents API 使用。

📊 **成本優勢需按任務與評測方式看**

OpenAI 公布的 Terminal-Bench 4.1 數據中，Astra 得分 67.3%，每項任務成本為 4.40 美元；報導列出的 Claude Fable 5.2 對照數據則為 65.8%、每項任務 49.98 美元。這是特定評測的比較，不能直接套用到所有工作負載。

另一方面，Artificial Analysis 的評測指出，Astra 在 persistent mode 得分 63，介於 xhigh 與 max 設定之間，成本則為 max 的 3 倍。報導也提到，系統卡中的圖表顯示，增加持續性有助於繞過障礙，但模型在該停止時停止的表現會變差。

💡 **API 單價不變，長輸入另有計費門檻**

報導指出，API 沿用 6.2 的定價，速度提升 25%。基本價格為每百萬輸入 token 8 美元、每百萬輸出 token 40 美元；當輸入超過 272K token，整個請求改以每百萬輸入 16 美元、輸出 60 美元計費。

模型的上下文視窗為 100 萬 token，最大輸出為 128K token。Plus、Pro 和 Business 用戶在相同方案下，Astra 的使用額度是 6.2 的 3 倍。

🎯 **先設驗證條件，再決定是否使用長時推理**

對工程師而言，Persistent Mode 值得用於有明確驗證方式的長任務，但應同時觀察結果與成本。報導引述 Vals 建議：先從 High effort 開始，提供可驗證的工作，並設置真正可能失敗的檢查。

此外，標題提及 3D 算圖能力，但提供的內容沒有具體技術細節或評測結果；導入前仍需依自身任務驗證。

🔗 **來源**
- 標題：[AINews] GPT-6.3 Astra: OpenAI's 11th Birthday gift is smarter, 3x cheaper cost per task, native audio/video, incredible at 3D rendering, persistent mode
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ainews-template-substack-style-c0d3c3f9f64c1b07/

#OpenAI #GPT63Astra #LLM #PersistentReasoning #MultimodalAI #AudioUnderstanding #VideoUnderstanding #CodingAgents #AIInference #ModelEvaluation
