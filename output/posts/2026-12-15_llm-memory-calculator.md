---
title: LLM Memory Calculator
source: Hacker News
url: https://sebastianraschka.com/llm-architecture-gallery/memory-calculator/
evidence_grade: B
insights:
  facts: 相同快取 token 總數，估算結果相同 來源以 Qwen3 8B、BF16 權重與 BF16 KV 快取為例： - 4K 上下文、批次大小 8，以及
    32K 上下文、批次大小 1，都快取 32,768 個 token，估算總量同為 20.83 GB（19.40 GiB）。兩種情況都只載入一次權重。 - 對單一
    32K 序列，KV 快取佔 4.5 GiB，加上 14.90 GiB 權重，合計 19.40 GiB。 - 若只將權重改為 4-bit，權重估算為 3.73
    GiB，反而低於 4.5 GiB 的 KV 快取。再將 KV 快取改為 8-bit，快取估算降至 2.25 GiB；能否使用這種精度組合，仍取決於模型與推論函式庫。
    以上是來源的公式估算，而非實測記憶體數據。
  analysis: GPU 篩選需要預留空間，不只是填滿權重與快取 工具允許設定記憶體預算與保留比例。例如 24 GB 預算、保留 10% 時，會留 21.6
    GB 給權重與 KV 快取。它依使用者選擇的指標列出最多五個模型；同分時優先列出記憶體需求較低者，並跳過缺少分數、完整估算或足夠上下文視窗的模型。 對混合專家模型（mixture-of-experts，MoE），工具使用全部參數量估算權重，而非只計算每個
    token 使用的參數量，因為下一個 token 可能使用不同專家。 如果團隊需要先縮小候選模型範圍，這種估算可作為比較起點；但保留空間是否足夠，仍需要依實際推論環境驗證。
  limitations: 估算未涵蓋所有配置與記憶體開銷 工具預設所有權重都位於單一 GPU。來源也指出，權重與 KV 快取之外，activations、暫存緩衝區及記憶體配置器的保留空間都會佔用記憶體。
    其他重要邊界包括： - 4-bit 權重估算未納入 scaling factors、zero points、padding，以及保留較高精度的權重。 - 計算不考慮
    prefix sharing 與 beam search；若多個提示共用相同前綴，仍會在各序列中分別計算。 - 缺少各層視窗或區塊大小時，工具會以完整序列計算。滑動視窗是否能減少快取，也取決於推論函式庫是否丟棄較舊的項目。
    - 對可卸載的 n-gram 表，工具假設整張表都能移出 GPU；實際軟體可能保留部分資料。
  validation: 用相同設定比較估算值與實際峰值 建議先固定模型、權重與 KV 快取精度、上下文長度及批次大小，記錄工具估算值；再以實際推論軟體執行相同設定，量測峰值記憶體。接著只調整保留比例，確認配置是否能在
    GPU 預算內完成推論。這是驗證建議，不是來源已完成的測試。
title_zh: LLM 記憶體估算：別漏掉 KV 快取
tldr: 用權重與 KV 快取估算推論記憶體，協助篩選 GPU 可容納的模型。
evidence:
- claim: 以 Qwen3 8B 為例，BF16 每個參數需要 2 bytes，權重估算約 16 GB，也就是 14.90 GiB。兩者差異來自單位：1 GB
    是 10 億 bytes，1 GiB 則是 2 的 30 次方 bytes。
  excerpt: ''
- claim: 🧩 GQA 讓 Qwen3 8B 以 8 組 KV head 儲存快取
  excerpt: Search models Cancel Gallery card Model fact sheet Model configuration
    Architecture gallery KV-cache calculation notes How the estimate works Let's say
    we want to run Qwen3 8B in BF16.
- claim: Qwen3 8B 使用分組查詢注意力（grouped-query attention，GQA）：32 個 query heads 每 4 個共享一組
    key 和 value，因此需要 8 個 KV heads。
  excerpt: Search models Cancel Gallery card Model fact sheet Model configuration
    Architecture gallery KV-cache calculation notes How the estimate works Let's say
    we want to run Qwen3 8B in BF16.
- claim: 來源以 Qwen3 8B、BF16 權重與 BF16 KV 快取為例：
  excerpt: Search models Cancel Gallery card Model fact sheet Model configuration
    Architecture gallery KV-cache calculation notes How the estimate works Let's say
    we want to run Qwen3 8B in BF16.
- claim: '- 4K 上下文、批次大小 8，以及 32K 上下文、批次大小 1，都快取 32,768 個 token，估算總量同為 20.83 GB（19.40
    GiB）。兩種情況都只載入一次權重。'
  excerpt: ''
- claim: '- 對單一 32K 序列，KV 快取佔 4.5 GiB，加上 14.90 GiB 權重，合計 19.40 GiB。'
  excerpt: Now try 4K with a batch size of 8 and 32K with a batch size of 1.
- claim: 工具允許設定記憶體預算與保留比例。例如 24 GB 預算、保留 10% 時，會留 21.6 GB 給權重與 KV 快取。它依使用者選擇的指標列出最多五個模型；同分時優先列出記憶體需求較低者，並跳過缺少分數、完整估算或足夠上下文視窗的模型。
  excerpt: For example, with 24 GB and a 10% reserve , I allow 21.6 GB for the weights
    and KV cache.
