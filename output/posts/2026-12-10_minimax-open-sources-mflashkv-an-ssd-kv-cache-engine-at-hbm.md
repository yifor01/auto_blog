---
title: MiniMax Open-Sources MFlashKV, an SSD KV Cache Engine at HBM Speed
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/09/minimax-mflashkv-ssd-kv-cache-engine/
model: gpt-6.1-terra
generated_at: '2026-12-10T07:05:30.168505'
score: 100
---

📌 MiniMax 開源 SSD 快取引擎

TL;DR：MFlashKV 讓 GPU 直接存取遠端 SSD 的 KV 快取，降低代理服務對 DRAM 的需求。

🎣 多輪代理呼叫工具時，即使暫停產生文字，仍須保留對話的 KV 歷史。當工作階段累積，記憶體容量可能先成為限制。

MiniMax 開源的 MFlashKV 嘗試以 GPU 高頻寬記憶體（HBM）搭配 NVMe SSD，支援稀疏注意力（sparse attention）模型，同時不需要以主機 DRAM 作為 KV 快取層。

🤔 **兩節點服務的 KV 需求可達數十 TB**

報導引述的 DeepSWE 軌跡顯示，單一工作階段的 KV 快取中位數為 5.48 GB；一個兩節點服務單元估計需要 9.4 至 21.9 TB，對照可用的 4 TB DRAM，容量差距明顯。

SSD 能提供儲存空間，但遠端讀取也帶來延遲：透過 RoCEv2 進行單次 4 KiB 讀取，遠端 P50 延遲為 65.6 微秒，本地則為 32.3 微秒。

🧩 **GPU 直接存取遠端 NVMe，以快取和批次讀取減少等待**

MFlashKV 是模型與儲存共同設計的方案，讓加速器直接讀寫遠端 NVMe SSD 上的 KV 區塊。此次開源的是由 GPU 驅動的 NVMe 讀寫引擎，採 MIT 授權。

報導提到的延遲隱藏方式包括：

- **每個 GPU 共用的精確 LRU 快取**：在預填充（prefill）階段暖機，減少後續快取未命中。暖機後，每個請求的命中率從 81.6% 提升至 90.5%。
- **批次遠端讀取**：64 次批次讀取在 137.0 微秒內完成；作為對照，16 次序列讀取耗時 802.1 微秒。

📊 **25 毫秒 TPOT 目標下，吞吐量達每秒 53.8K tokens**

MiniMax 在 MiniMax-M4 上重播了 429 個 DeepSWE 代理工作階段，共 51,225 個請求。以中位每輸出 token 時間（TPOT）25 毫秒為目標，報導列出的結果如下：

| 方案 | 吞吐量 |
|---|---:|
| MFlashKV | 53.8K tokens/s |
| DRAM 版 MFlashKV | 42.9K tokens/s |
| SGLang HiCache | 38.6K tokens/s |
| 全 HBM | 38.8K tokens/s |

Janus 在負載下未達到上述目標。報導另指出，MFlashKV 的吞吐量為 Janus 的 1.5 至 1.8 倍，中位 TPOT 低 48% 至 52%。這些結果應放在各方案所使用的來源與工作負載脈絡下解讀，不能視為無條件的直接比較。

儲存擴充方面，SSD 數量從 1 個增加到 8 個時，頻寬成長 7.92 倍，達線性擴充的 99.0%。

⚠️ **快取設計需要模型訓練配合**

持續訓練與監督式微調（SFT）後，報導列出的品質結果並非全面提升：DeepSWE 從基準的 40.22 升至 43.48，AIME 從 87.39 升至 88.52；MMMU-Pro 則從 73.86 略降至 73.37。

訓練配合不可省略。報導指出，若直接套用 4 倍平均池化而不重新訓練，RULER-32K 多鍵準確率會從 81.8% 降至 28.2%。

🎯 **評估導入時，先確認硬體路徑與開源範圍**

MFlashKV 提供兩種發起端路徑：

- **CUDA 路徑**：需要 Linux x86-64、Hopper 或更新的 GPU、RoCEv2 網路卡，以及 DOCA 3.4 和 GPUDirect RDMA。
- **Ascend 路徑**：需要 Linux AArch64、Ascend 950 AIV、UDMA 和 CANN；報導指出已使用 CANN 9.2.0 驗證。

對多輪代理服務而言，MFlashKV 提供了一個降低 KV 快取對主機 DRAM 依賴的方向。但實際評估時，應同時檢查硬體條件、模型訓練需求，以及目前開源的是 NVMe 讀寫引擎，而非假定整個服務堆疊都已釋出。

🔗 **來源**
- 標題：MiniMax Open-Sources MFlashKV, an SSD KV Cache Engine at HBM Speed
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/09/minimax-mflashkv-ssd-kv-cache-engine/

#MiniMax #MFlashKV #KVCache #SparseAttention #NVMe #GPU #LLMServing #AIAgents #RoCEv2 #GPUDirectRDMA
