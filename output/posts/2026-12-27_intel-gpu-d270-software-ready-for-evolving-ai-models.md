---
title: 'Intel GPU D270: Software Ready for Evolving AI Models'
source: Hacker News
url: https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/gpu-d270-frontier-ai-models.html
evidence_grade: A
insights:
  facts: 單卡測試兼顧兩種服務情境，但未提供跨硬體對照 以下數據由 Intel 提供，兩種情境均使用單張 D270、Qwen4-35B-A3B 的 MXFP4
    量化版本、8K 輸入與 1K 輸出 token 工作負載，並開啟 MTP；Intel 表示 SGLang 與 vLLM 皆達到以下結果。 | 服務情境 |
    輸出吞吐量 | 平均每輸出 token 時間（TPOT） | |---|---:|---:| | 互動式推論 | 接近每秒 1,000 tokens | 低於
    8 毫秒 | | 高吞吐量服務 | 超過每秒 2,000 tokens | 低於 30 毫秒 | 這兩組數據呈現吞吐量與延遲的取捨，但摘要未提供各情境的完整並行設定，也未提供其他
    GPU 的對照結果，因此無法據此判定 D270 相對其他硬體的優劣。
  analysis: 多框架支援有助整合，最佳化仍依賴模型特性 Intel 也展示了多個模型在 D270 上執行，其中 Qwen4-35B-A3B 使用單卡與 vLLM，其他展示則使用不同的框架與
    GPU 數量。如果團隊已採用 SGLang 或 vLLM，這些展示與 Qwen4 測試可作為評估相容性的起點。 但從 Qwen4 的最佳化方式來看，部分工作針對模型架構及其驗證、取樣成本設計。若團隊要部署其他模型，不能假定相同最佳化或效能表現會直接適用。
  limitations: 展示證明模型可執行，尚不足以比較部署成本 繪製 SVG 的展示使用相同提示，但模型、框架、精度設定與 GPU 數量並不一致，不能拿來直接比較模型品質或硬體效能。
    此外，素材未提供量化前後的模型品質、不同上下文長度下的效能、實測能耗或部署成本。480GB 記憶體規格與 350 瓦功耗範圍，也不能直接換算成特定工作負載的實際成本或能源效率。
  validation: 建議用目標工作負載驗證延遲與吞吐量 若要評估 D270 是否適合既有服務，建議固定模型、量化格式、輸入與輸出長度及請求並行設定，再比較
    SGLang、vLLM 與 MTP 開關。決策指標可包括輸出吞吐量、TPOT 與模型輸出品質；若也要比較部署成本，則需另行量測實際能耗與資源使用情況。
title_zh: Intel D270 推論效能與軟體解析
tldr: Intel 公布 D270 推論數據，軟體最佳化是評估重點。
evidence:
- claim: '- 最高 480GB LPDDR5X 記憶體。'
  excerpt: 'Built on Intel’s X e 3P architecture, D270 combines: High memory capacity:
    Up to 480GB of LPDDR5X memory, providing flexibility for large models, long-context
    workloads and concurrent inference.'
- claim: Intel 以 Qwen4-35B-A3B 說明 D270 的軟體最佳化。該模型結合線性注意力（linear attention）、稀疏注意力（sparse
    attention）、hyper-connections 與 256 個專家的混合專家架構（Mixture of Experts，MoE）。
  excerpt: 'Keeping pace with frontier model innovation Intel continues to expand
    model support across its GPU portfolio, including Intel GPU D270, enabling the
    latest generation of AI models: Mistralai Mistral-5-Nano Mistralai Mistral-5-Flash
    Thinkingmachines Inkling-2-Mini Mistralai Mistral-Large-4 Reflection Beam-1.0
    RecursiveSI Flint Amazon-FMR Ergo Qwen4-35B-A3B DeepSeek V4.1 Flash 1214 Muse
    Glimmer 1.5 These models reflect the increasing diversity of the AI landscape,
    spanning different model architectures, execution patterns, and inference requirements.'
