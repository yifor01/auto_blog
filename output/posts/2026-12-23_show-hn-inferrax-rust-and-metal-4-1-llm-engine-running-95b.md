---
title: 'Show HN: Inferrax – Rust and Metal 4.1 LLM engine running 95B MoE in 23 GiB'
source: Hacker News
url: https://github.com/erfanzar/inferrex
evidence_grade: B
insights:
  validation: 以指令設定專家快取上限並啟動服務 素材提供的建置與啟動範例如下；模型路徑需替換為本機檢查點： ```bash cargo build --release
    --locked ./target/release/inferrax serve /path/to/Mistral-Large-5-95B-A7B \ --quant
    mxfp4 --expert-cache-mib 19456 \ --max-model-len 131072 --cc 4 --port 8085 ```
    其中 `--expert-cache-mib` 控制專家快取的大小，並不等於整個程序的記憶體上限。服務提供 OpenAI 與 Anthropic 相容的 HTTP
    端點；素材也列出互動聊天、檢查模型與直接產生文字等命令。
  facts: 19 GiB 專家快取下，峰值佔用為 23.19 GiB 以下是作者提供的 95B-A7B 基準測試。測試使用 Apple M5 Max、64 GiB
    統一記憶體與 Metal 4.1；採貪婪解碼、產生 128 個 token，權重為暖載入狀態，KV／循環狀態則重新建立。Inferrax 結果使用 MXFP4
    與多 token 預測（MTP）；峰值為 Mach 實體記憶體佔用。 | 引擎與設定 | 暖載入解碼速度 | 首個 token 延遲 | 峰值佔用 | 新增交換空間
    | |---|---:|---:|---:|---:| | Apple MLX 完整載入 | 58.8 token/s | 72–82 ms | 42.62
    GiB | 5.
  analysis: 快取越小越省記憶體，也可能增加等待時間 對受記憶體容量限制的團隊，選擇性載入提供了值得評估的部署方式。但表中從 19 GiB 降到 12 GiB
    快取時，峰值佔用下降，解碼速度也從 91.1 降至 25.5 token/s，首個 token 延遲則從 166 增至 572 ms。若服務重視互動延遲，就不能只看模型是否能載入。
  limitations: 平臺、模態與量化品質仍有邊界 Inferrax 僅支援 Apple Silicon macOS，且執行階段只處理文字；多模態附件會被轉成固定的佔位內容，而非進行多模態推論。Metal
    4.1 的 NAX 核心會在 M5 上自動啟用，並可回退至 Metal 3 以上的路徑。 此外，MXFP4 量化會改變輸出分布。作者以原始未修改權重為基準，在
    245 個步驟上測得 MXFP4 的 Top-1 一致率為 86.5%。這是與原始權重輸出的比較，不是任務正確率；素材未提供足以判定各類應用品質的評估。
title_zh: Inferrax 用專家快取縮減記憶體
tldr: Inferrax 以選擇性載入 MoE 專家，降低 Apple Silicon 的本機推論記憶體需求。
evidence:
- claim: 95B 參數的模型，是否一定要把整份權重放進記憶體？Inferrax 的做法是：既然每個 token 只會啟用部分專家，就先找出需要哪些權重，再載入缺少的部分。
  excerpt: It reads MLX SafeTensors checkpoints directly via read-only mmap — without
    Python, the MLX runtime, or llama.cpp — and hosts 95B-A7B MoE models in ~23 GiB
    of unified memory.
- claim: 專案作者宣稱，這個以 Rust 和 Metal 4.1 從頭打造的推論引擎，能以約 23 GiB 的實體記憶體佔用運行 95B-A7B MoE 模型。不過，記憶體上限、解碼速度與首個
    token 延遲之間存在取捨。
  excerpt: It reads MLX SafeTensors checkpoints directly via read-only mmap — without
    Python, the MLX runtime, or llama.cpp — and hosts 95B-A7B MoE models in ~23 GiB
    of unified memory.
- claim: 以素材中的 95B-A7B 模型為例，每層有 512 個路由專家，每個 token 啟用其中 10 個。處理流程大致如下：
  excerpt: It reads MLX SafeTensors checkpoints directly via read-only mmap — without
    Python, the MLX runtime, or llama.cpp — and hosts 95B-A7B MoE models in ~23 GiB
    of unified memory.
