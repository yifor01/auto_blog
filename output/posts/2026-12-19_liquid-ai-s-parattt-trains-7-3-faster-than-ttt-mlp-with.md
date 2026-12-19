---
title: Liquid AI’s ParaTTT Trains 7.3× Faster Than TTT-MLP With Stronger Recall
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/19/liquid-ai-parattt-parallel-test-time-training/
evidence_grade: A
insights:
  facts: 部分擷取任務領先，長上下文結果則不一致 Liquid AI 在 SlimPajama 上訓練所有模型：340M 模型使用 15.7B tokens，1.3B
    模型使用 100B tokens。報導指出，各基準模型共用訓練配方、資料順序與隨機種子。 SWDE 測試網頁欄位擷取，FDA 測試美國食品藥物管理局文件的資訊擷取。摘要提供的結果如下：
    | 模型大小與任務 | ParaTTT | Gated DeltaNet | 其他比較 | |---|---:|---:|---:| | 340M SWDE
    | 41.9% | 32.5% | 未提供 | | 340M FDA | 20.3% | 17.8% | 未提供 | | 1.3B SWDE | 62.8%
    | 59.0% | Mamba-2：56.
  analysis: 並行近似換取訓練機會，生成仍逐 token 更新 ParaTTT 的設計重點，是在訓練與提示詞處理時用有限輪數近似整段更新軌跡，同時在生成階段保留逐
    token 的精確更新。若團隊的需求包含文件資訊擷取，現有結果提供了評估 ParaTTT 的理由；但是否值得採用，仍取決於自身工作負載中的訓練與推論成本。
    專案建立在 Flash Linear Attention 上，包含層實作、Triton 核心、340M 與 1.3B 設定、可選的滑動視窗注意力（sliding-window
    attention）分支，以及訓練腳本。下載專案後，可執行 `pip install -e .` 安裝。 報導另稱，加入 2,048-token 滑動視窗後，340M
    模型的 SWDE 分數達 59.8%。
  limitations: 速度倍率缺少條件，測試通過也不等於效能保證 報導標題的 7.3 倍速度宣稱以 TTT-MLP 為對照，但摘要未提供模型大小、硬體、工作負載或其他測試條件，因此無法判斷倍率適用的範圍。摘要雖提到團隊報告三項速度結果，也未列出其餘結果的具體內容。
    README 回報在 AMD Instinct MI325X、ROCm 7.1 環境下 101 項測試全數通過；這能說明該環境下的測試結果，不能取代速度比較，也不能保證其他環境的表現。現有資料同樣不足以判斷更大模型規模下的效果。
  validation: 建議在相同條件下分開比較訓練與生成 實務評估可先固定模型大小、資料、硬體與輸入長度，比較 ParaTTT 和 TTT-MLP 的訓練速度；再分別量測提示詞處理與逐
    token 生成。若關注資訊擷取，建議同時記錄任務分數，並將有無滑動視窗列為獨立配置。 決策時應一起檢視速度、任務表現與所需資源，避免只憑單一倍率或單一分數選型。以上是建議的驗證方式，並非已完成的測試。
title_zh: Liquid AI 並行化非線性記憶更新
tldr: ParaTTT 並行訓練非線性記憶，改善部分擷取任務表現，但速度條件仍待確認。
evidence:
- claim: Liquid AI 的 ParaTTT 嘗試以固定點迭代並行化這個過程。報導標題宣稱它的訓練速度比 TTT-MLP 快 7.3 倍，但所提供的摘要沒有交代這項速度比較的測試條件。
  excerpt: ''
- claim: Liquid AI 在 SlimPajama 上訓練所有模型：340M 模型使用 15.7B tokens，1.3B 模型使用 100B tokens。報導指出，各基準模型共用訓練配方、資料順序與隨機種子。
  excerpt: 'Liquid AI trained all models on SlimPajama : 15.7B tokens at 340M and
    100B tokens at 1.3B.'
- claim: '| 340M SWDE | 41.9% | 32.5% | 未提供 |'
  excerpt: ''
- claim: '| 340M FDA | 20.3% | 17.8% | 未提供 |'
  excerpt: ''
