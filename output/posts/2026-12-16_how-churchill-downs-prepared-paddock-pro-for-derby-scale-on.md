---
title: How Churchill Downs prepared Paddock PRO for Derby scale on Amazon Bedrock
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/how-churchill-downs-prepared-paddock-pro-for-derby-scale-on-amazon-bedrock/
evidence_grade: B
insights:
  facts: 預估需求約為起始吞吐量的 200 倍 Churchill Downs 預期賽前兩小時約有 30 萬名不重複玩家下注。若每人各問一個問題，文章估算需求約為起始每分鐘
    10–15 個提示吞吐量的 200 倍。這是準備時的需求估算，不是實際流量或最終處理能力。 來源另提供起始首次 token 中位等待時間約 30 秒，但未提供優化後的具體吞吐量、延遲、成本或答案品質數據。
  analysis: 工具呼叫密集型代理值得先檢查脈絡成本 如果代理的大部分答案仰賴即時 API，而每個編排步驟又反覆傳送大量工具結果，那麼縮減回應內容、快取重複資料與平行化獨立呼叫，可能比優先調整知識庫更符合瓶頸所在。不過，這些調整也需要確認資料更新時效，以及抽取後的內容是否仍足以支援回答。
  limitations: 測試改善不等於已證明達成賽事規模 素材沒有提供實際賽事日處理量，也沒有量化各項優化的個別效果。平行呼叫與模型速度的描述來自團隊測試，不能據此推定系統已達成預估需求，或推論同樣收益一定適用於其他代理。
  validation: 建議以相同配額與問題集比較優化前後 實作類似系統時，可先用相同服務配額、問題集與流量條件，比較優化前後的每分鐘輸入 token、首次 token
    等待時間、完整答案延遲與回答正確性；再逐項啟用內容壓縮、快取或平行呼叫，觀察各自的效果與資料品質代價。
title_zh: Amazon Bedrock 代理擴容實戰
tldr: Paddock PRO 透過縮減內容、快取與平行工具呼叫準備高峰流量。
evidence:
- claim: 團隊分析的會話資料主要來自少數活躍 VIP 玩家參與的測試。結果顯示，知識庫用於不到 5% 的提示，約 95% 的答案來自呼叫即時 API 的工具群組。因此，系統效能的主要問題不是單純改善檢索增強生成（retrieval-augmented
    generation，RAG），而是如何讓工具呼叫與模型編排更有效率。
  excerpt: ''
- claim: 📊 預估需求約為起始吞吐量的 200 倍
  excerpt: ''
- claim: Churchill Downs 預期賽前兩小時約有 30 萬名不重複玩家下注。若每人各問一個問題，文章估算需求約為起始每分鐘 10–15 個提示吞吐量的
    200 倍。這是準備時的需求估算，不是實際流量或最終處理能力。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-16T08:32:01.878655'
score: 82
---

📌 Amazon Bedrock 代理擴容實戰

TL;DR：Paddock PRO 透過縮減內容、快取與平行工具呼叫準備高峰流量。

🎣 **最大流量，可能在上線當天就到來**

AI 助手通常有時間隨使用量逐步擴充，但 Churchill Downs 的 Paddock PRO 面對的是肯塔基德比賽事高峰：團隊預期，賽前兩小時約有 30 萬名不重複玩家下注。

準備工作開始時，這個代理每分鐘只能處理 10–15 個提示，首次 token 出現的中位等待時間約為 30 秒。對賽前才來詢問的玩家而言，等待答案開始出現本身就是問題。

🤔 **問題不只是流量，還有工具與賽馬術語**

Paddock PRO 建置於 Amazon Bedrock，服務 TwinSpires 線上投注網站的玩家，回答馬匹、騎師與賽道狀況等問題，也協助玩家在決定是否下注前思考選項。

團隊分析的會話資料主要來自少數活躍 VIP 玩家參與的測試。結果顯示，知識庫用於不到 5% 的提示，約 95% 的答案來自呼叫即時 API 的工具群組。因此，系統效能的主要問題不是單純改善檢索增強生成（retrieval-augmented generation，RAG），而是如何讓工具呼叫與模型編排更有效率。

答案品質同樣重要：代理有時會誤用賽馬術語，熟悉賽事的玩家容易察覺。團隊也設計了圍繞真實標準答案（ground truth）與模擬玩家的評估，但素材沒有提供評估細節或結果。

🧩 **保留原有架構，先找出最早碰到的配額瓶頸**

原始系統的請求流程如下：

1. Amazon ECS 上的 TwinSpires AI API 處理安全性、驗證、提示路由與串流。
2. 代理使用 Amazon Bedrock 編排多步驟任務，並呼叫工具。
3. 約 10 個工具群組、20 個 API 透過 AWS Lambda 取得賽事、投注、馬匹血統與天氣資料，也使用 Amazon Athena 查詢 Amazon S3 中的資料。
4. 參考類問題則由 Amazon Bedrock Knowledge Bases 使用 TwinSpires 網站內容回答；這些內容每晚更新。

