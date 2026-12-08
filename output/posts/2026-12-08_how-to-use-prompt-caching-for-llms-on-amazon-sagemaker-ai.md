---
title: How to use prompt caching for LLMs on Amazon SageMaker AI
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/how-to-use-prompt-caching-for-llms-on-amazon-sagemaker-ai/
model: gpt-6.1-terra
generated_at: '2026-12-08T05:55:57.477731'
score: 87
---

📌 SageMaker 提示快取實測：省下重複運算

TL;DR：SageMaker 搭配 SGLang 重用提示前綴，降低首字延遲。

🎣 每次 LLM 收到請求時，如果系統指令和工具描述都一樣，GPU 還需要重新計算它們嗎？不一定。提示快取並非只有代管模型 API 才有，自行部署時也能透過推論引擎重用先前的計算結果。

🧩 **重用前綴 KV 狀態，跳過重複 prefill**

提示快取（prompt caching）會保留提示前綴計算出的鍵值狀態（key/value，KV）。後續請求以相同內容開頭時，推論引擎可重用這些狀態，跳過共用前綴的預填充（prefill），只對新增 token 執行 prefill。

這特別適用於包含長系統指令、工具描述（tool schema）或少樣本範例（few-shot examples）的請求。素材指出，在代理系統中，這些共用內容通常有 2,000 至 20,000 個 token。

作者區分了兩個名詞：prompt caching 指端到端能力，prefix caching 則指引擎層級的 KV 重用。**快取命中不改變解碼（decode）**，生成 token 的成本與未命中時相同。

🧩 **SGLang 的 RadixAttention 預設啟用**

文章使用 AWS SGLang 深度學習容器（Deep Learning Container，DLC），在 Amazon SageMaker AI 即時端點部署模型。該容器：

- 透過 SageMaker 的 `/invocations` 路徑提供相容 OpenAI 的聊天補全 API。
- 將 `SM_SGLANG_*` 環境變數轉換成 SGLang 伺服器參數。例如，`SM_SGLANG_MEM_FRACTION_STATIC=0.85` 會轉為 `--mem-fraction-static 0.85`。
- 預設啟用 RadixAttention，因此不必額外設定快取；測試中的對照端點則使用 `SM_SGLANG_DISABLE_RADIX_CACHE=true` 關閉它。

📊 **8,192 token 前綴命中時，首字延遲降低逾九成**

作者測試 DeepSeek-R1-Distill-Qwen-1.5B 與 DeepSeek-R1-Distill-Qwen-7B，兩者皆以 bf16 放入單張、具 24 GB GPU 記憶體的 `ml.g5.xlarge`。每個模型分別部署快取開啟與關閉的端點。

以下是快取開啟時，冷請求與快取命中請求的首字延遲（time-to-first-token，TTFT）中位數比較；測試並行數為 1，每次輸出 32 個 token。

| 共用前綴長度 | 1.5B TTFT 降幅 | 7B TTFT 降幅 |
|---|---:|---:|
| 512 tokens | 41.7% | 61.5% |
| 8,192 tokens | 91.6% | 96.4% |

在 8,192 token 前綴下，1.5B 模型的快取命中節省 546 毫秒 TTFT，7B 則節省 2,017 毫秒。兩個模型的端到端延遲降幅相近，在 8,192 token 前綴下約為 65%。

作者也進行閉環吞吐量測試：請求隨機選用四個 2,048 token 的系統提示之一，加入新的使用者查詢，並生成 128 個 token。快取開啟的端點，其提示 token 快取命中率為 97.9% 至 98.3%。素材未提供吞吐量表格數值，因此無法量化其提升幅度。

⚠️ **前綴總量超出 KV 容量，命中率可能驟降**

KV 快取不只存放共用前綴，也要容納處理中請求的 KV 狀態。測試中，7B 模型在該 GPU 上留下的 KV 池容量為 77,314 個 token。

作者以輪詢方式測試多個各長 8,192 token 的前綴：

- 最多 8 個前綴時，7B 的命中率為 99.4%。
- 增至 10 個前綴、共 81,920 token 時，命中率降至 24.9%。
- 達 12 個以上時，命中率降至 0%，TTFT 回到約 2,097 毫秒的冷請求水準。

這是最近最少使用（least-recently-used，LRU）淘汰策略的最壞情況：前綴在輪到再次使用前就被淘汰。1.5B 模型的 KV 池較大，在最多 24 個前綴時仍維持 99.5% 命中率。

🎯 **部署前同時評估前綴重用與 KV 記憶體**

如果工作負載有大量相同前綴，可先測量自身請求的快取命中率與 TTFT；若有許多不同的長前綴或高並行需求，規劃 GPU 記憶體時不能只看模型權重，還要考慮 KV 容量。

素材列出的選項包括使用更大 GPU 記憶體的執行個體、設定 FP8 KV 快取，或使用 SGLang HiCache 將 KV 移至主機記憶體。使用 FP8 時，作者建議檢查輸出品質。本文只測量 SGLang；若使用 vLLM，應自行測量命中率。

文中完整執行使用四個端點約 50 分鐘，總成本約 5 美元；價格以撰文當時美國東部 `us-east-1` 的隨選費率計算。完成測試後應刪除端點。

🔗 **來源**
- 標題：How to use prompt caching for LLMs on Amazon SageMaker AI
- 作者／機構：Shailesh Shivakumar／AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/how-to-use-prompt-caching-for-llms-on-amazon-sagemaker-ai/

#LLM #PromptCaching #PrefixCaching #SageMaker #SGLang #RadixAttention #KVCache #Inference #TTFT #GPU