- claim: '| 1.3B SWDE | 62.8% | 59.0% | Mamba-2：56.7% |'
  excerpt: At 1.3B, ParaTTT reached 62.8% on SWDE vs 59.0% for Gated DeltaNet and
    56.7% for Mamba-2 .
- claim: '| 32K needle-in-a-haystack，340M | 16.0 | 9.3 | 未提供 |'
  excerpt: On 32K needle-in-a-haystack, ParaTTT led at 340M (16.0 vs 9.3 for Gated
    DeltaNet).
- claim: '| 32K needle-in-a-haystack，1.3B | 14.7 | 17.5 | 未提供 |'
  excerpt: ''
- claim: 在 32K 長上下文測試中，ParaTTT 在 340M 領先 Gated DeltaNet，在 1.3B 則落後。摘要未說明表中該測試分數的單位或詳細評分方式。
  excerpt: ''
- claim: ParaTTT 的 LAMBADA 困惑度（perplexity）在兩種模型大小下均為比較組中最低：340M 為 26.93，1.3B 為 9.00。摘要未提供其他模型的對應數值。
  excerpt: 'Liquid AI trained all models on SlimPajama : 15.7B tokens at 340M and
    100B tokens at 1.3B.'
- claim: 專案建立在 Flash Linear Attention 上，包含層實作、Triton 核心、340M 與 1.3B 設定、可選的滑動視窗注意力（sliding-window
    attention）分支，以及訓練腳本。下載專案後，可執行 `pip install -e .` 安裝。
  excerpt: 'Liquid AI trained all models on SlimPajama : 15.7B tokens at 340M and
    100B tokens at 1.3B.'
- claim: 報導另稱，加入 2,048-token 滑動視窗後，340M 模型的 SWDE 分數達 59.8%。這是額外配置的結果，不應直接當作純 ParaTTT
    層的單獨貢獻。
  excerpt: Adding a 2,048-token sliding window lifted 340M SWDE to 59.8%.
- claim: 報導標題的 7.3 倍速度宣稱以 TTT-MLP 為對照，但摘要未提供模型大小、硬體、工作負載或其他測試條件，因此無法判斷倍率適用的範圍。摘要雖提到團隊報告三項速度結果，也未列出其餘結果的具體內容。
  excerpt: ''
- claim: README 回報在 AMD Instinct MI325X、ROCm 7.1 環境下 101 項測試全數通過；這能說明該環境下的測試結果，不能取代速度比較，也不能保證其他環境的表現。現有資料同樣不足以判斷更大模型規模下的效果。
  excerpt: The README reports all 101 tests passing on an AMD Instinct MI325X with
    ROCm 7.1.
model: gpt-6.1-terra
generated_at: '2026-12-19T20:25:06.121078'
score: 107
---

📌 Liquid AI 並行化非線性記憶更新

TL;DR：ParaTTT 並行訓練非線性記憶，改善部分擷取任務表現，但速度條件仍待確認。

🎣 **記憶更有表達力，訓練卻可能更慢**

循環式語言模型面臨一項取捨：表達能力較強的記憶可能更擅長回憶資訊，但逐 token 更新記憶會形成序列相依，拖慢訓練。

Liquid AI 的 ParaTTT 嘗試以固定點迭代並行化這個過程。報導標題宣稱它的訓練速度比 TTT-MLP 快 7.3 倍，但所提供的摘要沒有交代這項速度比較的測試條件。

🧩 **先猜測整段更新軌跡，再反覆修正**

測試時訓練（test-time training，TTT）層將上下文儲存在小型神經網路的權重中；每個 token 到達時，權重都透過梯度下降更新，推論期間也一樣。

ParaTTT 使用兩層多層感知器（MLP）作為記憶，其隱藏層寬度等於注意力頭維度，為 128。專案說明指出，若改用線性記憶，該層會退化為 Gated DeltaNet。

精確的 TTT 更新有序列相依：每個 token 的梯度需要前面所有更新留下的權重。TTT-MLP 以區塊更新處理這個問題；根據報導引用的研究，它比按區塊並行的線性層慢數倍，且只能近似精確遞迴。

ParaTTT 的做法則是：

