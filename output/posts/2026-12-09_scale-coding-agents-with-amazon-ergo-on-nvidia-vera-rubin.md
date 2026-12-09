---
title: Scale Coding Agents with Amazon Ergo on NVIDIA Vera Rubin and NVIDIA Blackwell
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/scale-coding-agents-with-amazon-ergo-on-nvidia-vera-rubin-and-nvidia-blackwell/
model: gpt-6.1-terra
generated_at: '2026-12-09T02:48:03.470373'
score: 99
---

📌 NVIDIA 加速 Ergo 長上下文編碼代理

TL;DR：Amazon Ergo 搭配推論最佳化，兼顧編碼代理的長上下文與服務吞吐量。

🎣 編碼代理執行長時間任務時，不只要讀取程式碼，還得反覆查文件、修改檔案並執行測試。當多個代理同時運作，如何重用上下文、維持單一工作階段的回應速度，就成了部署問題。

Amazon Ergo 是 Amazon Frontier Model Research 推出的開放權重模型，針對軟體工程與長時間代理工作流程設計。NVIDIA 則與 RadixArk、SGLang 團隊合作，最佳化其在 NVIDIA 平臺上的推論。

🧩 **混合注意力與稀疏專家降低長上下文成本**

Ergo 是文字模型，總參數量為 1.1 兆，每個 token 啟用約 550 億參數；上下文視窗最長為 100 萬個 token，最大輸出為 12.8 萬個 token。

模型使用混合專家架構（mixture of experts，MoE），並透過以下設計控制推論成本：

- **混合注意力**：64 層中，每四層有三層使用滑動視窗注意力（sliding-window attention），只關注最近 512 個 token；每第四層則關注完整上下文。只有 16 個全域注意力層需要保留完整的鍵值快取（KV cache），使快取記憶體成長慢於每層都使用完整上下文注意力的設計。
- **稀疏專家**：第一層為稠密層，其餘 63 層會為每個 token 從 256 個專家中路由至 8 個，另外使用 1 個共用專家。每個 token 約啟用模型 5% 的參數。
- **推測式解碼（speculative decoding）**：約 30 億參數的 Ergo DSpark 草稿模型先提出多個 token，再由主模型驗證。這可在低至中等並行度下提高單一使用者的生成速度。

💡 **最佳化涵蓋生成、跨 GPU 通訊與快取重用**

NVIDIA 與開源社群的工作，聚焦在長時間代理推論的三個環節：

1. **加速生成**：最佳化草稿驗證與取樣，並讓草稿處理和驗證重疊，以縮短生成 token 之間的時間。
2. **改善專家執行**：專家分散在不同 GPU 時，跨 GPU 通訊會影響效能。低並行度下，最佳化以降低通訊開銷、維持回應速度為優先；較高並行度下，MegaMoE 透過 NVIDIA NVLink，將 token 派送、專家運算與輸出合併整合進單一融合 GPU 核心。
3. **重用長上下文**：將尚未快取的提示詞處理分散至多個 GPU，以縮短首次 token 時間；階層式 KV 快取保留 GPU 與主機記憶體中的可重用上下文，提示詞編碼快取則避免重複對未變動的對話歷史進行 tokenization。

這些路徑也使用融合核心與 NVIDIA CUDA graphs，減少重複的 GPU 啟動及執行開銷。

📊 **Vera Rubin 單 GPU 吞吐量最高達每秒 89,500 個 token**

NVIDIA 使用經調校的 SGLang 設定，以及 SemiAnalysis AgentX 編碼代理追蹤資料，對 Ergo 進行初步效能測試：

| 平臺 | 單 GPU 最高吞吐量 |
|---|---:|
| NVIDIA Vera Rubin NVL72 | 每秒 89,500 個 token |
| NVIDIA GB300 NVL72 | 每秒 58,500 個 token |

Vera Rubin NVL72 全系統最高約為每秒 650 萬個 token。**上述吞吐量包含輸入、快取的輸入與生成的輸出 token**，並非純輸出速度。

在高單使用者 token 速率條件下，NVIDIA 表示 Vera Rubin NVL72 相較 GB300 NVL72，單 GPU 吞吐量最高可達 10 倍，每美元 token 數最高可達 6 倍。後者是根據測得吞吐量與假設的 GPU 每小時成本估算。

🎯 **部署時可從推論配置與快取策略著手**

開發者可依硬體與既有環境選擇素材中提供的部署路徑：

- **SGLang**：支援包括 Vera Rubin NVL72 與 NVIDIA Blackwell 在內的平臺；Ergo cookbook 可依平臺與部署規模產生啟動指令，並提供推測式解碼及快取選項。
- **vLLM**：Ergo recipe 提供 NVIDIA Blackwell GPU 的部署指引與服務設定。
- **NVIDIA NIM**：實驗性的 SGLang Model-Free NIM 容器將執行環境與模型權重分開，可載入支援的 checkpoint。
- **NVIDIA Dynamo**：實驗性部署 recipe 使用 SGLang 作為推論後端，提供 KV 快取感知路由，以及分開擴展提示詞處理與 token 生成的能力。

若需針對程式碼庫或代理工作流程調整模型，NVIDIA NeMo AutoModel 提供分散式 fine-tuning（微調）recipe；NeMo RL 則提供早期存取的 GRPO 支援。

NVIDIA 也測試了以兩臺連接的 DGX Station 在本機提供 Ergo 服務，上下文最長達 32K token。這項測試使用的上下文長度，與模型規格上限的 100 萬 token 應分開看待。

🔗 **來源**
- 標題：Scale Coding Agents with Amazon Ergo on NVIDIA Vera Rubin and NVIDIA Blackwell
- 作者／機構：Amr Elmeleegy／NVIDIA
- 連結：https://developer.nvidia.com/blog/scale-coding-agents-with-amazon-ergo-on-nvidia-vera-rubin-and-nvidia-blackwell/

#AmazonErgo #CodingAgents #LongContext #MixtureOfExperts #SpeculativeDecoding #KVCache #SGLang #NVIDIA #Inference #GPU