- claim: ./target/release/inferrax serve /path/to/Mistral-Large-5-95B-A7B \
  excerpt: It reads MLX SafeTensors checkpoints directly via read-only mmap — without
    Python, the MLX runtime, or llama.cpp — and hosts 95B-A7B MoE models in ~23 GiB
    of unified memory.
- claim: 以下是作者提供的 95B-A7B 基準測試。測試使用 Apple M5 Max、64 GiB 統一記憶體與 Metal 4.1；採貪婪解碼、產生
    128 個 token，權重為暖載入狀態，KV／循環狀態則重新建立。Inferrax 結果使用 MXFP4 與多 token 預測（MTP）；峰值為 Mach
    實體記憶體佔用。
  excerpt: It reads MLX SafeTensors checkpoints directly via read-only mmap — without
    Python, the MLX runtime, or llama.cpp — and hosts 95B-A7B MoE models in ~23 GiB
    of unified memory.
- claim: '| Apple MLX 完整載入 | 58.8 token/s | 72–82 ms | 42.62 GiB | 5.20 GiB |'
  excerpt: Model 1 — Qwen4-35B-A3B (4-bit MoE, 35B total / 3B active) Engine & Mode
    Coding Decode Coding TTFT Chat Decode Chat TTFT Peak Phys Footprint Apple MLX
    ( mlx 0.32.5 , full load) 81.5 tok/s 55.4 ms 84.9 tok/s 65.4 ms 19.72 GiB inferrax
    (ordinary greedy) 182.8 tok/s (2.2×) 71.0 ms 181.1 tok/s (2.1×) 88.2 ms 11.0–12.5
    GiB inferrax + DFlash2 ( mxfp4 , exact parity) 274.9 tok/s (3.37×) 74.3 ms 227.5
    tok/s (2.68×) 92.7 ms 12.51 GiB Model 2 — Mistral 5 95B-A7B (MoE + MTP, 46.55
    GiB on disk) Engine & Memory Profile Warm Decode Warm TTFT MTP Acc Peak Phys Footprint
    Swap Added Apple MLX ( mlx 0.32.5 + omlx 0.8.8 , full load) 58.8 tok/s 72–82 ms
    — 42.62 GiB +5.20 GiB inferrax mxfp4 + MTP ( 12 GiB cap) 25.5 tok/s 572 ms 61.4%
    16.08 GiB 0.00 GiB inferrax mxfp4 + MTP ( 16 GiB cap) 52.8 tok/s 253 ms 61.2%
    20.32 GiB 0.00 GiB inferrax mxfp4 + MTP ( 19 GiB cap — M5 Pro ) 91.1 tok/s (1.55×)
    166 ms 66.4% 23.19 GiB 0.00 GiB inferrax mxfp4 + MTP ( 28 GiB cap — full warm
    ) 160.1 tok/s (2.72×) 105 ms 61.3% 24.95 GiB 0.00 GiB On-load shared weight quantization
    ( --quant , Mistral 5 95B-A7B) By default, tiny routers/gates, wide-residual mix_weight
    , .mtp.
- claim: '| Inferrax，12 GiB 專家快取 | 25.5 token/s | 572 ms | 16.08 GiB | 0 GiB |'
  excerpt: Model 1 — Qwen4-35B-A3B (4-bit MoE, 35B total / 3B active) Engine & Mode
    Coding Decode Coding TTFT Chat Decode Chat TTFT Peak Phys Footprint Apple MLX
    ( mlx 0.32.5 , full load) 81.5 tok/s 55.4 ms 84.9 tok/s 65.4 ms 19.72 GiB inferrax
    (ordinary greedy) 182.8 tok/s (2.2×) 71.0 ms 181.1 tok/s (2.1×) 88.2 ms 11.0–12.5
    GiB inferrax + DFlash2 ( mxfp4 , exact parity) 274.9 tok/s (3.37×) 74.3 ms 227.5
    tok/s (2.68×) 92.7 ms 12.51 GiB Model 2 — Mistral 5 95B-A7B (MoE + MTP, 46.55
    GiB on disk) Engine & Memory Profile Warm Decode Warm TTFT MTP Acc Peak Phys Footprint
    Swap Added Apple MLX ( mlx 0.32.5 + omlx 0.8.8 , full load) 58.8 tok/s 72–82 ms
    — 42.62 GiB +5.20 GiB inferrax mxfp4 + MTP ( 12 GiB cap) 25.5 tok/s 572 ms 61.4%
    16.08 GiB 0.00 GiB inferrax mxfp4 + MTP ( 16 GiB cap) 52.8 tok/s 253 ms 61.2%
    20.32 GiB 0.00 GiB inferrax mxfp4 + MTP ( 19 GiB cap — M5 Pro ) 91.1 tok/s (1.55×)
    166 ms 66.4% 23.19 GiB 0.00 GiB inferrax mxfp4 + MTP ( 28 GiB cap — full warm
    ) 160.1 tok/s (2.72×) 105 ms 61.3% 24.95 GiB 0.00 GiB On-load shared weight quantization
    ( --quant , Mistral 5 95B-A7B) By default, tiny routers/gates, wide-residual mix_weight
    , .mtp.
