---
title: Mistral AI Releases Mistral 5 Flash and Nano Open-Weight MoE Models
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/18/mistral-5-flash-nano-open-weight-moe/
evidence_grade: B
insights:
  validation: Nano 可用單張 GPU，Flash 則需要多張 GPU Mistral 建議使用自家的 vLLM 分支部署，搭配其 tokenizer、推理與工具呼叫解析器。素材提到的
    `vllm serve` 設定包括 `--max-model-len 1048576`，並在連接埠 8000 提供 OpenAI 相容 API；建議取樣參數為
    temperature 1.0、top_p 1.0、min_p 0.005。 Nano 提供 MXFP4 權重，可在一張 H100 或 H200 上執行。Flash
    的硬體需求則列為 8 張 H100、4 張 H200、2 張 B200 或 2 張 B300。素材未交代這些配置在完整上下文長度下的吞吐量或延遲。
  facts: 評測顯示通用能力與程式代理能力各有差距 Artificial Analysis（AA）在 max 推理等級下，給 Flash 40 分、Nano
    36 分；Mistral 自家模型卡則列出 Flash 40.4 分。不同來源的分數應分開看待。 程式代理評測中，AA 列出的 Flash Terminal-Bench
    4.1 分數為 44.4，低於 DeepSeek V4.1 Flash 1214 的 53.0。AA 也測得 Flash 每個程式任務使用 17.4M tokens，對照的
    Mistral Large 4 為 9.4M tokens。 成本方面，AA 測得每個 Intelligence Index 任務的費用為 Nano 0.48
    美元、Flash 0.
  analysis: 選型需要同時看硬體、任務與授權 如果團隊希望自行部署，Nano 的單卡配置是較容易評估的起點；若考慮 Flash，則須先確認多 GPU 資源是否符合部署需求。相較於素材中採用標準
    MIT 授權的部分模型，Mistral 5 權重使用修改過的 MIT 授權：允許商業與非商業使用，但 Model-as-a-Service 營運者及年營收超過
    10 億美元的組織需要另行協議。
  limitations: 長上下文與低成本仍不能直接推論為實務優勢 現有資訊沒有提供完整上下文長度下的部署效能，也沒有拆解 shortcut MoE、GDP 混合架構或
    MTP 各自對結果的貢獻。AA 的基準分數與每任務成本，也不能直接代表所有工作負載的表現或費用。
title_zh: Mistral 5 開放權重雙模型解析
tldr: Mistral 5 推出兩款 MoE 預覽模型，提供長上下文與工具呼叫，但部署成本和授權條件需先評估。
evidence:
- claim: Mistral 5 Flash 有 422.1B 總參數，處理每個 token 時啟用 24.1B。較小的 Nano 則以 95.2B 總參數、6.7B
    啟用參數，提供可在單張 H100 或 H200 上執行的選項。
  excerpt: ''
- claim: 兩款模型均為混合專家（Mixture-of-Experts，MoE）架構，支援 1M-token 上下文、文字與影像輸入，並輸出文字。
  excerpt: Both are Mixture-of-Experts (MoE) models with a 1M-token context window.
- claim: '| 總參數 | 422.1B | 95.2B |'
  excerpt: ''
- claim: '| 每個 token 啟用參數 | 24.1B | 6.7B |'
  excerpt: ''
- claim: '- 訓練序列長度為 8,192 tokens，和模型支援的 1M-token 上下文是不同規格。'
  excerpt: Both are Mixture-of-Experts (MoE) models with a 1M-token context window.
- claim: '- 資料組成約為 Mistral 91.31%、NVIDIA 8.69%。'
  excerpt: The data mix was about 91.31% Mistral and 8.69% NVIDIA.
- claim: Mistral 建議使用自家的 vLLM 分支部署，搭配其 tokenizer、推理與工具呼叫解析器。素材提到的 `vllm serve` 設定包括
    `--max-model-len 1048576`，並在連接埠 8000 提供 OpenAI 相容 API；建議取樣參數為 temperature 1.0、top_p
    1.0、min_p 0.005。
  excerpt: Recommended sampling is temperature 1.0, top_p 1.0 and min_p 0.005.
- claim: '| Flash | 0.21 美元 | 0.025 美元 | 0.60 美元 |'
  excerpt: ''
- claim: '| Nano | 0.105 美元 | 0.0125 美元 | 0.30 美元 |'
  excerpt: ''
- claim: 程式代理評測中，AA 列出的 Flash Terminal-Bench 4.1 分數為 44.4，低於 DeepSeek V4.1 Flash 1214
    的 53.0。AA 也測得 Flash 每個程式任務使用 17.4M tokens，對照的 Mistral Large 4 為 9.4M tokens。
  excerpt: AA counted 17.4M tokens per coding task, versus 9.4M for Mistral Large
    4.
- claim: 成本方面，AA 測得每個 Intelligence Index 任務的費用為 Nano 0.48 美元、Flash 0.83 美元；這是特定評測的每任務成本，不等同於前述
    API 的每百萬 tokens 單價。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-18T21:25:43.786903'
score: 101
---

📌 Mistral 5 開放權重雙模型解析

TL;DR：Mistral 5 推出兩款 MoE 預覽模型，提供長上下文與工具呼叫，但部署成本和授權條件需先評估。

🎣 **參數總量很大，每個 token 啟用的卻只是一部分**

