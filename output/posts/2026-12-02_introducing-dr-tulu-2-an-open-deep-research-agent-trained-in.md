---
title: 'Introducing DR Tulu 2: An open deep research agent trained in diverse simulated
  environments'
source: HuggingFace Blog
url: https://huggingface.co/blog/allenai/dr-tulu2
model: gpt-6.1-terra
generated_at: '2026-12-02T14:46:00.521404'
score: 110
---

📌 DR Tulu 2：用模擬搜尋訓練研究代理

TL;DR：DR Tulu 2 透過本地模擬搜尋環境，降低深度研究代理的訓練成本。

🎣 深度研究代理的訓練瓶頸，不一定是 GPU，而可能是搜尋 API。一個訓練回合可能產生約 1,000 萬次搜尋請求，費用與速率限制都會影響訓練。

DR Tulu 2 的做法是把訓練時的搜尋環境搬到本地，讓代理練習較長、更複雜的研究任務。

🤔 **搜尋成本與資料多樣性限制了訓練**

深度研究（Deep Research，DR）代理會反覆搜尋、閱讀並綜合資訊。透過強化學習（Reinforcement Learning，RL）訓練時，除了問題與評分標準，還需要供代理查詢的文件集合和搜尋工具。

作者指出，即時網頁搜尋常依賴商業 API，不僅有費用與速率限制，也依賴第三方服務。此外，要建立基於金融或科學等特定領域文件的多樣化訓練資料，也是另一項挑戰。

🧩 **DR-Anything 從文件與種子建立搜尋環境**

DR-Anything 是用來自動建立模擬搜尋環境的框架。輸入是一組文件與少量種子資訊，例如名稱、事實或使用者點擊過的文件。建置流程包括：

1. **產生問題與評分依據**：預訓練的 DR 代理搜尋相關事實和文件，再產生問題，以及參考答案或研究報告評分規準。
2. **擴充文件集合**：針對問題產生可能的搜尋查詢，將各查詢的前 10 筆網頁結果加入集合，避免環境只有支持答案的文件而過於簡單。
3. **建立搜尋引擎**：使用 BM25 檢索文件。作者表示，相較於讓證據更容易取得的較強檢索器，使用較弱的檢索器有助於促進代理的資訊搜尋能力。

訓練時，代理可使用 `search` 取得前 10 筆結果的摘要，也可用 `webterminal` 取得完整頁面，並透過 `grep`、`head` 等命令列工具探索內容。

🧩 **4B 模型直接透過強化學習練習研究**

團隊以 Qwen3.5-4B 為起點，依序在三種環境中進行 RL 訓練：

- **General Web**：串連多個來源的證據。
- **Science**：將研究發現綜合成報告。
- **Finance**：從長篇金融文件中尋找資訊。

作者表示，這次沒有從教師模型產生的範例進行蒸餾，而是直接使用 RL，觀察代理能透過練習發展出哪些研究能力。DR-Tulu2-4B 訓練時使用 128,000 tokens 的上下文視窗，每次嘗試最多可呼叫工具 150 次。

📊 **模擬搜尋降低費用，基準測試也有提升**

依作者報告：

- 實驗中的搜尋 API 費用，模擬環境為 **17.52 美元**，即時網頁搜尋為 **4,548 美元**。
- 每次 rollout 等待搜尋的平均時間，模擬環境為 **0.8 秒**，即時網頁搜尋為 **186 秒**。
- DR-Tulu2-4B 在 10 項基準測試中的 9 項，達到開放 DR 代理的最佳結果。
- 在涵蓋一般網頁、金融與科學研究的 10 項基準測試中，相較於搭配頁面摘要器的 Tongyi DeepResearch，平均高出 **9.7 個百分點**。

作者也表示，實驗中少至 100 個問題就能改善代理在新 DR 任務上的表現，且從模擬環境轉移至即時網頁搜尋時，未觀察到模擬與真實環境的落差。這些結果應放在其實驗範圍內解讀。

🎯 **讓訓練環境成為可設計的元件**

對研究者與開發者而言，DR-Anything 的價值不只是減少訓練時的搜尋 API 支出，也在於可以根據目標文件建立並控制搜尋環境。團隊釋出了模型權重、方法、訓練基礎設施與模擬環境，可用來檢視資料、重現訓練，或建立自己的環境。

🔗 **來源**
- 標題：Introducing DR Tulu 2: An open deep research agent trained in diverse simulated environments
- 作者／機構：Kyle Wiggers；HuggingFace
- 連結：https://huggingface.co/blog/allenai/dr-tulu2

#DeepResearch #AIAgents #ReinforcementLearning #DRTulu2 #DRAnything #SearchSimulation #InformationRetrieval #OpenModels #AgentTraining #BM25
