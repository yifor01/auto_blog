---
title: 'Prior Labs Releases TabPFN-4: A Tabular Foundation Model That Uses 10M Rows
  as Context in One Forward Pass'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/02/prior-labs-tabpfn-4-tabular-foundation-model-10-million-rows/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:48:29.213450'
score: 101
---

📌 Prior Labs：千萬列資料免訓練預測

TL;DR：TabPFN-4 可在單次推論使用千萬列資料，無須逐資料集訓練。

🎣 表格資料越大，模型處理成本就一定得快速攀升嗎？Prior Labs 宣稱，TabPFN-4 使用次二次架構，讓單次前向傳遞（forward pass）的上下文容量從前代的 100 萬列提升至 1,000 萬列。

🤔 **不跑調參迴圈，直接對新表格預測**

TabPFN-4 是 Prior Labs 的表格基礎模型（tabular foundation model），透過上下文學習（in-context learning）處理新資料集：

1. 將帶有標籤的訓練列與未標記的測試列一起傳入模型。
2. 模型在一次前向傳遞中產生預測。
3. 過程不需要梯度更新，也不需要逐資料集訓練或調參迴圈。

報導指出，過去的表格基礎模型成本會隨資料列數呈二次方成長，列數加倍，成本約增為四倍。Prior Labs 將 TabPFN-4 定位於大型表格場景，該領域過去由梯度提升樹（gradient-boosted trees）主導。

🧩 **次二次架構擴大容量，也加入三種輸入**

研究團隊將新架構描述為「次二次」，但現有素材未提供具體架構細節。除了擴大上下文容量，TabPFN-4 也接受三種新輸入：

- **樣本權重（sample weights）**：例如依貸款未償餘額或保單長度設定權重。
- **群組 ID（group IDs）**：告知模型哪些資料列共享上下文。
- **標籤可靠度（label reliability）**。

📊 **速度與評測結果由 Prior Labs 提供**

報導中的擴展性測試使用合成資料、500 個欄位、1,000 個測試列與一張 NVIDIA RTX PRO 6000。Prior Labs 據此宣稱，TabPFN-4 比 TabPFN-3.5 快約 100 倍，比 Kumo-Tabular L 快約 200 倍。報導同時註明：測試只計時一個估計器，再依預設估計器數量換算。

預測表現方面，Prior Labs 回報：

- 在 BeyondArena 的時間切分評測中，TabPFN-4 得到 1,403 Elo，Kumo-L 為 1,173。TabPFN-4 在該測試中將群組 ID 作為特徵。
- 在 38 場已結束的 Kaggle 競賽中，每場以預設設定提交一次。13 場有獎金的競賽中，TabPFN-4 有 7 場排名第一；Kumo-Tabular 與 TabPFN-3.5 分別有 5 場與 4 場。
- 在零售預測中，相較 Chronos-2 和 Toto 2，回報有 10% 至 16% 的提升；素材未說明所用指標。

⚠️ **基準分數與部署資訊仍有閱讀邊界**

上述 Elo 分數來自 Prior Labs 的報告，採用同一套評測設定；TabPFN-4 使用四個估計器與一個隨機種子。其他排行榜不同次執行的分數不宜直接比較。

目前可透過 API 使用 TabPFN-4，提供 Python SDK、REST API 和 MCP。免費層包含具備 Thinking mode 的 TabPFN-4-Plus，但每日與每月額度未公開；付費價格也未公開。TabPFN-4-Plus 是 API 預設版本，內建文字處理功能。地端部署則須聯絡 Prior Labs。

🎯 **以自己的表格與需求驗證結果**

對需要預測大型表格的工程師而言，TabPFN-4 值得評估的重點，是能否省去逐資料集訓練與調參，以及樣本權重、群組 ID 和標籤可靠度是否符合資料需求。實際採用前，仍應以自己的資料與評測設定檢查效果、速度和 API 額度。

🔗 **來源**
- 標題：Prior Labs Releases TabPFN-4: A Tabular Foundation Model That Uses 10M Rows as Context in One Forward Pass
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/02/prior-labs-tabpfn-4-tabular-foundation-model-10-million-rows/

#TabPFN #PriorLabs #TabularData #FoundationModels #InContextLearning #MachineLearning #PredictiveModeling #Benchmarking #API #DataScience