- claim: '| Inferrax，16 GiB 專家快取 | 52.8 token/s | 253 ms | 20.32 GiB | 0 GiB |'
  excerpt: Model 1 — Qwen4-35B-A3B (4-bit MoE, 35B total / 3B active) Engine & Mode
    Coding Decode Coding TTFT Chat Decode Chat TTFT Peak Phys Footprint Apple MLX
    ( mlx 0.32.5 , full load) 81.5 tok/s 55.4 ms 84.9 tok/s 65.4 ms 19.72 GiB inferrax
    (ordinary greedy) 182.8 tok/s (2.2×) 71.0 ms 181.1 tok/s (2.1×) 88.2 ms 11.0–12.5
    GiB inferrax + DFlash2 ( mxfp4 , exact parity) 274.9 tok/s (3.37×) 74.3 ms 227.5
    tok/s (2.68×) 92.7 ms 12.51 GiB Model 2 — Mistral 5 95B-A7B (MoE + MTP, 46.55
    GiB on disk) Engine & Memory Profile Warm Decode Warm TTFT MTP Acc Peak Phys Footprint
    Swap Added Apple MLX ( mlx 0.32.5 + omlx 0.8.8 , full load) 58.8 tok/s 72–82 ms
    — 42.62 GiB +5.20 GiB inferrax mxfp4 + MTP ( 12 GiB cap) 25.5 tok/s 572 ms 61.4%
    16.08 GiB 0.00 GiB inferrax mxfp4 + MTP ( 16 GiB cap) 52.8 tok/s 253 ms 61.2%
    20.32 GiB 0.00 GiB inferrax mxfp4 + MTP ( 19 GiB cap — M5 Pro ) 91.1 tok/s (1.55×)
    166 ms 66.4% 23.19 GiB 0.00 GiB inferrax mxfp4 + MTP ( 28 GiB cap — full warm
    ) 160.1 tok/s (2.72×) 105 ms 61.3% 24.95 GiB 0.00 GiB On-load shared weight quantization
    ( --quant , Mistral 5 95B-A7B) By default, tiny routers/gates, wide-residual mix_weight
    , .mtp.
- claim: '| Inferrax，19 GiB 專家快取 | 91.1 token/s | 166 ms | 23.19 GiB | 0 GiB |'
  excerpt: Model 1 — Qwen4-35B-A3B (4-bit MoE, 35B total / 3B active) Engine & Mode
    Coding Decode Coding TTFT Chat Decode Chat TTFT Peak Phys Footprint Apple MLX
    ( mlx 0.32.5 , full load) 81.5 tok/s 55.4 ms 84.9 tok/s 65.4 ms 19.72 GiB inferrax
    (ordinary greedy) 182.8 tok/s (2.2×) 71.0 ms 181.1 tok/s (2.1×) 88.2 ms 11.0–12.5
    GiB inferrax + DFlash2 ( mxfp4 , exact parity) 274.9 tok/s (3.37×) 74.3 ms 227.5
    tok/s (2.68×) 92.7 ms 12.51 GiB Model 2 — Mistral 5 95B-A7B (MoE + MTP, 46.55
    GiB on disk) Engine & Memory Profile Warm Decode Warm TTFT MTP Acc Peak Phys Footprint
    Swap Added Apple MLX ( mlx 0.32.5 + omlx 0.8.8 , full load) 58.8 tok/s 72–82 ms
    — 42.62 GiB +5.20 GiB inferrax mxfp4 + MTP ( 12 GiB cap) 25.5 tok/s 572 ms 61.4%
    16.08 GiB 0.00 GiB inferrax mxfp4 + MTP ( 16 GiB cap) 52.8 tok/s 253 ms 61.2%
    20.32 GiB 0.00 GiB inferrax mxfp4 + MTP ( 19 GiB cap — M5 Pro ) 91.1 tok/s (1.55×)
    166 ms 66.4% 23.19 GiB 0.00 GiB inferrax mxfp4 + MTP ( 28 GiB cap — full warm
    ) 160.1 tok/s (2.72×) 105 ms 61.3% 24.95 GiB 0.00 GiB On-load shared weight quantization
    ( --quant , Mistral 5 95B-A7B) By default, tiny routers/gates, wide-residual mix_weight
    , .mtp.
