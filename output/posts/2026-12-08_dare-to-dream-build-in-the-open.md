---
title: Dare to Dream, Build in the Open
source: MiniMax
url: https://www.minimax.io/news/dare-to-dream
model: gpt-6.1-terra
generated_at: '2026-12-08T05:53:57.002566'
pinned: true
---

📌 MiniMax 以 SSD 突破模型記憶體限制

TL;DR：MiniMax 說明 M4 的稀疏注意力與 SSD 資料讀取設計，試圖降低 HBM 限制。

🎣 **更大的模型，不只受限於算力**

建構大型語言模型時，晶片算力未必是唯一瓶頸。MiniMax 共同創辦人兼執行長 Junjie Yan（暱稱 IO）指出，高頻寬記憶體容量不足，也是 MiniMax-M4 系統設計的關鍵限制。

在 MiniMax 的演講中，IO 分享了 M4 背後的基礎設施、模型架構與強化學習策略，也坦言公司內部只給目前模型 50 分。

🤔 **M3 失利後，公司重新整合模型研發**

IO 表示，開發 MiniMax-M3 時，公司只有一個部門投入大型語言模型（LLM）。在 M3 遭遇挫折後，MiniMax 重新調整組織、技術與基礎設施，讓全公司朝推進模型智慧能力的目標努力。

他指出，M4 約在一年前開始設計。當時公司面臨運算資源有限、架構不足、缺乏大規模強化學習系統與高品質資料等挑戰。為了支援大型模型的開發和正式使用，MiniMax 在過去一年建置了約 80% 的基礎設施，涵蓋叢集、沙箱系統與儲存。

🧩 **MSA2 與 MFlashKV 試圖減輕 HBM 負擔**

IO 表示，隨著代理式任務（agentic task）愈來愈複雜，高頻寬記憶體（HBM）需求也會增加。M4 的系統設計因此以降低 HBM 依賴為核心，盡可能提高運算資源使用率。

他舉出兩個設計：

- **MSA2 稀疏注意力機制（sparse attention）**：IO 宣稱，在長時間代理式任務中，實際運算約只需涵蓋 0.2% 的資料，效率提升達 500 倍。這是演講中針對該機制的說法，素材未提供完整評測條件，也不能直接視為整體系統加速倍數。
- **MFlashKV**：系統提前判斷兩層之後需要讀取的資料，在目前層運算的同時，從固態硬碟（SSD）搬移後續層所需資料，以減輕 SSD 頻寬需求。IO 表示，這讓系統能在 KV 運算過程中使用 SSD，而不只是將 SSD 用來儲存已計算的 KV 快取（KV cache）。

IO 認為，這種設計在理論上有助於訓練更大的模型；演講片段並未提供足以驗證規模上限的實驗細節。

📊 **預訓練後投入兩個月強化學習**

依 IO 的說法，M4 的預訓練在發表約兩個月前大致完成，之後兩個月投入強化學習（reinforcement learning，RL）。團隊在 2.7T 參數的基礎模型上建立超過 20 個專家模型，再透過某種機制結合；演講片段未說明結合機制的細節。

他表示，RL 系統目前使用公司總運算資源的 20%，下一版本計畫提高至 50%。過去兩個月，團隊使用約萬張 GPU，同時訓練 30 至 40 個模型或實驗。

IO 宣稱 M4 是領先的開源模型，但這份素材沒有提供模型間的對比結果。至於內部給出的 50 分，他將其定位為對模型進展仍處早期階段的判斷，而非公開基準測試分數。

🎯 **先辨識瓶頸，再協同設計模型與基礎設施**

M4 的案例提供了一個系統設計思路：當模型規模受到 HBM 容量限制時，可以同時檢視注意力機制、資料讀取與儲存層設計，而不是只看運算資源總量。

不過，素材未提供 MSA2 的完整評測條件、MFlashKV 的實作細節或專家模型的結合方式。工程師若要評估這些設計是否適用，仍需進一步查閱相關技術資料。

🔗 **來源**
- 標題：Dare to Dream, Build in the Open
- 作者／機構：MiniMax
- 連結：https://www.minimax.io/news/dare-to-dream

#MiniMax #LLM #SparseAttention #HBM #SSD #KVCache #ReinforcementLearning #AIInfrastructure #ModelTraining #AgenticAI