- claim: '- 多 token 預測（multi-token prediction，MTP）：模型原生具備 MTP head。Intel 指出，線性注意力層與
    248K token 詞彙表使驗證和取樣成為主要成本；SGLang 因此加入專用驗證核心、分列取樣核心，以及 GPU 端狀態提交，避免草稿與驗證迴圈等待主機端。'
  excerpt: Its linear-attention layers and 248K-token vocabulary make verification
    and sampling the main costs.
- claim: 以下數據由 Intel 提供，兩種情境均使用單張 D270、Qwen4-35B-A3B 的 MXFP4 量化版本、8K 輸入與 1K 輸出 token
    工作負載，並開啟 MTP；Intel 表示 SGLang 與 vLLM 皆達到以下結果。
  excerpt: Single Intel GPU D270, Qwen4-35B-A3B with MXFP4 quantization, 8K input
    / 1K output workload, MTP ON.
- claim: MTP 指標方面，SGLang 的接受長度為 2.82，草稿 token 接受率約 60.5%；vLLM 分別為 2.60 與約 53.3%。Intel
    提到圖表比較了 MTP 開關，但提供的文字沒有列出關閉 MTP 時的具體數值，無法計算其效能增益。
  excerpt: ''
- claim: Intel 也展示了多個模型在 D270 上執行，其中 Qwen4-35B-A3B 使用單卡與 vLLM，其他展示則使用不同的框架與 GPU 數量。如果團隊已採用
    SGLang 或 vLLM，這些展示與 Qwen4 測試可作為評估相容性的起點。
  excerpt: 'Keeping pace with frontier model innovation Intel continues to expand
    model support across its GPU portfolio, including Intel GPU D270, enabling the
    latest generation of AI models: Mistralai Mistral-5-Nano Mistralai Mistral-5-Flash
    Thinkingmachines Inkling-2-Mini Mistralai Mistral-Large-4 Reflection Beam-1.0
    RecursiveSI Flint Amazon-FMR Ergo Qwen4-35B-A3B DeepSeek V4.1 Flash 1214 Muse
    Glimmer 1.5 These models reflect the increasing diversity of the AI landscape,
    spanning different model architectures, execution patterns, and inference requirements.'
- claim: 此外，素材未提供量化前後的模型品質、不同上下文長度下的效能、實測能耗或部署成本。480GB 記憶體規格與 350 瓦功耗範圍，也不能直接換算成特定工作負載的實際成本或能源效率。
  excerpt: 'Built on Intel’s X e 3P architecture, D270 combines: High memory capacity:
    Up to 480GB of LPDDR5X memory, providing flexibility for large models, long-context
    workloads and concurrent inference.'
model: gpt-6.1-terra
generated_at: '2026-12-27T21:34:52.928821'
score: 56
---

📌 Intel D270 推論效能與軟體解析

TL;DR：Intel 公布 D270 推論數據，軟體最佳化是評估重點。

同一張 GPU，能否同時兼顧互動速度與大量請求？Intel 公布的 D270 測試給出了兩組數據：一組側重較低的輸出延遲，另一組則追求更高吞吐量。

不過，這些數字是在特定模型、量化格式與工作負載下測得，不能直接當成所有模型或部署情境的效能保證。

🤔 **D270 以大記憶體與推論部署為設計重點**

Intel 表示，即將推出的 GPU D270 採用 Xe 3P 架構，設計重點包括：

- 最高 480GB LPDDR5X 記憶體。
- 針對低精度 AI 工作負載設計的運算架構。
- 350 瓦功耗範圍。
- 標準 PCIe 外型與氣冷設計，目標是簡化既有資料中心的整合。

Intel 同時強調開放軟體生態系，包括與既有 AI 框架整合，以及透過共同的 Xe 軟體架構支援 Intel GPU 平臺之間的可攜性。對工程師而言，硬體容量之外，模型能否啟用、推論框架是否支援，以及端到端效能如何，都是部署時需要確認的問題。

🧩 **量化快取與融合核心減少推論負擔**

Intel 以 Qwen4-35B-A3B 說明 D270 的軟體最佳化。該模型結合線性注意力（linear attention）、稀疏注意力（sparse attention）、hyper-connections 與 256 個專家的混合專家架構（Mixture of Experts，MoE）。

