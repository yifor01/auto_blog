---
title: Measure GPU Compute Efficiency at Scale with NVIDIA Tensor Flop Utilization
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/measure-gpu-compute-efficiency-at-scale-with-nvidia-tensor-flop-utilization/
model: gpt-6.1-terra
generated_at: '2026-12-05T00:14:17.203288'
score: 91
---

📌 NVIDIA 用遙測衡量 GPU 計算效率

TL;DR：TFU 以 GPU 遙測近似 MFU，協助工程師大規模監控訓練效率。

🎣 GPU 的 Tensor Core 很忙，是否代表模型訓練效率就高？不一定：重新計算和補齊資料都會消耗運算資源，卻未必提高模型吞吐量。

NVIDIA 提出的 Tensor Flop Utilization（TFU）改用 GPU 遙測資料估算運算效率，減少逐一推導模型 FLOPs 的負擔。不過，使用時仍須理解它與 MFU 的差異。

🤔 **MFU 著重模型有效運算，HFU 計入所有運算**

模型 FLOPs 利用率（Model FLOPs Utilization，MFU）衡量實際 token 吞吐量，佔硬體理論最高吞吐量的比例。它只計算模型前向與反向傳播所需的運算，不計入為節省記憶體而重新計算 activation 的運算。

硬體 FLOPs 利用率（Hardware FLOPs Utilization，HFU）則衡量硬體實際執行的 FLOPs 佔理論峰值的比例，包含重新計算。因此，即使訓練沒有變快，HFU 仍可能上升。

兩者在訓練工作負載中通常只計算矩陣乘法（matmul）的 FLOPs。分數偏低時，也無法單靠指標判斷時間花在非矩陣乘法運算、通訊，還是閒置上。

🧩 **TFU 用 Tensor Core 活動與時脈估算利用率**

大規模收集 HFU 並不容易：使用硬體計數器進行 profiling 有顯著額外負擔，手動推導又需要掌握各工作負載的實作細節。MFU 雖可透過解析方式計算，但每 token 的 FLOPs 會隨模型架構改變；混合精度也讓理論峰值的計算更複雜。

TFU 則以 GPU 遙測資料作為 MFU 的近似指標，估算方式為：

**TFU = Tensor Core 管線活動比例 × 目前 SM 時脈 / 最高參考時脈**

其中，管線活動比例（tensor pipe activity，TPA）表示 Tensor Core 管線忙碌的週期佔比；時脈比例則修正週期與實際時間的差異。例如，GPU 因功率或溫度限制而降頻時，即使 TPA 達到 100%，也不代表已達理論峰值。

工作層級的 TFU 會對該工作配置的所有 GPU、執行期間收集到的樣本取平均，並排除缺失讀值。依文章說明，同一 Tensor Core 管線執行不同精度的矩陣乘法，因此 TFU 可用來比較不同精度的工作。

📊 **一項生產環境驗證中，TFU 與 MFU 平均相差 1 個百分點內**

NVIDIA 描述的主要驗證，是在 6,144 顆 GB200 GPU 上追蹤約 30 天的混合精度預訓練工作負載，模型採用專家混合（Mixture-of-Experts，MoE）的 Mamba-Transformer 架構。

在混合精度與僅使用 BF16 的階段，TFU 與應用程式回報的 MFU 平均相差均在 1 個百分點以內；跨 174 個工作的平均值相關係數為 0.98。

⚠️ **TFU 會計入重新計算與補齊造成的額外運算**

TFU 衡量的是 Tensor Core 的忙碌程度，不等同於模型有效運算的比例：

- **不計入矩陣乘法以外的 FLOPs**；MFU 通常也有相同簡化。
- **計入補齊（padding）造成的運算**。文章指出，在矩陣乘法測試中，這使 TFU 比 MFU 高 1–2 個百分點。
- **計入重新計算的 FLOPs**。使用 activation checkpointing 的工作可能因此出現較高 TFU，但這也有助於觀察 Tensor Core 實際有多忙。

🎯 **部署監控時，同時保留指標差異的脈絡**

若要在工作層級計算 TFU，需要收集每顆 GPU 的 Tensor Core 活動比例與 SM 時脈，並取得 GPU 型號的參考時脈，以及工作與 GPU 的對應關係。

文章指出，DCGM Exporter 預設會收集這兩個欄位；在 Kubernetes 上，它作為 GPU Operator 的一部分部署。由於 Tensor Core 活動計數器的平均視窗最長可達 30 秒，收集與抓取間隔應設為 **30 秒或更短**。

TFU 適合用於大規模觀察 GPU 的 Tensor Core 利用情況；解讀數值時，仍應留意重新計算與 padding 可能讓它高於 MFU。

🔗 **來源**
- 標題：Measure GPU Compute Efficiency at Scale with NVIDIA Tensor Flop Utilization
- 作者／機構：Connor Pedersen／NVIDIA
- 連結：https://developer.nvidia.com/blog/measure-gpu-compute-efficiency-at-scale-with-nvidia-tensor-flop-utilization/

#NVIDIA #GPU #TFU #MFU #HFU #TensorCore #LLMTraining #GPUTelemetry #MachineLearning #ComputeEfficiency
