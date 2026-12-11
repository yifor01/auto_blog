---
title: 'Knack: Sample-Efficient On-the-Job Learning for Fixed-Option and Ranking Tasks'
source: Apple ML
url: https://machinelearning.apple.com/research/knack-sample-efficient-learning
model: gpt-6.1-terra
generated_at: '2026-12-11T08:48:58.799742'
score: 103
---

📌 Apple Knack：小模型邊服務邊學習

TL;DR：Knack 以線上教師標註訓練小模型，兼顧分類與排序效能。

🎣 **小模型不一定缺少任務能力**

小型語言模型若未經微調，表現通常落後大型模型，因此較少用於正式環境中的決策。Apple ML 的 Knack 提出另一種做法：讓小模型在處理輸入的同時，透過教師模型提供監督，逐步學會固定選項與排序任務。

🧩 **凍結特徵庫取回候選，再由教師非同步指導**

作者認為，模型參數量主要限制知識量，單次推論深度則限制多步推理；對分類、標記與重排序任務而言，小模型的預訓練特徵可能已足夠，只需要監督訊號。

Knack 以 Qwen3.5-0.8B 為基礎，處理流程包括：

1. 從凍結的第 7 層特徵庫取回 50 個候選。
2. 透過 contextualizer 對齊候選，再以單次推論排序全部 50 個候選。
3. 非同步教師依據輸入分布變化，選取部分輸入進行標註。
4. 利用教師標註，以 forward KL 訓練學生模型，並以列表式方法重新擬合取回頭。

整個線上學習過程不需要人工標籤。

📊 **19 項語言基準平均得分超過教師模型**

在 19 項語言基準測試中，Knack 的平均得分為 0.675，高於 27B 教師模型與 GLM-5.3-Flash 的 0.664。作者報告的吞吐量為每張 GPU 每秒 196 篇文件，速度快 69 倍。

前 200 次查詢就縮小了與教師模型之間 63% 的差距；相較 OCaTS 與 Cache & Distil，表現高出 0.099 至 0.131。

在另外 14 項重排序基準中，未修改的 Knack 使用 4B cross-encoder 教師模型時，平均得分如下：

| 候選來源 | Knack | Qwen3-Reranker-8B |
|---|---:|---:|
| BM25 | 0.572 | 0.589 |
| 混合式方法 | 0.616 | 0.650 |

Knack 在這組比較中的得分較低，但吞吐量為 Qwen3-Reranker-8B 的 9.1 倍。

🎯 **評估小模型時，同時衡量適應速度與吞吐量**

Knack 的結果顯示，對分類、標記與重排序任務，可以評估讓小模型透過教師訊號持續學習，而非只比較模型的初始表現。實務上也需要權衡準確度與吞吐量：重排序結果並非全面領先，但處理速度較快。

作者表示程式碼將會開源。

🔗 **來源**
- 標題：Knack: Sample-Efficient On-the-Job Learning for Fixed-Option and Ranking Tasks
- 作者／機構：Khalid Shaikh／Apple ML
- 連結：https://machinelearning.apple.com/research/knack-sample-efficient-learning

#Knack #SmallLanguageModels #OnlineLearning #KnowledgeDistillation #Ranking #Reranking #Classification #SampleEfficiency #MachineLearning #AppleML