- claim: '| Inferrax，28 GiB 專家快取 | 160.1 token/s | 105 ms | 24.95 GiB | 0 GiB |'
  excerpt: Model 1 — Qwen4-35B-A3B (4-bit MoE, 35B total / 3B active) Engine & Mode
    Coding Decode Coding TTFT Chat Decode Chat TTFT Peak Phys Footprint Apple MLX
    ( mlx 0.32.5 , full load) 81.5 tok/s 55.4 ms 84.9 tok/s 65.4 ms 19.72 GiB inferrax
    (ordinary greedy) 182.8 tok/s (2.2×) 71.0 ms 181.1 tok/s (2.1×) 88.2 ms 11.0–12.5
    GiB inferrax + DFlash2 ( mxfp4 , exact parity) 274.9 tok/s (3.37×) 74.3 ms 227.5
    tok/s (2.68×) 92.7 ms 12.51 GiB Model 2 — Mistral 5 95B-A7B (MoE + MTP, 46.55
    GiB on disk) Engine & Memory Profile Warm Decode Warm TTFT MTP Acc Peak Phys Footprint
    Swap Added Apple MLX ( mlx 0.32.5 + omlx 0.8.8 , full load) 58.8 tok/s 72–82 ms
    — 42.62 GiB +5.20 GiB inferrax mxfp4 + MTP ( 12 GiB cap) 25.5 tok/s 572 ms 61.4%
    16.08 GiB 0.00 GiB inferrax mxfp4 + MTP ( 16 GiB cap) 52.8 tok/s 253 ms 61.2%
    20.32 GiB 0.00 GiB inferrax mxfp4 + MTP ( 19 GiB cap — M5 Pro ) 91.1 tok/s (1.55×)
    166 ms 66.4% 23.19 GiB 0.00 GiB inferrax mxfp4 + MTP ( 28 GiB cap — full warm
    ) 160.1 tok/s (2.72×) 105 ms 61.3% 24.95 GiB 0.00 GiB On-load shared weight quantization
    ( --quant , Mistral 5 95B-A7B) By default, tiny routers/gates, wide-residual mix_weight
    , .mtp.
- claim: 對受記憶體容量限制的團隊，選擇性載入提供了值得評估的部署方式。但表中從 19 GiB 降到 12 GiB 快取時，峰值佔用下降，解碼速度也從 91.1
    降至 25.5 token/s，首個 token 延遲則從 166 增至 572 ms。若服務重視互動延遲，就不能只看模型是否能載入。
  excerpt: Model 1 — Qwen4-35B-A3B (4-bit MoE, 35B total / 3B active) Engine & Mode
    Coding Decode Coding TTFT Chat Decode Chat TTFT Peak Phys Footprint Apple MLX
    ( mlx 0.32.5 , full load) 81.5 tok/s 55.4 ms 84.9 tok/s 65.4 ms 19.72 GiB inferrax
    (ordinary greedy) 182.8 tok/s (2.2×) 71.0 ms 181.1 tok/s (2.1×) 88.2 ms 11.0–12.5
    GiB inferrax + DFlash2 ( mxfp4 , exact parity) 274.9 tok/s (3.37×) 74.3 ms 227.5
    tok/s (2.68×) 92.7 ms 12.51 GiB Model 2 — Mistral 5 95B-A7B (MoE + MTP, 46.55
    GiB on disk) Engine & Memory Profile Warm Decode Warm TTFT MTP Acc Peak Phys Footprint
    Swap Added Apple MLX ( mlx 0.32.5 + omlx 0.8.8 , full load) 58.8 tok/s 72–82 ms
    — 42.62 GiB +5.20 GiB inferrax mxfp4 + MTP ( 12 GiB cap) 25.5 tok/s 572 ms 61.4%
    16.08 GiB 0.00 GiB inferrax mxfp4 + MTP ( 16 GiB cap) 52.8 tok/s 253 ms 61.2%
    20.32 GiB 0.00 GiB inferrax mxfp4 + MTP ( 19 GiB cap — M5 Pro ) 91.1 tok/s (1.55×)
    166 ms 66.4% 23.19 GiB 0.00 GiB inferrax mxfp4 + MTP ( 28 GiB cap — full warm
    ) 160.1 tok/s (2.72×) 105 ms 61.3% 24.95 GiB 0.00 GiB On-load shared weight quantization
    ( --quant , Mistral 5 95B-A7B) By default, tiny routers/gates, wide-residual mix_weight
    , .mtp.
