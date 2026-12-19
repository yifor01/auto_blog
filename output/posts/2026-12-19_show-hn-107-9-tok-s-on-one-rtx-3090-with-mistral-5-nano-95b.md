---
title: 'Show HN: 107.9 tok/s on one RTX 3090 with Mistral 5 Nano (95B)'
source: Hacker News
url: https://github.com/V3sr/chonk.cpp
evidence_grade: B
insights:
  facts: 3090 解碼達 108.2 tok/s，但比較條件不能混用 專案在 Linux 的單 GPU 測試中，使用 RTX 3090、NemoChonk
    模型與 MTP-2 草稿模型，設定 q8_0 KV cache、temp 0、seed 35028： - 多樣化 4,096-token 散文提示：108.2
    tok/s 解碼速度。 - 暖機後的短程式碼提示：119.3 tok/s 解碼速度。 同機比較則在 Windows 11、RTX 3090 上使用相同機器與權重，關閉提示快取，每次輸出
    128 tokens，取三次執行的中位數。在 4K context、輸入 3,806 tokens 的條件下，原版 llama.cpp 解碼為 37.2 tok/s，chonk
    v1.1 為 91.
  analysis: 比較基準會影響加速幅度的解讀 如果團隊的稀疏 MoE 權重超出顯存，chonk.cpp 提供了結合快取、傳輸重疊與推測解碼的執行方案。不過，A4000
    的比較也顯示，與已使用 `--moe-cache-fit` 的原版設定相比，暖機解碼差距可能比對照其他設定時小。
  limitations: 現有數據不足以保證其他工作負載的收益 上述結果來自特定模型、硬體與測試條件。Linux 單 GPU 卸載測試使用不同雲端主機，主機記憶體介於
    252 至 1,008 GiB，因此不能只根據表中 GPU 規格判定跨卡差距。A4000 比較中的 token 一致性為 6/6，不能據此推論所有輸入都一致。
  validation: 部署前先做同機、同模型比較 建議在目標機器上固定模型權重、context、輸入與輸出長度，分別測量原版設定和 chonk.cpp 的 prefill、解碼速度；若會使用並行請求，也應另外量測整體吞吐量。再依速度、記憶體需求與輸出一致性，判斷額外設定是否值得。
title_zh: 單張 3090 如何執行 95B 模型？
tldr: chonk.cpp 結合專家快取與推測解碼，讓超出顯存的稀疏 MoE 模型可在單張 GPU 執行。
evidence:
- claim: 📌 單張 3090 如何執行 95B 模型？
  excerpt: On an RTX 3090 with 24 GB of VRAM, chonk.cpp decodes NemoChonk-Nano-95B-A7B
    ( 49.7 GiB on disk) at 108.2 tokens/s on diverse 4,096-token prose prompts and
    119.3 tokens/s on warm short-code prompts.
- claim: README 的 24 GB VRAM 設定建議搭配至少 64 GB 主機記憶體，執行模式為 GPU 專家快取加上主機記憶體卸載。文中效能測試使用的
    NemoChonk 目標模型為 49.72 GiB，MTP-2 草稿模型另佔 1.80 GiB。
  excerpt: 'Google Colab G4 (96 GB RTX PRO 6000): ( setup notes ) Hardware Requirements
    GPU VRAM Tier Execution Mode Recommended Host RAM Notes 12 GB (RTX 3060) GPU expert
    cache + host RAM offload 64 GB+ 8K context 16 GB (RTX A4000) GPU expert cache
    + host RAM offload 64 GB+ 16K context 24 GB (RTX 3090 / 4090) GPU expert cache
    + host RAM offload 64 GB+ 16K–32K context 32 GB (RTX 5090) GPU expert cache +
    host RAM offload 64 GB+ 16K–32K context 48 GB (RTX A6000) GPU expert cache + host
    RAM offload 64 GB+ 16K–32K context 96 GB (RTX PRO 6000 Max-Q) Fully VRAM-resident
    32 GB+ Full model in VRAM Single-GPU Benchmarks Measured on NemoChonk-Nano-95B-A7B-Preview-Q8_0-MXFP4
    + mtp-NemoChonk-Nano-Q3Kout-Q2Kexp ( q8_0 KV cache, --temp 0 --seed 35028 ).'
- claim: 同機比較則在 Windows 11、RTX 3090 上使用相同機器與權重，關閉提示快取，每次輸出 128 tokens，取三次執行的中位數。在
    4K context、輸入 3,806 tokens 的條件下，原版 llama.cpp 解碼為 37.2 tok/s，chonk v1.1 為 91.3
    tok/s，README 標示後者為 2.45 倍。
  excerpt: ''
