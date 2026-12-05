---
title: 'CoRe: Jointly Learning Contextual Representations for Understanding and Generation'
source: Apple ML
url: https://machinelearning.apple.com/research/core-contextual-representations
model: gpt-6.1-terra
generated_at: '2026-12-05T23:21:17.126926'
score: 97
---

📌 Apple CoRe：讓理解與生成共用表徵

TL;DR：CoRe 聯合學習理解與生成表徵，為多模態模型提供另一種設計方向。

🎣 **理解影像與生成影像，需要分開的表徵嗎？**

CoRe 的研究結果指出，兩者不一定要分開：理解能讓表徵具有語意組織，生成則促使表徵保留更多資訊。

🧩 **影像與文字各有一個表徵，同時服務理解與生成**

CoRe 從頭訓練影像與文字的脈絡表徵（contextual representation）。每個模態各有一個表徵，而非兩者共用單一表徵；每個表徵都同時用於：

- **理解**：讀取表徵以執行理解任務。
- **跨模態生成**：作為另一個模態生成時的條件。
- **自身生成**：從高斯雜訊出發，透過連續流（continuous flow）在該模態的表徵空間中生成。

因此，模型可進行文字生成影像與影像生成文字。推論時，CoRe 不需要預訓練的語言模型、文字編碼器或變分自編碼器（VAE）。

📊 **同資料與架構下，聯合學習改善雙向生成**

CoRe 有 3.83 億個參數，使用 CC12M 訓練。摘要報告的主要結果包括：

- **整體理解**：表現與使用相同資料、僅進行對比式學習的基準模型相當。
- **影像生成**：在 COCO-30K 上的 FID 為 10.10，作者指出可與規模大得多、使用預訓練元件的生成模型相比。
- **雙向生成**：在資料與架構相同的控制比較中，CoRe 優於先以理解任務訓練、再凍結表徵的做法。
- **提示遵循**：相較於在未受理解任務塑造的空間中生成，CoRe 更能遵循提示。

💡 **生成也能讓理解表徵保留更多資訊**

研究者以注意力式分割探測器（attentive segmentation probe）、單目深度任務及凍結的語言模型讀取表徵時，CoRe 超越了僅進行對比式學習的基準模型。作者據此指出，生成使表徵保留了更多資訊，而較強的讀取方式能取用這些資訊。

由於生成直接發生在理解表徵中，使用真實影像的凍結探測器可以讀取並引導生成過程的中間狀態；模型也能在不額外訓練的情況下排序自己產生的樣本。影像與文字的連續流則都能蒸餾至少數步驟。

🎯 **評估多模態架構時，可同時檢查理解與生成**

CoRe 提供了一個值得評估的設計方向：讓理解與生成共同塑造各模態的表徵，而不是先訓練理解表徵後再將其凍結。實作或比較類似架構時，可以分別檢查雙向生成、提示遵循，以及不同讀取方式能從表徵取得哪些資訊。

🔗 **來源**
- 標題：CoRe: Jointly Learning Contextual Representations for Understanding and Generation
- 作者／機構：Hangke Sui、Chang Li、Yuyan Li、Mohammad Haris Baig、Daniel Ulbricht
- 連結：https://machinelearning.apple.com/research/core-contextual-representations

#CoRe #MultimodalAI #ComputerVision #RepresentationLearning #ImageGeneration #TextGeneration #ContinuousFlows #ContrastiveLearning #ModelDistillation #AppleML
