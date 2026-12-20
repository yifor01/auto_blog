---
title: 🗞️Apple’s AI Arrives in China, DeepSeek Trains on Nvidia and Huawei Chips,
  and ByteDance Shuts Down Its Smartphone Agent
source: Recode China AI
url: https://www.recodechinaai.com/p/apples-ai-arrives-in-china-deepseek
evidence_grade: B
insights:
  facts: 內部任務成功率提高，跨硬體貢獻未量化 DeepSeek 回報，在內部 Ascend kernel 程式撰寫任務中，首次嘗試成功率從 50% 提高至
    65.3%；換算差距為 65.3%－50%＝15.3 個百分點。公司也表示，產生的 kernel 執行速度為前代結果的 3.57 倍。 這些是 DeepSeek
    提供的內部任務結果，素材未提供完整測試條件，也沒有量化各類訓練硬體對結果的貢獻。
  analysis: 權重可供評估，不代表訓練流程可直接重現 若團隊正在評估模型或不同加速器的可行性，公開權重提供了一個可進一步測試的起點。不過，若目標是重現跨晶片訓練，仍需要更多關於軟體整合、硬體分工與資源成本的資訊。
  limitations: 目前不能據此判定跨晶片訓練更快或更省 週報未提供單一硬體平臺的對照訓練結果，也沒有成本、訓練時間或硬體使用比例。因此，現有資訊只能確認
    DeepSeek 宣稱使用了兩家供應商的硬體，不能據此推論跨晶片配置的優勢。
  validation: 建議先做受控比較，再決定是否採用 建議有條件的團隊以相同模型設定、資料與訓練工作量，比較單一硬體平臺與可用的跨硬體配置；記錄訓練吞吐量、資源成本及模型評估結果，並將軟體整合與維護成本納入決策。這是驗證建議，並非素材中已完成的測試。
title_zh: DeepSeek 跨晶片訓練揭露了什麼？
tldr: DeepSeek 宣布混用兩家晶片訓練，但可移植性仍待驗證。
evidence:
- claim: DeepSeek 回報，在內部 Ascend kernel 程式撰寫任務中，首次嘗試成功率從 50% 提高至 65.3%；換算差距為 65.3%－50%＝15.3
    個百分點。公司也表示，產生的 kernel 執行速度為前代結果的 3.57 倍。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-20T20:42:39.982081'
score: 73
---

📌 DeepSeek 跨晶片訓練揭露了什麼？

TL;DR：DeepSeek 宣布混用兩家晶片訓練，但可移植性仍待驗證。

🎣 一個模型的訓練不再只提到單一晶片供應商：DeepSeek 表示，V4.1 Flash 的訓練使用了 Nvidia GPU 與華為加速器。

對工程師而言，值得注意的不只是硬體組合，還有一個尚未回答的問題：這套訓練方式需要付出多少整合成本？

🧩 **訓練納入兩家晶片，協作方式尚未公開**

Recode China AI 報導，DeepSeek 於 12 月 14 日升級 5,520 億參數的 V4.1 Flash，並揭露訓練使用華為 Ascend 950DT 加速器及 Nvidia GPU。

素材顯示，這次訓練納入了兩家供應商的硬體，但**沒有交代兩者如何分工或協作**，也未披露國產硬體承擔的訓練比例。因此，目前無法判斷它與單一硬體平臺訓練在效能、成本或工程複雜度上的差異。

DeepSeek 同時以 MIT 授權釋出模型權重，並維持既有 API 價格。

🤔 **手機 AI 功能上線，系統級代理服務卻收縮**

同一份週報也報導了兩項產品動態：

- **Apple Intelligence 在中國大陸上線**：Apple 自家生成式模型之外，也將阿里巴巴 Qwen 整合至 Siri、系統寫作工具與視覺智慧功能；百度提供視覺智慧中的圖片搜尋。中國版本另有第三方裝置端安全機制，且未納入 WWDC 2026 宣布的 Siri AI 等新一代功能。
- **豆包手機助手停止部分自動化服務**：停用的功能原本能讀取畫面、模擬使用者操作，進而操作第三方應用程式。報導指出，截至 10 月已有 155 個應用程式明確拒絕這類自動操作；但 ByteDance 並未揭露終止服務的具體原因。豆包獨立 App 與一般語音助理仍可使用。

📊 **內部任務成功率提高，跨硬體貢獻未量化**

DeepSeek 回報，在內部 Ascend kernel 程式撰寫任務中，首次嘗試成功率從 50% 提高至 65.3%；換算差距為 65.3%－50%＝15.3 個百分點。公司也表示，產生的 kernel 執行速度為前代結果的 3.57 倍。

這些是 DeepSeek 提供的內部任務結果，素材未提供完整測試條件，也沒有量化各類訓練硬體對結果的貢獻。

💡 **權重可供評估，不代表訓練流程可直接重現**

若團隊正在評估模型或不同加速器的可行性，公開權重提供了一個可進一步測試的起點。不過，若目標是重現跨晶片訓練，仍需要更多關於軟體整合、硬體分工與資源成本的資訊。

⚠️ **目前不能據此判定跨晶片訓練更快或更省**

週報未提供單一硬體平臺的對照訓練結果，也沒有成本、訓練時間或硬體使用比例。因此，現有資訊只能確認 DeepSeek 宣稱使用了兩家供應商的硬體，不能據此推論跨晶片配置的優勢。

🎯 **建議先做受控比較，再決定是否採用**

建議有條件的團隊以相同模型設定、資料與訓練工作量，比較單一硬體平臺與可用的跨硬體配置；記錄訓練吞吐量、資源成本及模型評估結果，並將軟體整合與維護成本納入決策。這是驗證建議，並非素材中已完成的測試。

🔗 **來源**
- 標題：🗞️Apple’s AI Arrives in China, DeepSeek Trains on Nvidia and Huawei Chips, and ByteDance Shuts Down Its Smartphone Agent
- 作者／機構：Tony Peng／Recode China AI
- 連結：https://www.recodechinaai.com/p/apples-ai-arrives-in-china-deepseek

#DeepSeek #AITraining #HeterogeneousComputing #AIAccelerators #MachineLearning #OpenWeights #LLM #AppleIntelligence #AIAgents #ChinaAI
