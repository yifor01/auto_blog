---
title: 'Dynamic short convolutions: a new primitive for transformers'
source: IBM Research
url: https://research.ibm.com/blog/dynamic-short-convolutions-a-new-primitive-for-transformers?utm_medium=rss&utm_source=rss
model: gpt-6.1-terra
generated_at: '2026-12-08T05:58:06.425250'
score: 86
---

📌 IBM 動態短卷積強化局部組合

TL;DR：IBM 用動態短卷積改善局部表示，實驗顯示可減少達到相同損失所需的訓練運算量。

🎣 「the old can opener」與「the old can swim」的前三個字相同，組合方式卻不同。語言模型要如何根據後續詞彙，調整對鄰近 token 的理解？

IBM 探討的做法，是讓 transformer 在每個位置動態決定短卷積的濾波器，而不是對所有位置使用同一組規則。

🧩 **讓每個 token 決定如何組合鄰近資訊**

短卷積適合處理局部資訊，但靜態短卷積會在每個位置使用相同濾波器，混合鄰近 token 的方式不隨輸入改變。

動態短卷積（dynamic short convolution）則從目前 token 的隱藏狀態產生濾波器，再用它組合自身與鄰近 token 的資訊。以關聯回憶任務為例，資料處理流程可概括為：

1. 根據目前 token 的隱藏狀態產生濾波器。
2. 用濾波器組合鄰近 token，形成局部表示。
3. 由注意力機制（attention）利用該表示，從上下文中擷取對應的值。

為降低產生濾波器的成本，研究使用低秩瓶頸（low-rank bottleneck），或讓多個通道共用動態濾波器。主要設定的非嵌入層參數量約增加 3%。

📊 **動態卷積在變長鍵值任務達約 98% 準確率**

研究設計了一項關聯回憶（associative recall）任務：模型先看到一串鍵值配對，再根據查詢鍵找出對應的值。鍵的長度不固定，一個鍵也可能是另一個鍵的後綴。

在模型維度為 16、單層單注意力頭的設定下，五個隨機種子結果的中位數為：

| 局部組合方式 | 準確率 |
|---|---:|
| 無卷積 | 約 15% |
| 靜態短卷積 | 約 69% |
| 動態短卷積 | 約 98% |

這項任務顯示，動態卷積可協助模型從多個 token 組合鍵的表示，再交由注意力機制擷取對應的值。

📊 **擴展至 2B 模型，達相同損失所需 FLOPs 降低**

研究在 Nemotron-CC 上訓練 150M 至 2B 參數的 transformer，使用 lm-engine 與 Granite-4 tokenizer。根據擬合出的縮放定律（scaling laws），與標準 transformer 達到相同語言模型損失相比：

- 將動態卷積用於查詢、鍵與值（QKV），所需訓練 FLOPs 約減少 25%，相當於 1.33 倍運算優勢。
- 將動態卷積放在每個線性層之後，所需訓練 FLOPs 約減少 37%，相當於 1.60 倍運算優勢。

在 2B 規模、以 100B tokens 訓練的比較中，動態卷積在下列指標均優於參數量相近的靜態卷積與加寬前饋網路（FFN）基準：

| 模型 | 參數量 | Nemotron-CC PPL ↓ | LAMBADA PPL ↓ | Wikitext PPL ↓ | 零樣本平均 ↑ |
|---|---:|---:|---:|---:|---:|
| 加寬 FFN | 1.87B | 11.67 | 18.49 | 15.72 | 58.23 |
| 靜態卷積，參數量匹配 | 1.88B | 11.44 | 15.61 | 15.33 | 58.97 |
| 動態卷積，QKV | 1.88B | 11.24 | 15.43 | 14.98 | 59.70 |
| 動態卷積，所有線性層 | 1.88B | 10.95 | 12.51 | 14.43 | 60.70 |

PPL 是困惑度（perplexity），越低越好；零樣本平均則取自 11 項任務。

💡 **核心實作以降低記憶體流量為重點**

動態短卷積的瓶頸主要來自記憶體流量，而非運算。研究因此撰寫注重輸入／輸出效率的 Triton 核心：每個輸入只讀取一次、每個輸出只寫入一次；低秩版本直接在晶片上產生濾波器，不將其完整寫入全域記憶體。

在 H100 上，這些核心比最佳 torch.compile 基準快 1.8 至 3.9 倍。端到端訓練方面，主要設定的吞吐量與基準相差約 8% 以內；同時，縮放定律估計其達到相同損失所需的訓練 FLOPs 約減少 25%。

研究也指出，在 Mamba-2 和 Gated DeltaNet 中，以動態卷積取代內建的靜態卷積可降低困惑度；在使用混合專家（MoE）等架構選擇的 transformer 中，也觀察到改善。

⚠️ **運算優勢來自擬合，核心速度則測於 H100**

25% 與 37% 的訓練 FLOPs 降幅來自研究的縮放定律擬合；核心速度數據則是特定 H100 測試設定下的結果。兩者分別描述達到相同損失所需的運算量，以及核心執行速度，不宜直接視為相同指標。

🎯 **實務啟示：同時評估模型品質與實際吞吐量**

對訓練序列模型的工程師而言，動態短卷積提供了一種加入輸入相依局部組合能力的方式。評估時應同時比較參數增加量、目標損失所需 FLOPs 與端到端吞吐量，而不只看核心速度。IBM 表示其 Triton 核心已開源。

🔗 **來源**
- 標題：Dynamic short convolutions: a new primitive for transformers
- 作者／機構：IBM
- 連結：https://research.ibm.com/blog/dynamic-short-convolutions-a-new-primitive-for-transformers?utm_medium=rss&utm_source=rss

#IBM #Transformers #DynamicConvolution #ShortConvolution #LanguageModeling #Attention #ScalingLaws #Triton #TrainingEfficiency #SequenceModels
