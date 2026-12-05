---
title: 'FastFrames: Video Generation at Interactive Latency'
source: Apple ML
url: https://machinelearning.apple.com/research/fastframes-video-generation
model: gpt-6.1-terra
generated_at: '2026-12-05T00:12:44.941230'
score: 97
---

📌 Apple FastFrames 降低影片生成延遲

TL;DR：FastFrames 以輕量元件降低影片生成延遲，支援即時互動。

🎣 影片生成的延遲，瓶頸不一定只在主要模型。Apple ML 的 FastFrames 研究發現，常被視為固定實作細節的解碼與快取更新，就佔了端到端推論延遲的一半以上。

🤔 **互動式影片生成需要跟上新輸入**

自回歸影片擴散模型（autoregressive video diffusion model）能根據新的觀察與輸入持續生成影格，因此適合用於互動式視覺體驗。不過，摘要指出，現有模型的速度可能比流暢互動所需的速度慢好幾個數量級。

🧩 **以輕量元件取代解碼與快取更新**

FastFrames 是一系列快速自回歸影片擴散模型。作者分析現有先進模型的推論流程後發現，變分自編碼器（variational autoencoder，VAE）解碼與鍵值快取（key-value cache，KV cache）更新等操作，合計佔了超過一半的端到端推論延遲。

研究因此重新檢視這些元件是否不可或缺，並以輕量替代方案取代。摘要未進一步說明替代方案的具體實作。

📊 **1.3B 模型以單張 GPU 達到每秒 28 次回應**

| 模型 | 硬體 | 每影格延遲 | 每秒回應數 |
|---|---|---:|---:|
| 1.3B | 單張 B200 GPU | 36 毫秒 | 28 |
| 14B | 8 張 B200 GPU 節點 | 45 毫秒 | 22 |

作者指出，1.3B 版本的生成品質可比擬一個速度近 8 倍較慢的先進模型；14B 版本則呈現顯著更好的視覺品質與真實感。摘要未列出品質評估指標或比較模型名稱。

🎯 **先量測完整流程，再判斷最佳化重點**

對影片生成系統而言，這項研究提醒工程師：分析延遲時，應把 VAE 解碼與 KV cache 更新等操作納入端到端量測，而不只關注主要模型。

作者展示了以相機與物理條件控制的即時影片生成應用。評估部署可行性時，也應注意摘要中的速度數據分別使用單張及 8 張 B200 GPU；研究頁面並提供影片、程式碼與模型權重。

🔗 **來源**
- 標題：FastFrames: Video Generation at Interactive Latency
- 作者／機構：Gene Chou、Guandao Yang、Fujun Luan、Lars Mescheder、Wei Dong、Stephan R. Richter、Vladlen Koltun
- 連結：https://machinelearning.apple.com/research/fastframes-video-generation

#FastFrames #VideoGeneration #VideoDiffusion #AutoregressiveModels #InteractiveAI #InferenceLatency #KVCache #VAE #ComputerVision #AppleML
