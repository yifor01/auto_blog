---
title: 'Introducing Olmicro: Small, efficient hybrid models built in the open'
source: HuggingFace Blog
url: https://huggingface.co/blog/allenai/olmicro
model: gpt-6.1-terra
generated_at: '2026-12-01T07:56:41.435031'
score: 101
---

📌 Olmicro 開放小型混合模型

TL;DR：Olmicro 開放五種模型及訓練資源，支援有限算力下的研究。

🎣 小型語言模型不必只用來測試簡單任務。Olmicro 的最小模型僅有 275M 參數，作者表示它已能處理部分數學與程式題目；最大的 2.7B 模型則支援長達 64K tokens 的上下文。

這個模型系列的重點不只在大小：五種模型共用訓練配方，並開放中間檢查點、資料與程式碼，方便研究者比較不同規模下的模型行為。

🤔 **用一致配方研究不同模型規模**

Olmicro 是一組開放的基礎語言模型，包含 275M、450M、810M、1.4B 和 2.7B 五種參數規模，目標是讓研究者與開發者能以相對有限的運算資源研究、調整模型。

作者指出，模型系列若在不同規模下採用一致的訓練配方，就能提供較受控的方式，研究模型如何學習。Olmicro 延續這種做法，並採用較新的混合架構。

🧩 **四層循環架構搭配一層完整注意力**

Olmicro 建立在 Olmo Hybrid 架構之上，重複使用以下區塊：

1. 四層循環式 Gated DeltaNet，維持固定大小的歷史 token 狀態。
2. 一層完整注意力（full attention），讓 token 能直接關注先前的 token。

因此，只有五分之一的層需要隨上下文長度增長的 key-value（KV）快取。模型也不使用位置編碼（positional encoding）；提供的內容未完整說明這項設計的原因。

作者估計，在 65,536 tokens 下，Olmicro 2.7B 的**上下文記憶體**需求為 1.55 GiB，對照的同等全注意力模型為 7.50 GiB。這是上下文記憶體的比較，不代表整體執行記憶體需求。

🧩 **三階段訓練與 1,707 個中間檢查點**

五種模型使用相同的三階段配方：

1. **預訓練**：依模型大小使用 4,230 億至 5.07 兆 tokens。
2. **中期訓練（mid-training）**：加入 1,000 億個經篩選的 tokens。
3. **長上下文擴展**：再加入 1,000 億 tokens，將上下文長度擴展至 64K tokens。

作者表示，275M 模型的預訓練在一個配備八張 NVIDIA B300 GPU 的節點上約需一天；2.7B 模型的訓練在 16 個同類節點上約需一週。

五種模型在三階段共開放 **1,707 個中間檢查點**。通常每 1,000 個訓練步驟儲存一次；小於 2.7B 的模型在長上下文擴展階段則每 5,000 步儲存一次。這些檢查點可用來研究能力何時出現、恢復訓練，或從相同起點比較訓練方法。

📊 **2.7B 模型以較少 tokens 達到相近評分**

作者以涵蓋選擇題、閱讀理解、數學與程式等任務的 OlmoBaseEval，將 Olmicro 與其他開放基礎模型比較：

| 模型 | 五個任務群平均分數 | 訓練 tokens |
|---|---:|---:|
| Olmicro 2.7B | 56.5 | 5.27 兆 |
| SmolLM3 3B | 56.7 | 11.2 兆 |

在這項比較中，Olmicro 2.7B 使用不到一半的訓練 tokens，取得接近的平均分數。作者也指出，Olmicro 在閱讀理解與問答表現突出，但在數學和程式任務上，仍落後部分更著重這些領域訓練的基礎模型。

長上下文方面，在比較模型共同支援的 32,768 tokens 長度下，Olmicro 在 HELMET 與 RULER 評估中勝過多數相近規模的基礎模型。不過，作者也指出，部分較新的混合或滑動視窗模型，在相近或更低的記憶體成本下，取得更高的整體長上下文分數。

💡 **小模型可用於觀察能力出現與規模變化**

作者表示，275M 模型在選擇題上的表現已明顯高於隨機猜測，也能解決部分數學與程式題目。後訓練實驗則顯示，即使是最小的 Olmicro 模型，也能以相對少量的額外運算，大幅改善數學推理能力。

此外，作者用四個較小模型的結果擬合趨勢線，對 2.7B 模型在 OlmoBaseEval 上的分數預測，誤差在 0.3 分以內。這是該系列與評估設定下的結果，可作為小規模實驗的一個參考。

🎯 **實務啟示：從小規模實驗追蹤訓練過程**

若要研究模型能力如何隨訓練與規模變化，Olmicro 的價值在於五種模型共用配方，且提供中間檢查點、訓練資料、程式碼與評估結果。對長文件工作而言，其混合架構也提供了一個降低上下文記憶體需求的設計選項。

選用時仍應依任務檢視評估結果：長上下文的記憶體優勢不代表所有任務都領先，而完整訓練所需的 GPU 資源也需納入考量。

🔗 **來源**
- 標題：Introducing Olmicro: Small, efficient hybrid models built in the open
- 作者／機構：Kyle Wiggers／HuggingFace
- 連結：https://huggingface.co/blog/allenai/olmicro

#Olmicro #LanguageModels #OpenModels #HybridArchitecture #GatedDeltaNet #Attention #LongContext #ModelTraining #ModelEvaluation #MachineLearning
