---
title: 'Aleph Alpha Releases Bienenelfe-Mini: 11.9B MoE, 0.65B Active Params'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/13/aleph-alpha-bienenelfe-mini-moe-model/
evidence_grade: B
insights:
  validation: 部署前先區分原生上下文與外推長度 模型支援四種推理強度：none、low、medium、high，也支援工具呼叫。原生上下文長度為 262,144
    token，外推可達 1,048,576 token；Aleph Alpha 建議複雜任務維持在 262,144 token 以內。 伺服端可透過 3 版以上的
    `aleph-alpha-inference` 套件使用 vLLM，並啟用 FP8 KV cache 及 `bienenelfe1` 推理與工具呼叫解析器。建議取樣設定為
    temperature 1.0、top_p 0.99、top_k 128。不支援 FP8 的 GPU 可使用 `rl-step2000-bf16` 版本。
    筆電或 CPU 環境則可使用 GGUF 格式，透過 llama.
  facts: 自報評測中，後訓練模型整體得分為 65.5 以下數據來自 Aleph Alpha 自有評測框架，屬團隊自報結果；素材未提供評測任務與指標細節： |
    後訓練模型 | 整體得分 | |---|---:| | Bienenelfe-Mini | 65.5 | | Qwen3.5 4B | 59.4 | | MiniCPM5
    2B | 57.7 | | Inkling 2 Mini | 77.5 | Bienenelfe-Mini 的英語、德語得分分別為 63.0 和 68.0。其預訓練基礎模型的整體得分為
    71.0；素材未說明基礎模型與後訓練模型的評測是否能直接比較。 量化方面，素材列出的整體分數變化為：Q6_K 上升 0.2 分、Q4_K_M 下降 2.0
    分、IQ3_XXS 下降 13.
  analysis: 適合評估雙語與推理設定，但部署成本仍須實測 如果團隊需要英德雙語、工具呼叫及可調整推理強度的開放權重模型，Bienenelfe-Mini 可作為評估對象。若考慮量化部署，自報結果顯示不同量化格式的分數變化差異很大，選擇時需要在資源需求與任務品質之間取捨。
  limitations: 啟用參數不等於完整部署需求 每 token 啟用 6.5 億參數，不代表部署只需容納這部分權重；素材也未提供實際推論記憶體、延遲或吞吐量數據。團隊宣稱
    RL 訓練可放在單一節點的 8 張 A100 或 H100 GPU 上，但這是訓練條件，不能直接視為推論需求。 此外，現有比較來自單一自報評測框架，且缺少任務與指標細節，尚不足以判斷模型在特定應用中的表現。
title_zh: Aleph Alpha 雙語稀疏模型解析
tldr: Bienenelfe-Mini 開放權重，以稀疏 MoE 降低每 token 啟用的參數量。
evidence:
- claim: 伺服端可透過 3 版以上的 `aleph-alpha-inference` 套件使用 vLLM，並啟用 FP8 KV cache 及 `bienenelfe1`
    推理與工具呼叫解析器。建議取樣設定為 temperature 1.0、top_p 0.99、top_k 128。不支援 FP8 的 GPU 可使用 `rl-step2000-bf16`
    版本。
  excerpt: Recommended sampling is temperature 1.0, top_p 0.99 and top_k 128.
- claim: '| Qwen3.5 4B | 59.4 |'
  excerpt: Qwen3.5 4B scores 59.4, and MiniCPM5 2B scores 57.7.
- claim: '| MiniCPM5 2B | 57.7 |'
  excerpt: Qwen3.5 4B scores 59.4, and MiniCPM5 2B scores 57.7.
- claim: 量化方面，素材列出的整體分數變化為：Q6_K 上升 0.2 分、Q4_K_M 下降 2.0 分、IQ3_XXS 下降 13.4 分；未交代更完整的測試條件。訓練運算量約為
    5.05×10²² FLOPs，合成資料生成另使用約 1.35×10²³ FLOPs。
  excerpt: Q6_K moves the overall score by +0.2.
model: gpt-6.1-terra
generated_at: '2026-12-14T07:09:51.088851'
score: 92
---

📌 Aleph Alpha 雙語稀疏模型解析

TL;DR：Bienenelfe-Mini 開放權重，以稀疏 MoE 降低每 token 啟用的參數量。

一個有 119 億參數的模型，處理每個 token 時卻只啟用 6.5 億參數。這代表它很小嗎？答案取決於你看的是總參數，還是每次運算啟用的參數。

Aleph Alpha 推出的 Bienenelfe-Mini 是英德雙語語言模型，採 Apache 2.0 授權並開放權重。它同時是 Bienenelfe 家族中最小的成員，團隊曾用它作為建構 Bienenelfe 1.0 與 1.1 時的代理模型。

🧩 **每層都有專家，但每個 token 只選用一部分**

Bienenelfe-Mini 採用稀疏混合專家（mixture-of-experts，MoE）架構，共有 50 層，且每一層都是 MoE 層：

