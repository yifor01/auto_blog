---
title: CMU’s Latent Space Programming Lifts MiniMax-H3 to 64.9% on Physics-IQ
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/31/cmu-latent-space-programming-minimax-h3/
evidence_grade: B
insights:
  facts: Physics-IQ 分數提升，但採用不同測試流程 研究團隊回報，MiniMax-H3 在 Physics-IQ Verified 從 39.8%
    升至 64.9%，換算增加 25.1 個百分點（64.9 − 39.8）。報導中的 LSP 數值使用 Astra 6.3，且結果由研究團隊自行回報。 報導指出，先前最佳方法使用
    LLM 撰寫的提示詞，並從 8 個樣本中選最佳結果；LSP 則採用 LLM 反覆修改程式。兩種流程不同，而且報導未提供雙方的運算成本。
  analysis: LSP 是控制層，不是另一個完整生成模型 LSP 的重點是在既有模型上增加控制能力，而非重新訓練模型。如果團隊已能讀寫預訓練模型的內部狀態，這種方式值得評估；但即使權重凍結，反覆執行與修改仍可能帶來成本，實際代價尚待測量。
  limitations: 僅回傳最終輸出的封閉 API 無法套用 LSP 需要讀取與修改內部狀態，因此不適用於只回傳最終輸出的封閉 API。報導也指出，截至 2026
    年 12 月 31 日查詢時，公開排行榜尚未列出 LSP 分數；排行榜確認的基礎模型分數為 39.79%。 研究團隊將同一概念套用至另外五個領域，結果有好有壞；素材未提供足夠細節，無法判斷各領域的提升幅度或適用條件。
  validation: 建議控制取樣與迭代成本後再比較 若要評估是否採用，建議在可存取內部狀態的同一模型上，比較提示詞方法與 LSP，分別記錄取樣次數、迭代次數、任務分數與運算成本。這是建議的驗證方式，並非素材中已完成的測試。
title_zh: CMU 用潛在空間程式控制生成模型
tldr: LSP 讓 LLM 修改生成時的內部狀態，但需要模型內部存取權限。
evidence:
- claim: 研究團隊回報，使用 LSP 後，開放權重模型 MiniMax-H3 在 Physics-IQ Verified 的分數由 39.8% 升至 64.9%。不過，這項結果與既有方法的比較條件不同，不能只看分數判斷成本效益。
  excerpt: On Physics-IQ Verified , the research team report that open-weight MiniMax-H3
    rises from 39.8% to 64.9%.
- claim: 報導以 Tony Hawk 的滑板 900 度旋轉片段為例：Astra 先移動背景特徵，產生 32 度環繞與 1.5 倍縮放效果，再引導注意力（attention），讓背光與旋轉同步。最後的修補只修改
    154,560 個潛在位置中的 290 個。
  excerpt: ''
- claim: 研究團隊回報，MiniMax-H3 在 Physics-IQ Verified 從 39.8% 升至 64.9%，換算增加 25.1 個百分點（64.9
    − 39.8）。報導中的 LSP 數值使用 Astra 6.3，且結果由研究團隊自行回報。
  excerpt: On Physics-IQ Verified , the research team report that open-weight MiniMax-H3
    rises from 39.8% to 64.9%.
- claim: LSP 需要讀取與修改內部狀態，因此不適用於只回傳最終輸出的封閉 API。報導也指出，截至 2026 年 12 月 31 日查詢時，公開排行榜尚未列出
    LSP 分數；排行榜確認的基礎模型分數為 39.79%。
  excerpt: It does confirm the base model at 39.79%.
model: gpt-6.1-terra
generated_at: '2026-12-31T22:46:33.457827'
score: 90
---

📌 CMU 用潛在空間程式控制生成模型

TL;DR：LSP 讓 LLM 修改生成時的內部狀態，但需要模型內部存取權限。

🎣 模型權重不變，也能改變生成結果？CMU 研究團隊提出的潛在空間程式設計（Latent Space Programming，LSP），讓 LLM 撰寫程式，在生成過程中調整模型狀態。

研究團隊回報，使用 LSP 後，開放權重模型 MiniMax-H3 在 Physics-IQ Verified 的分數由 39.8% 升至 64.9%。不過，這項結果與既有方法的比較條件不同，不能只看分數判斷成本效益。

🧩 **LLM 反覆修改程式，模型權重保持凍結**

LSP 是一種不需訓練的方法。它需要兩個元件：一個負責寫程式的 LLM，以及一個內部狀態可讀取、可修改的預訓練模型。

操作流程是：

1. LLM 撰寫用來調整生成模型隱藏狀態的程式。
2. 執行程式並檢查輸出。
3. LLM 依據結果修改程式，再次執行。

報導指出，Sol 6.2 與 Astra 6.3 都曾為同一個權重凍結的 MiniMax-H3 撰寫程式，最多迭代 5 次。與透過提示詞引導模型的做法不同，LSP 的介入點是生成過程中的內部狀態。

🧩 **影片範例同時調整背景、注意力與局部狀態**

報導以 Tony Hawk 的滑板 900 度旋轉片段為例：Astra 先移動背景特徵，產生 32 度環繞與 1.5 倍縮放效果，再引導注意力（attention），讓背光與旋轉同步。最後的修補只修改 154,560 個潛在位置中的 290 個。

對於較長的影片，LLM 也會保留場景紀錄，例如棋局位置；報導中的示範最長達一分鐘。

📊 **Physics-IQ 分數提升，但採用不同測試流程**

研究團隊回報，MiniMax-H3 在 Physics-IQ Verified 從 39.8% 升至 64.9%，換算增加 25.1 個百分點（64.9 − 39.8）。報導中的 LSP 數值使用 Astra 6.3，且結果由研究團隊自行回報。

報導指出，先前最佳方法使用 LLM 撰寫的提示詞，並從 8 個樣本中選最佳結果；LSP 則採用 LLM 反覆修改程式。兩種流程不同，而且報導未提供雙方的運算成本。

💡 **LSP 是控制層，不是另一個完整生成模型**

LSP 的重點是在既有模型上增加控制能力，而非重新訓練模型。如果團隊已能讀寫預訓練模型的內部狀態，這種方式值得評估；但即使權重凍結，反覆執行與修改仍可能帶來成本，實際代價尚待測量。

⚠️ **僅回傳最終輸出的封閉 API 無法套用**

LSP 需要讀取與修改內部狀態，因此不適用於只回傳最終輸出的封閉 API。報導也指出，截至 2026 年 12 月 31 日查詢時，公開排行榜尚未列出 LSP 分數；排行榜確認的基礎模型分數為 39.79%。

研究團隊將同一概念套用至另外五個領域，結果有好有壞；素材未提供足夠細節，無法判斷各領域的提升幅度或適用條件。

🎯 **建議控制取樣與迭代成本後再比較**

若要評估是否採用，建議在可存取內部狀態的同一模型上，比較提示詞方法與 LSP，分別記錄取樣次數、迭代次數、任務分數與運算成本。這是建議的驗證方式，並非素材中已完成的測試。

🔗 **來源**
- 標題：CMU’s Latent Space Programming Lifts MiniMax-H3 to 64.9% on Physics-IQ
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/31/cmu-latent-space-programming-minimax-h3/

#LatentSpaceProgramming #LLM #GenerativeAI #MiniMaxH3 #PhysicsIQ #VideoGeneration #LatentSpace #Attention #ModelControl #CMU