距離德比賽事約一個月時，團隊選擇保留原有代理架構並針對瓶頸調整。壓力測試使用正式帳號在賽事當天會有的 Amazon Bedrock 服務配額，因為不同配額的測試環境不一定能顯示同樣的限制。

測試發現，**每分鐘輸入 token 配額最先成為瓶頸**。一個問題可能觸發多個編排步驟，而每一步都會重新傳送對話脈絡。團隊因此提早申請提高配額，也使用跨區域推論，並加入指數退避（exponential backoff）與隨機抖動（jitter）重試。

🧩 **壓縮工具結果，減少每一步攜帶的內容**

原本 TwinSpires API 回傳的 JSON 內容冗長，賽事資料中的相同欄位名稱會在多筆紀錄中重複出現。即使尚未填滿模型的脈絡視窗，這些 token 仍會影響延遲、成本與配額。

團隊採取兩項調整：

- 使用 Token-Oriented Object Notation（TOON），將欄位名稱宣告一次，再以資料列列出值。
- 對大型 API 回應使用蒸餾（distillation）：由較小、較快的模型先抽取問題所需事實，再送入主要提示。

相較於原本將冗長 API 結果帶進編排流程，這些做法旨在縮短每一步的脈絡；素材指出節省效果會隨會話累積，但沒有提供縮減比例。

🧩 **快取與平行呼叫，針對重複查詢下手**

團隊的快取設計分為兩層。資料層快取變動較慢的回應，例如賽道清單、賽事資料與過往表現，並設定較短的存活時間（time-to-live，TTL）。模型層則利用 Amazon Bedrock 提示快取，重複使用系統指令與工具定義等靜態內容。

另一項調整是改寫工具群組描述，說明各群組的用途、使用時機與回傳內容，並指示模型平行呼叫彼此獨立的 API。例如回答雨天賽事問題時，賽事資料、天氣預報與馬匹濕地紀錄不必依序取得。

在團隊的上線前負載測試與可觀測性追蹤中，平行呼叫是降低首次 token 等待時間與完整答案延遲的重要因素之一；素材未提供具體降幅。

🧩 **主模型換成較快選項，下一版另行開發**

團隊選用 Claude Haiku 4.5 作為德比賽事期間聊天助手的主要模型。文章指出，它的每 token 價格低於 Claude Sonnet 4.5，且在團隊測試中回答較快。兩者使用相同 API，因此團隊表示，之後可將較困難的賽事分析問題交給較大型模型，無須更動應用程式。

與賽事準備工作平行進行的，是使用開源 Strands Agents SDK 開發下一版 Paddock PRO。素材提到 Amazon Bedrock AgentCore 架構及平行原型的初步結果，但未提供足以拆解架構或比較成效的細節。

📊 **預估需求約為起始吞吐量的 200 倍**

Churchill Downs 預期賽前兩小時約有 30 萬名不重複玩家下注。若每人各問一個問題，文章估算需求約為起始每分鐘 10–15 個提示吞吐量的 200 倍。這是準備時的需求估算，不是實際流量或最終處理能力。

來源另提供起始首次 token 中位等待時間約 30 秒，但未提供優化後的具體吞吐量、延遲、成本或答案品質數據。

💡 **工具呼叫密集型代理值得先檢查脈絡成本**

如果代理的大部分答案仰賴即時 API，而每個編排步驟又反覆傳送大量工具結果，那麼縮減回應內容、快取重複資料與平行化獨立呼叫，可能比優先調整知識庫更符合瓶頸所在。不過，這些調整也需要確認資料更新時效，以及抽取後的內容是否仍足以支援回答。

⚠️ **測試改善不等於已證明達成賽事規模**

素材沒有提供實際賽事日處理量，也沒有量化各項優化的個別效果。平行呼叫與模型速度的描述來自團隊測試，不能據此推定系統已達成預估需求，或推論同樣收益一定適用於其他代理。

🎯 **建議以相同配額與問題集比較優化前後**

實作類似系統時，可先用相同服務配額、問題集與流量條件，比較優化前後的每分鐘輸入 token、首次 token 等待時間、完整答案延遲與回答正確性；再逐項啟用內容壓縮、快取或平行呼叫，觀察各自的效果與資料品質代價。

🔗 **來源**
- 標題：How Churchill Downs prepared Paddock PRO for Derby scale on Amazon Bedrock
- 作者／機構：Mariah Miller；共同撰寫者 Ryan Kiel（AWS）、Harold Reed（TwinSpires）
- 連結：https://aws.amazon.com/blogs/machine-learning/how-churchill-downs-prepared-paddock-pro-for-derby-scale-on-amazon-bedrock/

#AmazonBedrock #AIAgents #ToolCalling #AgentOrchestration #TokenOptimization #PromptCaching #LoadTesting #LLMLatency #GenerativeAI #AgentCore