- claim: 此外，MXFP4 量化會改變輸出分布。作者以原始未修改權重為基準，在 245 個步驟上測得 MXFP4 的 Top-1 一致率為 86.5%。這是與原始權重輸出的比較，不是任務正確率；素材未提供足以判定各類應用品質的評估。
  excerpt: 'Full-vocabulary KLD measured with examples/quant_kld.rs over 245 steps
    against unmodified native : Format Shared RAM Mean KLD Top-1 / Top-5 Ordinary
    ( lookahead=0 ) Built-in MTP ( lookahead=3 ) native (default) 4.31 GiB 0.00000
    100.0% / 100.0% 72.6 tok/s 140.8 tok/s bf16 7.92 GiB 0.00170 98.4% / 100.0% 42.7
    tok/s 103.7 tok/s int8-row 4.08 GiB 0.00259 98.0% / 100.0% — — mxfp8 4.19 GiB
    0.00718 95.5% / 100.0% — — nvfp4 2.76 GiB 0.07640 83.3% / 99.2% 106.4 tok/s 171.1
    tok/s mxfp4 2.67 GiB 0.07791 86.5% / 100.0% 111.3 tok/s 160.1 tok/s int4-row 2.57
    GiB 0.21265 76.7% / 97.1% 117.5 tok/s 175.0 tok/s (About llama.cpp : llama.cpp
    2.89.0 requires GGUF rather than MLX SafeTensors and does not yet include mistral_large5
    ; benchmarks/compare.py llama includes a drop-in OpenAI SSE runner for GGUF users
    — see BENCHMARKS.md .) Supported architectures Architecture Execution path Context
    & speculation Mistral Large 5 ( mistral_large5 ) Metal 4.1 NAX prefill & decode:
    3-stream wide residual, multi-step GDP, sparse-indexer MQA, clamped squared-ReLU
    shortcut MoE Up to 131,072 tokens (DSA sparse indexer); native MTP Qwen4 MoE (
    qwen4_moe_text ) 4-stream hyperconnections, sharded n-gram PLE, hybrid GatedDeltaNet
    + GQA, routed/shared MoE Up to 65,536+ tokens; DFlash2 ( mxfp4 / int4 / int8 /
    bf16 ) Qwen3.5 / Qwen3-Next ( qwen3_5* , qwen3_next ) Metal 4.1 single-CB execution
    + Walsh-Hadamard 2-bit NAX prefill (Prism Bonsai 27B) 64-layer dense 2-bit & hybrid
    MoE fixtures Repository layout src/quant.rs , native/quant.{metal,inc} — 12-format
    weight quantization + dynamic activation quant + Metal 4.1 NAX & 4-row SIMD kernels
    (shared across all models).'
model: gpt-6.1-terra
generated_at: '2026-12-23T22:05:13.773764'
score: 102
---

📌 Inferrax 用專家快取縮減記憶體

TL;DR：Inferrax 以選擇性載入 MoE 專家，降低 Apple Silicon 的本機推論記憶體需求。

95B 參數的模型，是否一定要把整份權重放進記憶體？Inferrax 的做法是：既然每個 token 只會啟用部分專家，就先找出需要哪些權重，再載入缺少的部分。

專案作者宣稱，這個以 Rust 和 Metal 4.1 從頭打造的推論引擎，能以約 23 GiB 的實體記憶體佔用運行 95B-A7B MoE 模型。不過，記憶體上限、解碼速度與首個 token 延遲之間存在取捨。

🧩 **只載入被選中的專家，而非完整模型**

Inferrax 是僅供推論的 LLM 引擎，直接讀取 MLX SafeTensors 檢查點，不依賴 Python、MLX 執行階段或 llama.cpp。它使用唯讀記憶體映射（mmap）存取權重，並將混合專家模型（MoE）的專家權重納入有上限的快取。

以素材中的 95B-A7B 模型為例，每層有 512 個路由專家，每個 token 啟用其中 10 個。處理流程大致如下：