Intel 描述的最佳化涵蓋數個層次：

- **量化運算與快取**：MoE 層使用 MXFP4 W4A4 的矩陣乘法；鍵值快取（KV cache）也使用 MXFP4，而稀疏注意力索引器的鍵使用 FP8。
- **直接讀取量化快取**：注意力運算核心直接讀取量化後的快取，避免額外處理步驟。Intel 表示，相較 BF16，快取約可容納三倍的 token；這是容量比較，不是吞吐量提升倍數。
- **融合 MoE 核心**：在解碼階段，單次核心啟動即可執行整個 MoE 層，包含路由與共享專家。
- **多 token 預測（multi-token prediction，MTP）**：模型原生具備 MTP head。Intel 指出，線性注意力層與 248K token 詞彙表使驗證和取樣成為主要成本；SGLang 因此加入專用驗證核心、分列取樣核心，以及 GPU 端狀態提交，避免草稿與驗證迴圈等待主機端。

這些最佳化顯示，效能不只取決於 GPU 規格，也取決於模型特性、記憶體配置與推論執行環境的配合。

📊 **單卡測試兼顧兩種服務情境，但未提供跨硬體對照**

以下數據由 Intel 提供，兩種情境均使用單張 D270、Qwen4-35B-A3B 的 MXFP4 量化版本、8K 輸入與 1K 輸出 token 工作負載，並開啟 MTP；Intel 表示 SGLang 與 vLLM 皆達到以下結果。

| 服務情境 | 輸出吞吐量 | 平均每輸出 token 時間（TPOT） |
|---|---:|---:|
| 互動式推論 | 接近每秒 1,000 tokens | 低於 8 毫秒 |
| 高吞吐量服務 | 超過每秒 2,000 tokens | 低於 30 毫秒 |

這兩組數據呈現吞吐量與延遲的取捨，但摘要未提供各情境的完整並行設定，也未提供其他 GPU 的對照結果，因此無法據此判定 D270 相對其他硬體的優劣。

MTP 指標方面，SGLang 的接受長度為 2.82，草稿 token 接受率約 60.5%；vLLM 分別為 2.60 與約 53.3%。Intel 提到圖表比較了 MTP 開關，但提供的文字沒有列出關閉 MTP 時的具體數值，無法計算其效能增益。

💡 **多框架支援有助整合，最佳化仍依賴模型特性**

Intel 也展示了多個模型在 D270 上執行，其中 Qwen4-35B-A3B 使用單卡與 vLLM，其他展示則使用不同的框架與 GPU 數量。如果團隊已採用 SGLang 或 vLLM，這些展示與 Qwen4 測試可作為評估相容性的起點。

但從 Qwen4 的最佳化方式來看，部分工作針對模型架構及其驗證、取樣成本設計。若團隊要部署其他模型，不能假定相同最佳化或效能表現會直接適用。

⚠️ **展示證明模型可執行，尚不足以比較部署成本**

繪製 SVG 的展示使用相同提示，但模型、框架、精度設定與 GPU 數量並不一致，不能拿來直接比較模型品質或硬體效能。

此外，素材未提供量化前後的模型品質、不同上下文長度下的效能、實測能耗或部署成本。480GB 記憶體規格與 350 瓦功耗範圍，也不能直接換算成特定工作負載的實際成本或能源效率。

🎯 **建議用目標工作負載驗證延遲與吞吐量**

若要評估 D270 是否適合既有服務，建議固定模型、量化格式、輸入與輸出長度及請求並行設定，再比較 SGLang、vLLM 與 MTP 開關。決策指標可包括輸出吞吐量、TPOT 與模型輸出品質；若也要比較部署成本，則需另行量測實際能耗與資源使用情況。

🔗 **來源**
- 標題：Intel GPU D270: Software Ready for Evolving AI Models
- 作者／機構：peter_d_sherman
- 連結：https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/gpu-d270-frontier-ai-models.html

#Intel #GPU #AIInference #LLM #Qwen #SGLang #vLLM #Quantization #MixtureOfExperts #MultiTokenPrediction