Mistral 5 Flash 有 422.1B 總參數，處理每個 token 時啟用 24.1B。較小的 Nano 則以 95.2B 總參數、6.7B 啟用參數，提供可在單張 H100 或 H200 上執行的選項。

兩者都支援長上下文與工具呼叫，但較低的啟用參數量，不代表部署、授權和實際任務成本可以忽略。

🧩 **512 個路由專家，搭配共享專家與混合注意力**

兩款模型均為混合專家（Mixture-of-Experts，MoE）架構，支援 1M-token 上下文、文字與影像輸入，並輸出文字。

| 規格 | Mistral 5 Flash | Mistral 5 Nano |
|---|---:|---:|
| 總參數 | 422.1B | 95.2B |
| 每個 token 啟用參數 | 24.1B | 6.7B |
| 子層數 | 92 | 72 |

兩者都有 512 個路由專家（routed experts），採用 top-10 路由，另有一個共享專家。Mistral 將設計稱為「shortcut MoE」，並使用 GDP 線性注意力混合架構；現有素材未說明這些設計的具體實作或各自貢獻。

模型從頭訓練多 token 預測（multi-token prediction，MTP），服務時使用三 token 的 MTP 推測解碼（speculative decoding）。這說明了推論採用的機制，但素材沒有提供此設計帶來的速度提升數據。

🧩 **Flash 以 30T tokens 預訓練，序列長度為 8,192**

Mistral 與 NVIDIA 透過 Nemotron Coalition 共同預訓練兩款模型，之後由 Mistral 負責後訓練；兩者都不是從既有基礎模型的檢查點開始訓練。

Flash 模型卡提供的訓練資訊包括：

- 預訓練資料量為 30T tokens，分成 21T 與 9T 兩個階段。
- 訓練序列長度為 8,192 tokens，和模型支援的 1M-token 上下文是不同規格。
- 使用 Muon 最佳化器與 MXFP8 精度。
- 資料組成約為 Mistral 91.31%、NVIDIA 8.69%。

Nano 的對應訓練細節未在素材中提供。

🎯 **Nano 可用單張 GPU，Flash 則需要多張 GPU**

Mistral 建議使用自家的 vLLM 分支部署，搭配其 tokenizer、推理與工具呼叫解析器。素材提到的 `vllm serve` 設定包括 `--max-model-len 1048576`，並在連接埠 8000 提供 OpenAI 相容 API；建議取樣參數為 temperature 1.0、top_p 1.0、min_p 0.005。

Nano 提供 MXFP4 權重，可在一張 H100 或 H200 上執行。Flash 的硬體需求則列為 8 張 H100、4 張 H200、2 張 B200 或 2 張 B300。素材未交代這些配置在完整上下文長度下的吞吐量或延遲。

兩款模型也提供 API，名稱分別為 `mistral-5-flash` 與 `mistral-5-nano`。每百萬 tokens 的價格如下：

| 模型 | 輸入 | 快取輸入 | 輸出 |
|---|---:|---:|---:|
| Flash | 0.21 美元 | 0.025 美元 | 0.60 美元 |
| Nano | 0.105 美元 | 0.0125 美元 | 0.30 美元 |

兩者支援工具呼叫，以及 low、high、max 三種推理等級；預設為 high。模型卡列出支援 49 種語言。

📊 **評測顯示通用能力與程式代理能力各有差距**

Artificial Analysis（AA）在 max 推理等級下，給 Flash 40 分、Nano 36 分；Mistral 自家模型卡則列出 Flash 40.4 分。不同來源的分數應分開看待。

程式代理評測中，AA 列出的 Flash Terminal-Bench 4.1 分數為 44.4，低於 DeepSeek V4.1 Flash 1214 的 53.0。AA 也測得 Flash 每個程式任務使用 17.4M tokens，對照的 Mistral Large 4 為 9.4M tokens。

成本方面，AA 測得每個 Intelligence Index 任務的費用為 Nano 0.48 美元、Flash 0.83 美元；這是特定評測的每任務成本，不等同於前述 API 的每百萬 tokens 單價。

💡 **選型需要同時看硬體、任務與授權**

如果團隊希望自行部署，Nano 的單卡配置是較容易評估的起點；若考慮 Flash，則須先確認多 GPU 資源是否符合部署需求。相較於素材中採用標準 MIT 授權的部分模型，Mistral 5 權重使用修改過的 MIT 授權：允許商業與非商業使用，但 Model-as-a-Service 營運者及年營收超過 10 億美元的組織需要另行協議。

⚠️ **長上下文與低成本仍不能直接推論為實務優勢**

現有資訊沒有提供完整上下文長度下的部署效能，也沒有拆解 shortcut MoE、GDP 混合架構或 MTP 各自對結果的貢獻。AA 的基準分數與每任務成本，也不能直接代表所有工作負載的表現或費用。

🎯 **建議用相同任務與推理等級進行比較**

導入前可選取一小組實際任務，固定輸入、工具設定與推理等級，比較兩款模型的任務成功率、token 用量、延遲與總成本。若要自行部署，另行量測目標 GPU 配置與上下文長度，並先確認授權是否適用。這些是建議驗證項目，並非已完成的測試。

🔗 **來源**
- 標題：Mistral AI Releases Mistral 5 Flash and Nano Open-Weight MoE Models
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/18/mistral-5-flash-nano-open-weight-moe/

#MistralAI #OpenWeights #MoE #LLM #AIInference #SpeculativeDecoding #MultiTokenPrediction #AgenticAI #ModelServing #GPU