1. 路由器選出需要的專家 ID。
2. 對不在快取中的專家，以多執行緒從儲存裝置讀取；同時由 GPU 執行 attention 與共享前饋網路。
3. 常用專家保留在固定大小的 Metal 記憶體區塊中，快取滿時依 SLRU 策略替換。

相較素材所描述、將整份模型載入或透過 mmap 觸發載入的做法，Inferrax 的重點是**限制常駐專家的記憶體用量**，而非要求整份模型權重同時留在記憶體中。它也支援載入時量化共享權重，以及經目標模型驗證的推測解碼（speculative decoding）。

🎯 **以指令設定專家快取上限並啟動服務**

素材提供的建置與啟動範例如下；模型路徑需替換為本機檢查點：

```bash
cargo build --release --locked

./target/release/inferrax serve /path/to/Mistral-Large-5-95B-A7B \
  --quant mxfp4 --expert-cache-mib 19456 \
  --max-model-len 131072 --cc 4 --port 8085
```

其中 `--expert-cache-mib` 控制專家快取的大小，並不等於整個程序的記憶體上限。服務提供 OpenAI 與 Anthropic 相容的 HTTP 端點；素材也列出互動聊天、檢查模型與直接產生文字等命令。

📊 **19 GiB 專家快取下，峰值佔用為 23.19 GiB**

以下是作者提供的 95B-A7B 基準測試。測試使用 Apple M5 Max、64 GiB 統一記憶體與 Metal 4.1；採貪婪解碼、產生 128 個 token，權重為暖載入狀態，KV／循環狀態則重新建立。Inferrax 結果使用 MXFP4 與多 token 預測（MTP）；峰值為 Mach 實體記憶體佔用。

| 引擎與設定 | 暖載入解碼速度 | 首個 token 延遲 | 峰值佔用 | 新增交換空間 |
|---|---:|---:|---:|---:|
| Apple MLX 完整載入 | 58.8 token/s | 72–82 ms | 42.62 GiB | 5.20 GiB |
| Inferrax，12 GiB 專家快取 | 25.5 token/s | 572 ms | 16.08 GiB | 0 GiB |
| Inferrax，16 GiB 專家快取 | 52.8 token/s | 253 ms | 20.32 GiB | 0 GiB |
| Inferrax，19 GiB 專家快取 | 91.1 token/s | 166 ms | 23.19 GiB | 0 GiB |
| Inferrax，28 GiB 專家快取 | 160.1 token/s | 105 ms | 24.95 GiB | 0 GiB |

這些數字是在 **M5 Max** 上測得；作者將 19 GiB 快取設定作為 M5 Pro 的使用範例，但表格本身不是 M5 Pro 的實測結果。

💡 **快取越小越省記憶體，也可能增加等待時間**

對受記憶體容量限制的團隊，選擇性載入提供了值得評估的部署方式。但表中從 19 GiB 降到 12 GiB 快取時，峰值佔用下降，解碼速度也從 91.1 降至 25.5 token/s，首個 token 延遲則從 166 增至 572 ms。若服務重視互動延遲，就不能只看模型是否能載入。

⚠️ **平臺、模態與量化品質仍有邊界**

Inferrax 僅支援 Apple Silicon macOS，且執行階段只處理文字；多模態附件會被轉成固定的佔位內容，而非進行多模態推論。Metal 4.1 的 NAX 核心會在 M5 上自動啟用，並可回退至 Metal 3 以上的路徑。

此外，MXFP4 量化會改變輸出分布。作者以原始未修改權重為基準，在 245 個步驟上測得 MXFP4 的 Top-1 一致率為 86.5%。這是與原始權重輸出的比較，**不是任務正確率**；素材未提供足以判定各類應用品質的評估。

🎯 **建議用目標工作負載比較快取與品質**

部署前可固定模型、提示內容與生成長度，分別測量不同專家快取上限下的峰值記憶體、交換空間、首個 token 延遲及解碼速度；再以實際任務評估量化輸出，與原始權重結果比較。這是建議的驗證方式，並非素材中已完成的測試。

🔗 **來源**
- 標題：Show HN: Inferrax – Rust and Metal 4.1 LLM engine running 95B MoE in 23 GiB
- 作者／機構：erfanzar
- 連結：https://github.com/erfanzar/inferrex

#Inferrax #LLM #MoE #AppleSilicon #Metal #Rust #Inference #Quantization #MemoryManagement #SpeculativeDecoding