1. 一次猜測整段記憶更新軌跡。
2. 反覆修正軌跡；每輪執行三次按區塊並行的運算。
3. 將逐 token 的精確遞迴視為迭代的固定點。

訓練與提示詞處理使用兩輪修正；生成時則每個 token 執行一次精確記憶更新。作者證明，在滿足收縮條件時，兩層變體具有幾何收斂性；這不代表所有設定都無條件收斂。

📊 **部分擷取任務領先，長上下文結果則不一致**

Liquid AI 在 SlimPajama 上訓練所有模型：340M 模型使用 15.7B tokens，1.3B 模型使用 100B tokens。報導指出，各基準模型共用訓練配方、資料順序與隨機種子。

SWDE 測試網頁欄位擷取，FDA 測試美國食品藥物管理局文件的資訊擷取。摘要提供的結果如下：

| 模型大小與任務 | ParaTTT | Gated DeltaNet | 其他比較 |
|---|---:|---:|---:|
| 340M SWDE | 41.9% | 32.5% | 未提供 |
| 340M FDA | 20.3% | 17.8% | 未提供 |
| 1.3B SWDE | 62.8% | 59.0% | Mamba-2：56.7% |
| 32K needle-in-a-haystack，340M | 16.0 | 9.3 | 未提供 |
| 32K needle-in-a-haystack，1.3B | 14.7 | 17.5 | 未提供 |

在 32K 長上下文測試中，ParaTTT 在 340M 領先 Gated DeltaNet，在 1.3B 則落後。摘要未說明表中該測試分數的單位或詳細評分方式。

ParaTTT 的 LAMBADA 困惑度（perplexity）在兩種模型大小下均為比較組中最低：340M 為 26.93，1.3B 為 9.00。摘要未提供其他模型的對應數值。

💡 **並行近似換取訓練機會，生成仍逐 token 更新**

ParaTTT 的設計重點，是在訓練與提示詞處理時用有限輪數近似整段更新軌跡，同時在生成階段保留逐 token 的精確更新。若團隊的需求包含文件資訊擷取，現有結果提供了評估 ParaTTT 的理由；但是否值得採用，仍取決於自身工作負載中的訓練與推論成本。

專案建立在 Flash Linear Attention 上，包含層實作、Triton 核心、340M 與 1.3B 設定、可選的滑動視窗注意力（sliding-window attention）分支，以及訓練腳本。下載專案後，可執行 `pip install -e .` 安裝。

報導另稱，加入 2,048-token 滑動視窗後，340M 模型的 SWDE 分數達 59.8%。這是額外配置的結果，不應直接當作純 ParaTTT 層的單獨貢獻。

⚠️ **速度倍率缺少條件，測試通過也不等於效能保證**

報導標題的 7.3 倍速度宣稱以 TTT-MLP 為對照，但摘要未提供模型大小、硬體、工作負載或其他測試條件，因此無法判斷倍率適用的範圍。摘要雖提到團隊報告三項速度結果，也未列出其餘結果的具體內容。

README 回報在 AMD Instinct MI325X、ROCm 7.1 環境下 101 項測試全數通過；這能說明該環境下的測試結果，不能取代速度比較，也不能保證其他環境的表現。現有資料同樣不足以判斷更大模型規模下的效果。

🎯 **建議在相同條件下分開比較訓練與生成**

實務評估可先固定模型大小、資料、硬體與輸入長度，比較 ParaTTT 和 TTT-MLP 的訓練速度；再分別量測提示詞處理與逐 token 生成。若關注資訊擷取，建議同時記錄任務分數，並將有無滑動視窗列為獨立配置。

決策時應一起檢視速度、任務表現與所需資源，避免只憑單一倍率或單一分數選型。以上是建議的驗證方式，並非已完成的測試。

🔗 **來源**
- 標題：Liquid AI’s ParaTTT Trains 7.3× Faster Than TTT-MLP With Stronger Recall
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/19/liquid-ai-parattt-parallel-test-time-training/

#ParaTTT #TestTimeTraining #LiquidAI #LanguageModels #NeuralMemory #ParallelTraining #FixedPointIteration #LongContext #InformationExtraction #MachineLearning
