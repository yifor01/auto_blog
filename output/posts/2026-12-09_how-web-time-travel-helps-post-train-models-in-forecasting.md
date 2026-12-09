---
title: How Web Time Travel Helps Post-Train Models in Forecasting
source: Latent Space
url: https://latent.space/p/time-travel/
model: gpt-6.1-terra
generated_at: '2026-12-09T02:49:00.318652'
score: 94
---

📌 歷史網頁搜尋如何訓練預測模型

TL;DR：歷史搜尋限制模型可見資訊，讓預測任務能以實際結果評分。

🎣 **搜尋能力可能讓預測訓練「偷看答案」**

訓練 AI agent 預測事件時，網路搜尋既是實用工具，也可能讓它直接找到已經發生的結果。若模型因此獲得高分，分數就無法反映真正的預測能力。

歷史網頁搜尋提供一種做法：讓 agent 只能搜尋指定時間之前的網頁，再用後來發生的事評估答案。

🧩 **以時間截止點控制資訊，再用結果評分**

Latent Space 報導的基本流程是：

1. 提出一個受時間限制的預測問題。
2. 設定日期截止點，讓 agent 搜尋該時間範圍內的封存網頁並回答。
3. 由獨立評分器將答案與實際結果比較。
4. 在模型後訓練（post-training）期間使用評分，目標是改善模型對未來事件的預測能力。

Parallel 產品負責人 Ipshita Agarwal 指出，研究人員通常希望 agent 在後訓練時使用與正式環境相同的工具，包括網路搜尋。但即時搜尋可能造成獎勵駭入（reward hacking）：agent 找到任務答案，卻不是真的完成了預測。以時間截止點限制可見資訊，有助於控制這個問題。

💡 **四家工具都提供歷史搜尋，但搜尋訊號不一定相同**

報導比較了四項服務：

- **Parallel Lookback**：提供指定過去日期與時間的網頁搜尋及擷取結果。
- **Perplexity Time Machine**：整合於 Search 和 Context API，讓開發者與 agent 取得指定日期的網頁資訊。
- **Exa Snapshot**：回傳封存版本的頁面，但仍使用目前的搜尋訊號找到這些頁面。
- **Epochal Time Portal**：提供有時間限制的沙箱，讓 agent 搜尋及瀏覽過去的網路。

Exa 的做法值得注意：即使回傳的是歷史頁面，搜尋時使用的訊號仍可能來自現在。設計預測任務時，除了檢查頁面日期，也需要留意搜尋工具如何找到結果。

📊 **公開價格與案例顯示，工具選擇已有實務差異**

報導列出的歷史搜尋價格中，Parallel Lookback 每 1,000 次請求收費 1 美元；Perplexity Time Machine 的 Search API 每 1,000 次請求收費 5 美元。Exa 與 Epochal 未公開歷史搜尋價格；Exa 一般搜尋的起價則是每 1,000 次請求 4 美元，不能直接視為其歷史搜尋價格。

在應用案例方面，Mantic 與 Thinking Machines 合作訓練預測 agent，使用來自第三方資料 API 的特定時間點資料，並將資料存入自有資料庫後再供訓練使用。Mantic 表示，特定時間點的網頁搜尋工具可補充其他資料來源。

⚠️ **搜尋結果較佳，不代表摘要提供了完整驗證細節**

Perplexity 的發布資料指出，在未用於訓練的 Polymarket 問題上，使用 Time Machine 訓練的模型，得分高於使用即時搜尋訓練的模型。不過，這份摘要沒有提供具體分數或完整評估設定，因此無法據此判斷差距大小。

🎯 **先確認時間邊界，再設計預測評分**

對工程師而言，這類工具的價值在於把「當時能知道什麼」納入預測任務。評估服務時，可先確認回傳的頁面版本、搜尋訊號是否受時間限制，以及歷史搜尋的請求成本；再考慮如何用實際結果評分，避免把事後取得的資訊誤當成預測能力。

🔗 **來源**
- 標題：How Web Time Travel Helps Post-Train Models in Forecasting
- 作者／機構：Latent Space
- 連結：https://latent.space/p/time-travel/

#AI #Forecasting #PostTraining #WebSearch #HistoricalSearch #AIAgents #RewardHacking #ReinforcementLearning #LLM #PointInTimeData
