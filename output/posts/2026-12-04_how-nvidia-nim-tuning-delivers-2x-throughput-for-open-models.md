---
title: How NVIDIA NIM Tuning Delivers 2x Throughput for Open Models
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/how-nvidia-nim-tuning-delivers-2x-throughput-for-open-models/
model: gpt-6.1-terra
generated_at: '2026-12-05T00:13:48.323537'
score: 91
---

📌 NVIDIA NIM 調校讓開放模型吞吐翻倍

TL;DR：NIM 自動調校推論設定，在指定延遲內讓單 GPU 吞吐量最高提升 2 倍。

🎣 開放模型能跑起來，不代表已經跑得有效率。從 KV cache、批次大小到 CUDA graph，推論團隊可能需要花數週調校；框架升級後，還可能得重新驗證效能。

NVIDIA 的做法是把這些調整變成自動化搜尋：由 AI 代理提出假設，再用實際量測決定哪些設定值得保留。

🤔 **比較重點是執行時設定，而非更換模型**

NVIDIA NIM 為開放模型提供經調校的推論服務設定。這次自動調校限定在**執行時最佳化**：模型權重、檢查點（checkpoint）、精度、GPU 類型與數量，以及上下文長度保持不變。

可調整的參數則包括鍵值快取（key-value cache，KV cache）資料型態、批次 token 預算、CUDA graph 擷取大小、kernel 後端與推測解碼（speculative decoding）。目標是在延遲限制內，最大化每張 GPU 的平均輸出 token 吞吐量。

🧩 **AI 代理提出假設，量測結果決定是否採用**

NIM 的自動化工作流程將調校視為逐輪搜尋：

1. **提出假設**：AI 代理檢視先前的基準測試資料，提出具體機制、預期結果及推翻假設的條件。
2. **排序候選方案**：確定性排序演算法依信心、可觀測性、調校空間、相關性與預期影響，選出最多五個互不衝突的候選方案。
3. **修改並測試設定**：將假設轉為設定變更，在專用的 Hopper 與 Blackwell GPU 上量測吞吐量、延遲，並收集日誌與 NVIDIA Nsight 追蹤資料。
4. **驗證並反覆調整**：候選設定必須符合延遲目標、改善吞吐量與延遲的取捨，並通過準確度驗證；結果再用於下一輪搜尋。

成功的設定還會經由 NIM 入口重新評估，與預設開源引擎及既有 NIM 設定比較。只有勝過既有設定並通過工程審查，才會成為正式的 NIM 設定。

📊 **四個測試案例的吞吐量達預設值 1.82 至 2 倍**

NVIDIA 比較相同模型與硬體上的預設引擎和調校後 NIM 設定。以下吞吐倍數以未最佳化的預設引擎為基準，延遲數字則是 NIM 的量測結果。

| 模型與 GPU | 吞吐倍數 | 並行數 | 平均 ITL | 平均 TTFT | 預設吞吐量 |
|---|---:|---:|---:|---:|---:|
| Gemma 4 26B A4B IT，H200 | 2x | 8 | 14.5 ms | 1.2 s | 258 token/s/GPU |
| Llama-3.1-8B-Instruct，GB300 NVL72 | 1.96x | 32 | 15.4 ms | 334 ms | 1,027 token/s/GPU |
| NVIDIA Nemotron 3.5 Lightning 30B，B200 | 1.88x | 64 | 11.8 ms | 1.5 s | 3,035 token/s/GPU |
| GPT-OSS-120B，B200 | 1.82x | 16 | 7.1 ms | 278 ms | 1,291 token/s/GPU |

這四個案例都符合平均 token 間延遲（inter-token latency，ITL）不超過 20 ms 的限制。GPT-OSS-120B 的設定使用 EAGLE3 推測解碼；Gemma 4 26B 與 Llama 3.1 8B Instruct 的調校設定則未使用推測解碼。

更廣的測試涵蓋 **37 個模型、58 組模型與 GPU 組合**，相對預設開源引擎的幾何平均提升為 1.39 倍。不過增益並不一致：Mistral Small 4 在 B200 上提升 1.63 倍，在 H200 上則沒有提升；部分組合與預設引擎的差距約在 3% 以內。

⚠️ **數字取決於延遲限制、流量與比較基準**

測試使用 NVIDIA Dynamo AIPerf，模擬兩類啟用串流的工作負載：代理式工作負載約為 64K 輸入、400 輸出 token；多輪對話約為 8K 輸入、1K 輸出 token。

NIM 的操作點須在每次重複測試中，都符合平均 ITL 不超過 20 ms、平均首次 token 時間（time to first token，TTFT）不超過 10 秒，並從符合條件的並行數中選擇吞吐量最高者。請求錯誤率超過 1% 的操作點會被排除；基準引擎則在相同並行數下量測。

因此，「最高 2 倍」是相對**預設開源引擎設定**的結果，不代表每個模型、GPU 或流量條件都能取得相同增益。

💡 **效能提升可能來自不同的調校組合**

推測解碼可讓引擎在一次解碼步驟中輸出多個被接受的 token，藉此在相同 ITL 預算下支援更高並行量。但它不是唯一來源。

以 Llama 3.1 8B Instruct 為例，文章指出增益可能來自 FP8 KV cache、編譯器融合，以及較大的 CUDA graph 擷取範圍。FP8 KV cache 相對 BF16 約可將快取儲存需求減半，為較大批次騰出空間；後兩者則可減少每個步驟的啟動額外負擔。

🎯 **實務上應以目標流量驗證設定，而不是只看倍數**

對推論工程師而言，NIM 設定可作為支援模型與 GPU 的調校起點。評估時仍應把延遲目標、並行數、輸入與輸出長度，以及請求錯誤率一起納入比較；同時確認基準是預設設定，還是已調校過的設定。

🔗 **來源**
- 標題：How NVIDIA NIM Tuning Delivers 2x Throughput for Open Models
- 作者／機構：Rajath Narasimha／NVIDIA
- 連結：https://developer.nvidia.com/blog/how-nvidia-nim-tuning-delivers-2x-throughput-for-open-models/

#NVIDIA #NIM #LLMInference #InferenceOptimization #Throughput #Latency #KVCache #CUDAGraphs #SpeculativeDecoding #OpenModels
