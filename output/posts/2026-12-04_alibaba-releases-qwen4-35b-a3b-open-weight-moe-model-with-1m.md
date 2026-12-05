---
title: 'Alibaba Releases Qwen4-35B-A3B: Open-Weight MoE Model With 1M Context'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/04/alibaba-qwen4-35b-a3b-open-weight-moe-1m-context/
model: gpt-6.1-terra
generated_at: '2026-12-05T00:11:23.682641'
score: 100
---

📌 Alibaba 開放百萬上下文 MoE 模型

TL;DR：Qwen4-35B-A3B 開放權重，支援多模態輸入與百萬 token 上下文。

長上下文模型不只需要能讀入大量資料，也要考量部署成本。Alibaba 的 Qwen 團隊此次發布的 Qwen4-35B-A3B，將百萬 token 上下文與混合專家架構結合，瞄準長文件分析、企業知識庫與邊緣部署等用途。

不過，團隊稱其表現「匹敵」前代預覽模型的說法，需要搭配各項評測結果解讀。

🧩 **每個 token 啟用約 3B 參數**

Qwen4-35B-A3B 是 Qwen4 家族首個開放權重模型，採用原生多模態混合專家架構（Mixture of Experts，MoE）。模型可接收文字、圖片與影片，並輸出文字；原生上下文長度為 1,048,576 tokens。

模型卡列出 40 層、2,048 的隱藏層維度，架構由同一個區塊重複 10 次組成：

1. 三層 Gated DeltaNet。
2. 一層 Qwen Sparse Attention（稀疏注意力）。
3. 每一層後接一個 MoE 區塊。

推理模式提供 xhigh、high、low 和 off 四個等級，預設為 high。模型卡建議最多使用 262,144 個推理 tokens。

📊 **自家評測勝負互見，「匹敵」並非全面領先**

Qwen 團隊宣稱，Qwen4-35B-A3B 的體積約為 Qwen3.8-Flash-Next 的三分之一，表現可與其匹敵。後者是 Qwen4 架構的預覽模型，主模型有 125B 參數，每次啟用 6B。

發布圖表中的 8 項分數由團隊自行公布；模型卡註腳指出，其中 4 項來自 Artificial Analysis 的評測。依報導整理：

- Qwen4-35B-A3B 在 8 項評測中均超過對照的 27B 稠密模型。
- 與 Qwen3.8-Flash-Next 相比，Qwen4-35B-A3B 贏得其中 3 項；在 FrontierCode 上則落後 11 分。

獨立數據目前較少。Artificial Analysis 的 Intelligence Index 給 Qwen4-35B-A3B 25 分，而同類開放模型的中位數為 9 分。

⚠️ **部署規劃不能只看 35B 名稱**

報導指出，n-gram 表使 Hub 上列出的參數量達到 57B，因此規劃儲存與記憶體需求時，不宜只看模型名稱。

Unsloth 的指南使用記憶體映射（memory mapping），將該表保留在 SSD 上，並針對 24 GB 裝置建議 UD-IQ4_XS 量化版本。這是部署選項，實際配置仍應依所選版本評估。

🎯 **從長文件需求與部署條件開始評估**

模型權重已在 Hugging Face 與 ModelScope 提供，採 Apache 2.0 授權。發布首日支援的工具包括 Transformers、vLLM、SGLang、llama.cpp、MLX 和 Ollama。

對工程師而言，可以先確認應用是否需要文字、圖片或影片輸入，以及百萬 token 上下文；再依所選推理工具、量化版本與硬體條件規劃部署。若要以它取代其他模型，則應參照實際任務評估，而非僅依「匹敵」的整體宣稱判斷。

🔗 **來源**
- 標題：Alibaba Releases Qwen4-35B-A3B: Open-Weight MoE Model With 1M Context
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/04/alibaba-qwen4-35b-a3b-open-weight-moe-1m-context/

#Alibaba #Qwen #OpenWeights #MixtureOfExperts #MultimodalAI #LongContext #SparseAttention #ModelDeployment #Quantization #LLM