- claim: 另一組 RTX A4000 同機測試使用 Qwen4-35B-A3B、16K context，chonk.cpp 關閉預取時的暖機解碼為 131.9
    tok/s；啟用 `--moe-cache-fit` 的原版 llama.cpp 為 125.4 tok/s，README 標示提升 5.2%。兩者的基準設定不同，不能將這個差距直接套用到
    3090 測試。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-19T20:24:35.556212'
score: 108
---

📌 單張 3090 如何執行 95B 模型？

TL;DR：chonk.cpp 結合專家快取與推測解碼，讓超出顯存的稀疏 MoE 模型可在單張 GPU 執行。

🎣 **模型權重大於顯存，不代表只能放棄單卡推論**

當模型權重無法完整放進 GPU 記憶體，推論速度便可能受限於 GPU 與主機之間的資料傳輸。chonk.cpp 基於 llama.cpp，針對這種情況加入 CUDA 擴充，目標是減少稀疏混合專家模型（sparse mixture-of-experts，MoE）的資料搬移成本。

🧩 **快取常用專家，並讓傳輸與運算重疊**

README 描述的主要做法包括：

- **專家快取**：將經常使用的專家保留在 VRAM，其餘權重卸載至主機記憶體。
- **預取與運算重疊**：提前透過 PCIe 載入專家，並與部分模型運算同時進行。
- **推測解碼（speculative decoding）**：使用 MTP-2 草稿模型，搭配精簡的循環狀態回滾機制。

這些設計與單純將模型權重卸載至主機記憶體的差別，在於同時處理「哪些專家留在顯存」與「何時傳輸專家」。專案也提供跨模型的預取功能；README 指出，NemoChonk 以外的預取預設需額外啟用。

🤔 **單卡執行仍需要主機記憶體與草稿模型**

README 的 24 GB VRAM 設定建議搭配至少 64 GB 主機記憶體，執行模式為 GPU 專家快取加上主機記憶體卸載。文中效能測試使用的 NemoChonk 目標模型為 49.72 GiB，MTP-2 草稿模型另佔 1.80 GiB。

專案提供預編譯版本；Python 3 和模型權重需要另外準備。README 的啟動方式如下，路徑須替換為本機檔案：

```bash
chonk --model /path/to/model.gguf \
      --draft /path/to/draft.gguf
```

📊 **3090 解碼達 108.2 tok/s，但比較條件不能混用**

專案在 Linux 的單 GPU 測試中，使用 RTX 3090、NemoChonk 模型與 MTP-2 草稿模型，設定 q8_0 KV cache、temp 0、seed 35028：

- 多樣化 4,096-token 散文提示：**108.2 tok/s 解碼速度**。
- 暖機後的短程式碼提示：**119.3 tok/s 解碼速度**。

同機比較則在 Windows 11、RTX 3090 上使用相同機器與權重，關閉提示快取，每次輸出 128 tokens，取三次執行的中位數。在 4K context、輸入 3,806 tokens 的條件下，原版 llama.cpp 解碼為 37.2 tok/s，chonk v1.1 為 91.3 tok/s，README 標示後者為 **2.45 倍**。

另一組 RTX A4000 同機測試使用 Qwen4-35B-A3B、16K context，chonk.cpp 關閉預取時的暖機解碼為 131.9 tok/s；啟用 `--moe-cache-fit` 的原版 llama.cpp 為 125.4 tok/s，README 標示提升 **5.2%**。兩者的基準設定不同，不能將這個差距直接套用到 3090 測試。

💡 **比較基準會影響加速幅度的解讀**

如果團隊的稀疏 MoE 權重超出顯存，chonk.cpp 提供了結合快取、傳輸重疊與推測解碼的執行方案。不過，A4000 的比較也顯示，與已使用 `--moe-cache-fit` 的原版設定相比，暖機解碼差距可能比對照其他設定時小。

⚠️ **現有數據不足以保證其他工作負載的收益**

上述結果來自特定模型、硬體與測試條件。Linux 單 GPU 卸載測試使用不同雲端主機，主機記憶體介於 252 至 1,008 GiB，因此不能只根據表中 GPU 規格判定跨卡差距。A4000 比較中的 token 一致性為 6/6，不能據此推論所有輸入都一致。

🎯 **部署前先做同機、同模型比較**

建議在目標機器上固定模型權重、context、輸入與輸出長度，分別測量原版設定和 chonk.cpp 的 prefill、解碼速度；若會使用並行請求，也應另外量測整體吞吐量。再依速度、記憶體需求與輸出一致性，判斷額外設定是否值得。

🔗 **來源**
- 標題：Show HN: 107.9 tok/s on one RTX 3090 with Mistral 5 Nano (95B)
- 作者／機構：V3sr
- 連結：https://github.com/V3sr/chonk.cpp

#LLM #Inference #MixtureOfExperts #CUDA #LlamaCpp #SpeculativeDecoding #GPU #ModelOffloading #Performance #OpenSource
