---
title: Introducing MiniMax M4
source: Hacker News
url: https://github.com/MiniMax-AI/MiniMax-M4
model: gpt-6.1-terra
generated_at: '2026-12-03T19:09:03.061674'
score: 105
---

📌 MiniMax M4：稀疏注意力支撐長上下文

TL;DR：M4 結合多模態 MoE 與 SSD 快取，權重預計釋出。

🎣 一個總參數達 2.74T、支援 1M token 上下文的模型，要如何面對推論時的記憶體容量限制？MiniMax M4 的答案之一，是讓 KV 快取能直接卸載至 SSD。不過，目前專案表示權重即將釋出，尚未提供下載。

🧩 **每個 token 啟用 66B 參數**

MiniMax M4 是原生多模態的專家混合（Mixture-of-Experts，MoE）模型，總參數量為 2.74T，每個 token 啟用 66B 參數，上下文視窗為 1M token。

專案指出，M4 透過模型與系統的共同設計，提升運算效率，並擴大可使用的加速器範圍。其硬體感知模型設計旨在讓訓練與推論工作負載逼近硬體功耗上限，以達到高運算利用率。

🧩 **稀疏注意力搭配 SSD 卸載 KV 快取**

為了緩解不同硬體上的高頻寬記憶體（HBM）容量限制，M4 結合兩項設計：

- **MiniMax Sparse Attention 2（MSA2）**：專案提出的稀疏注意力機制。
- **MFlashKV**：讓執行時的 KV 快取能直接卸載到 SSD。

專案宣稱，這種卸載方式不會損害延遲。素材未進一步說明 MSA2 的實作方式或延遲測試數據。

🧩 **先平行訓練專門模型，再整合能力**

M4 採用「先橫向擴展、再整合」的策略，擴大強化學習（RL）的運算規模：

1. 跨多個叢集橫向擴展，並與領域專家合作，平行訓練專門模型。
2. 透過多教師 on-policy 蒸餾（multi-teacher on-policy distillation，MOPD），將這些模型的能力整合至單一模型。

📊 **專案宣稱長程程式開發與代理任務表現具競爭力**

專案表示，評估結果顯示 M4 在長程程式開發與代理任務上具有競爭力。推論效率方面，專案宣稱 M4 在 Ascend 950DT 上的吞吐量更高、延遲更低，優於多個在 GB300 上執行、規模較小的開放權重模型。

這項比較涉及不同硬體；素材未提供具體測試數據或評估設定，因此無法進一步判斷各因素對結果的影響。

🎯 **部署評估仍須等待權重與測試細節**

對關注長上下文部署的工程師而言，M4 值得觀察的設計是透過 MSA2 與 MFlashKV 處理 KV 快取的容量壓力。但專案目前僅表示權重即將釋出，素材也未提供安裝與使用方式；實際部署效果仍有待後續驗證。

🔗 **來源**
- 標題：Introducing MiniMax M4
- 作者／機構：cmrdporcupine
- 連結：https://github.com/MiniMax-AI/MiniMax-M4

#MiniMaxM4 #MultimodalAI #MixtureOfExperts #LongContext #SparseAttention #KVCache #InferenceEfficiency #ReinforcementLearning #KnowledgeDistillation #OpenWeightModels