- 每層包含 384 個路由專家，以及 1 個共享專家。
- 路由器（router）針對每個 token 選取 6 個路由專家。
- 專家隱藏層大小為 192，模型維度為 1,024。

與每個 token 都使用全部參數的做法相比，稀疏 MoE 的差異在於：**總參數量與每次啟用的參數量分開計算**。因此，119 億總參數和 6.5 億啟用參數描述的是不同規格，不能直接互換。

注意力（attention）則混合兩種形式：滑動視窗 attention 使用 512 token 視窗，每第 5 層使用完整 attention，兩者比例為 4:1。模型也使用分組查詢注意力（grouped-query attention），包含 20 個 query head 和 2 個 KV head，並對每個 head 的 Q、K 進行正規化。

🧩 **完整訓練管線讓小模型成為開發代理**

Aleph Alpha 部落格指出，簡短的消融測試無法測試完整管線，因此團隊使用這個較小但完整的模型作為代理。其訓練流程包括：

1. 從頭預訓練，使用約 10 兆 token。
2. 中期訓練加入 2 兆 token，再加入 1,000 億個長上下文 token。
3. 後訓練以約 2,680 億 token 進行監督式微調（SFT），共 8,000 步。
4. 接著進行 2,000 步強化學習（RL）；第二次 RL 加入來自 Bienenelfe 1.1 的策略內蒸餾（on-policy distillation，OPD）。

最佳化器方面，二維主幹權重使用 Muon，其餘部分使用 AdamW。部落格也表示，Bienenelfe 1.1 的推理長度懲罰是在這個模型上開發的。

🎯 **部署前先區分原生上下文與外推長度**

模型支援四種推理強度：none、low、medium、high，也支援工具呼叫。原生上下文長度為 262,144 token，外推可達 1,048,576 token；Aleph Alpha 建議複雜任務維持在 262,144 token 以內。

伺服端可透過 3 版以上的 `aleph-alpha-inference` 套件使用 vLLM，並啟用 FP8 KV cache 及 `bienenelfe1` 推理與工具呼叫解析器。建議取樣設定為 temperature 1.0、top_p 0.99、top_k 128。不支援 FP8 的 GPU 可使用 `rl-step2000-bf16` 版本。

筆電或 CPU 環境則可使用 GGUF 格式，透過 llama.cpp、Ollama 或 LM Studio 執行。

📊 **自報評測中，後訓練模型整體得分為 65.5**

以下數據來自 Aleph Alpha 自有評測框架，屬團隊自報結果；素材未提供評測任務與指標細節：

| 後訓練模型 | 整體得分 |
|---|---:|
| Bienenelfe-Mini | 65.5 |
| Qwen3.5 4B | 59.4 |
| MiniCPM5 2B | 57.7 |
| Inkling 2 Mini | 77.5 |

Bienenelfe-Mini 的英語、德語得分分別為 63.0 和 68.0。其預訓練基礎模型的整體得分為 71.0；素材未說明基礎模型與後訓練模型的評測是否能直接比較。

量化方面，素材列出的整體分數變化為：Q6_K 上升 0.2 分、Q4_K_M 下降 2.0 分、IQ3_XXS 下降 13.4 分；未交代更完整的測試條件。訓練運算量約為 5.05×10²² FLOPs，合成資料生成另使用約 1.35×10²³ FLOPs。

💡 **適合評估雙語與推理設定，但部署成本仍須實測**

如果團隊需要英德雙語、工具呼叫及可調整推理強度的開放權重模型，Bienenelfe-Mini 可作為評估對象。若考慮量化部署，自報結果顯示不同量化格式的分數變化差異很大，選擇時需要在資源需求與任務品質之間取捨。

⚠️ **啟用參數不等於完整部署需求**

每 token 啟用 6.5 億參數，不代表部署只需容納這部分權重；素材也未提供實際推論記憶體、延遲或吞吐量數據。團隊宣稱 RL 訓練可放在單一節點的 8 張 A100 或 H100 GPU 上，但這是訓練條件，不能直接視為推論需求。

此外，現有比較來自單一自報評測框架，且缺少任務與指標細節，尚不足以判斷模型在特定應用中的表現。

🎯 **建議用相同任務比較量化與推理強度**

實務驗證可先選一組代表性的英德任務，固定提示詞、上下文長度與取樣設定，比較不同量化格式；再固定量化格式，分別測試四種推理強度。建議同時記錄任務品質、延遲與記憶體使用量，再決定部署配置。

🔗 **來源**
- 標題：Aleph Alpha Releases Bienenelfe-Mini: 11.9B MoE, 0.65B Active Params
- 作者／機構：Michal Sutter／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/13/aleph-alpha-bienenelfe-mini-moe-model/

#AlephAlpha #BienenelfeMini #MixtureOfExperts #OpenWeights #LanguageModels #BilingualAI #LongContext #ModelQuantization #ModelDeployment #ReinforcementLearning
