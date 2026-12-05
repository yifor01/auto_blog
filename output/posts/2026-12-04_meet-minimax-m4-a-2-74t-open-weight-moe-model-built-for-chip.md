---
title: 'Meet MiniMax M4: A 2.74T Open-Weight MoE Model Built for Chip Limits'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/03/minimax-m4-open-weight-2-74t-moe-model/
model: gpt-6.1-terra
generated_at: '2026-12-05T00:10:02.206572'
score: 107
---

📌 MiniMax M4：用稀疏注意力減輕記憶體壓力

TL;DR：M4 結合稀疏注意力與 SSD 預取，針對有限 HBM 的長上下文推論而設計。

🎣 長上下文不只考驗模型能理解多少內容，也考驗加速器能為每個請求保留多少記憶體。當代理工作階段持續變長，鍵值快取（KV cache）也會跟著成長。

MiniMax M4 的切入點，是讓注意力只處理選出的上下文區塊，並提早從 SSD 讀取所需資料，以減輕高頻寬記憶體（HBM）的壓力。

🤔 **2.74 兆參數模型，每個 token 啟用 660 億參數**

M4 是原生多模態、開放權重的混合專家（Mixture-of-Experts，MoE）模型，總參數量為 2.74 兆，支援 100 萬 token 上下文。

模型共有 68 層、隱藏層維度為 7,168；前 4 層是稠密層。每個 MoE 層包含 384 個路由專家，採用 top-4 路由，另有 1 個共享專家。

🧩 **先挑選上下文區塊，再計算精確注意力**

M4 的每個注意力層都使用 MiniMax Sparse Attention 2（MSA2）。處理流程如下：

1. 輕量索引分支以每 16 個 token 為一個區塊，對上下文評分。
2. 索引分支選出 128 個區塊，也就是每個查詢最多處理 2,048 個 token。
3. 主分支只對選出的 token 計算精確 softmax attention。

主分支使用 128 個查詢頭，共享一個維度為 256 的鍵值頭。MiniMax 表示，這使每個 token 的 KV 記憶體用量降為原版 MSA 的四分之一。

🧩 **提前兩層選塊，讓 SSD 讀取與計算重疊**

MSA2 的索引器會提前兩層運作，這項預判支撐了 MFlashKV：

- 完整工作階段歷史儲存在本機或遠端 SSD。
- HBM 保留壓縮索引與熱門區塊。
- 因為系統提前知道選中的區塊，SSD 讀取可以與計算重疊。

路由專家則透過量化感知訓練（quantization-aware training）使用區塊縮放 FP4；訓練、rollout 與部署共用同一套方案。

🧩 **訓練從 24K 序列逐步延伸至 100 萬 token**

M4 在預訓練階段就從頭使用稀疏注意力，序列長度為 24K。中期訓練先將上下文延伸至 192K，接著擴展至 100 萬 token。

後訓練則跨叢集平行訓練 28 個領域專精的強化學習（reinforcement learning，RL）專家，再以多教師同策略蒸餾（multi-teacher on-policy distillation，MOPD）合併為單一模型。報導指出，中期訓練與 RL 分別使用相當於預訓練運算量的 20% 與 21%。

📊 **MiniMax 主打部署吞吐量，任務評分則有差距**

MiniMax 宣稱，在 Huawei Ascend 950DT 上，M4 在每位使用者每秒 100 token 的條件下，達到每顆晶片每秒 1,589 token，與使用 GB300 部署的同類模型相當。報導指出，950DT 的 HBM 容量為 GB300 的 0.50 倍，FP4 峰值為 0.13 倍；GB200／GB300 基準來自 SemiAnalysis InferenceX。

基準分數由 MiniMax 自行回報，使用最高推理強度（max）：

| 測試 | M4 | 對照模型 |
|---|---:|---:|
| SWE-Marathon v1.2 | 44.0 | Claude Fable 5.2：73.3 |
| Terminal Bench 4.1 | 56.6 | Kimi K3.1 Pro：68.2 |

M4 提供 low、medium、high、xhigh、max 五種推理強度。MiniMax 表示，在內部 Code++ 測試中，從 low 調至 max 可增加 18.3 分，輸出 token 數則變為 1.5 倍。

⚠️ **開放權重不代表已有自架硬體門檻**

報導未提供自行部署所需的最低 VRAM 或 GPU 數量，因此目前無法據此判斷特定硬體配置是否足以運行 M4。公開模型也降低了網路安全相關能力，另有提供給經審核機構的 Cyber 版本。

🎯 **評估時同時看記憶體、吞吐量與任務需求**

對需要長上下文的工程師而言，M4 值得關注的設計是「稀疏選塊 → 提前預取 → SSD 與 HBM 分層儲存」。評估部署時，仍應區分 MiniMax 自行回報的吞吐量與任務分數，並留意目前缺少自架最低硬體規格。

若使用 MiniMax API，模型 ID 為 `MiniMax-M4`；每 100 萬 token 的價格為輸入 0.80 美元、輸出 3.10 美元、快取讀取 0.05 美元。

🔗 **來源**
- 標題：Meet MiniMax M4: A 2.74T Open-Weight MoE Model Built for Chip Limits
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/03/minimax-m4-open-weight-2-74t-moe-model/

#MiniMax #MoE #OpenWeights #MultimodalAI #SparseAttention #KVCache #LongContext #ModelServing #Quantization #HBM