model: gpt-6.1-terra
generated_at: '2026-12-15T13:46:39.438490'
score: 77
---

📌 LLM 記憶體估算：別漏掉 KV 快取

TL;DR：用權重與 KV 快取估算推論記憶體，協助篩選 GPU 可容納的模型。

🎣 模型權重看起來放得進 GPU，不代表推論時也放得下。當上下文變長或批次變大，KV 快取可能超過權重本身的記憶體需求。

🧩 **估算不只看參數量，還要計入快取**

LLM Memory Calculator 可估算推論記憶體，也能根據 GPU 記憶體預算尋找評分最高的模型。使用計算器需要啟用 JavaScript；公式與假設則不需要。

它將估算拆成兩部分：

- **權重 bytes**：參數量 × 權重位元數 ÷ 8
- **KV 快取 bytes**：每個 token 的快取元素數 × 上下文 token 數 × 批次大小 × 快取位元數 ÷ 8

和只用「參數量 × 每個參數的儲存空間」估算權重相比，這個工具還把序列長度、批次大小與 KV 快取精度納入計算。

以 Qwen3 8B 為例，BF16 每個參數需要 2 bytes，權重估算約 16 GB，也就是 14.90 GiB。兩者差異來自單位：1 GB 是 10 億 bytes，1 GiB 則是 2 的 30 次方 bytes。

🧩 **GQA 讓 Qwen3 8B 以 8 組 KV head 儲存快取**

Qwen3 8B 使用分組查詢注意力（grouped-query attention，GQA）：32 個 query heads 每 4 個共享一組 key 和 value，因此需要 8 個 KV heads。

依來源提供的設定，每個 token 的快取元素數可這樣計算：

1. 每個 KV head 儲存 128 個元素。
2. Key 與 value 各需 8 × 128 個元素。
3. 36 個 transformer blocks 合計：36 × 2 × 8 × 128 = 73,728 個元素。

在 BF16 下，每個元素需要 2 bytes，因此每個 token 需要 144 KiB 快取；若使用 8-bit KV 快取，則為 72 KiB。

📊 **相同快取 token 總數，估算結果相同**

來源以 Qwen3 8B、BF16 權重與 BF16 KV 快取為例：

- 4K 上下文、批次大小 8，以及 32K 上下文、批次大小 1，都快取 32,768 個 token，估算總量同為 **20.83 GB（19.40 GiB）**。兩種情況都只載入一次權重。
- 對單一 32K 序列，KV 快取佔 4.5 GiB，加上 14.90 GiB 權重，合計 19.40 GiB。
- 若只將權重改為 4-bit，權重估算為 3.73 GiB，反而低於 4.5 GiB 的 KV 快取。再將 KV 快取改為 8-bit，快取估算降至 2.25 GiB；能否使用這種精度組合，仍取決於模型與推論函式庫。

以上是來源的公式估算，而非實測記憶體數據。

💡 **GPU 篩選需要預留空間，不只是填滿權重與快取**

工具允許設定記憶體預算與保留比例。例如 24 GB 預算、保留 10% 時，會留 21.6 GB 給權重與 KV 快取。它依使用者選擇的指標列出最多五個模型；同分時優先列出記憶體需求較低者，並跳過缺少分數、完整估算或足夠上下文視窗的模型。

對混合專家模型（mixture-of-experts，MoE），工具使用全部參數量估算權重，而非只計算每個 token 使用的參數量，因為下一個 token 可能使用不同專家。

如果團隊需要先縮小候選模型範圍，這種估算可作為比較起點；但保留空間是否足夠，仍需要依實際推論環境驗證。

⚠️ **估算未涵蓋所有配置與記憶體開銷**

工具預設所有權重都位於單一 GPU。來源也指出，權重與 KV 快取之外，activations、暫存緩衝區及記憶體配置器的保留空間都會佔用記憶體。

其他重要邊界包括：

- 4-bit 權重估算未納入 scaling factors、zero points、padding，以及保留較高精度的權重。
- 計算不考慮 prefix sharing 與 beam search；若多個提示共用相同前綴，仍會在各序列中分別計算。
- 缺少各層視窗或區塊大小時，工具會以完整序列計算。滑動視窗是否能減少快取，也取決於推論函式庫是否丟棄較舊的項目。
- 對可卸載的 n-gram 表，工具假設整張表都能移出 GPU；實際軟體可能保留部分資料。若 CPU 與 GPU 共用記憶體，移到 CPU RAM 也不會釋出這部分記憶體。

🎯 **用相同設定比較估算值與實際峰值**

建議先固定模型、權重與 KV 快取精度、上下文長度及批次大小，記錄工具估算值；再以實際推論軟體執行相同設定，量測峰值記憶體。接著只調整保留比例，確認配置是否能在 GPU 預算內完成推論。這是驗證建議，不是來源已完成的測試。

🔗 **來源**
- 標題：LLM Memory Calculator
- 作者／機構：sonabinu
- 連結：https://sebastianraschka.com/llm-architecture-gallery/memory-calculator/

#LLM #Inference #MemoryEstimation #KVCache #GPU #Quantization #GQA #MixtureOfExperts #ModelSelection #Transformer
