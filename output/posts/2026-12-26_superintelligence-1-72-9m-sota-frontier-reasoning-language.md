---
title: 'Superintelligence 1: 72.9M SOTA frontier reasoning language model'
source: Hacker News
url: https://github.com/CyberTofue/Superintelligence-1
evidence_grade: B
insights:
  validation: 可用 README 指令重現部分基準測試 README 提供以下評測方式，涵蓋 ARC、HellaSwag、PIQA、WinoGrande
    與 SciQ；這組指令不包含 GSM8K 或 MATH-500： ```bash pip install lm-eval accelerate lm_eval
    --model hf \ --model_args pretrained=plasmova/Superintelligence-1,trust_remote_code=True,dtype=bfloat16
    \ --tasks arc_easy,arc_challenge,hellaswag,piqa,winogrande,sciq \ --batch_size
    64 ``` 指令會啟用
  facts: README 列出的單次作答分數，部分高於較大模型 下表為專案提供的 v1.1.0 基準結果，分數單位皆為百分比；比較基準與數值同樣來自 README。
    | 基準測試 | Superintelligence 1 | README 列出的比較模型 | |---|---:|---| | GSM8K | 18.95%
    | GPT-3 175B：15.6%；Gemma 1 2B：17.7% | | MATH-500 | 4.00% | Llama-2 13B：3.9% |
    | ARC-Challenge | 27.30% | BLOOM 1.7B：26.9%；Pythia 1B：26.5% | | SciQ | 79.40%
    | OPT-125M：75.
  analysis: 小模型實驗可參考，但不能只看參數量 若團隊關注數學或科學推理，這個專案可作為研究小模型架構與後訓練流程的起點。不過，較少參數是否能帶來實際部署優勢，仍需衡量目標環境中的表現；素材沒有提供延遲、記憶體使用量或推論成本數據。
  limitations: 資料切分與比較公平性仍需釐清 README 將 GSM8K 和 SciQ 列為 SFT 資料來源，也列出這些基準的測試分數；它另提及保留資料評估，但素材未完整交代各資料集的訓練與測試切分。這不足以判定存在資料洩漏，也不足以排除評測重疊的可能。
title_zh: 7200 萬參數模型挑戰數學推理
tldr: Superintelligence 1 以小模型挑戰推理任務，評測前仍須確認資料切分與測試條件。
evidence:
- claim: Superintelligence 1 是參數量為 72.9M 的推理語言模型。README 指出，模型以 20B tokens 進行預訓練，並在數學、科學等基準測試中超過部分更大的模型。
  excerpt: Superintelligence 1 is a 72.9M-parameter frontier reasoning language model
    trained on just 20B tokens .
- claim: 2. 監督式微調（supervised fine-tuning，SFT）：使用精簡的思維鏈（chain-of-thought，CoT）與多輪對話蒸餾資料，其中列有
    GSM8K、SciQ 等資料集。
  excerpt: Benchmarks Superintelligence 1 ( v1.1.0 , 72.9M params, 20B tokens) beats
    every major open model under 400M on GSM8K math reasoning alongside Gemma 1 2B
    , TinyLlama 1.1B , Qwen1.5 0.5B , Falcon 7B , Llama-2 7B , LLaMA-1 13B , LaMDA
    137B , and GPT-3 175B , while also beating Llama-2 13B on single-try competition
    math ( MATH-500 ) and BLOOM 1.7B / Pythia 1B on ARC-Challenge .
- claim: README 提供以下評測方式，涵蓋 ARC、HellaSwag、PIQA、WinoGrande 與 SciQ；這組指令不包含 GSM8K 或 MATH-500：
  excerpt: Benchmarks Superintelligence 1 ( v1.1.0 , 72.9M params, 20B tokens) beats
    every major open model under 400M on GSM8K math reasoning alongside Gemma 1 2B
    , TinyLlama 1.1B , Qwen1.5 0.5B , Falcon 7B , Llama-2 7B , LLaMA-1 13B , LaMDA
    137B , and GPT-3 175B , while also beating Llama-2 13B on single-try competition
    math ( MATH-500 ) and BLOOM 1.7B / Pythia 1B on ARC-Challenge .
- claim: '| GSM8K | 18.95% | GPT-3 175B：15.6%；Gemma 1 2B：17.7% |'
  excerpt: Benchmark Superintelligence 1 (72.9M) Notable Larger & Peer Models Beaten
    GSM8K 18.95% (23.58% with 8-try voting) LLaMA-1 13B (17.8%, 178x), Gemma 1 2B
    (17.7%, 27x), MobileLLM-R1 140M (16.3%, 210x data), GPT-3 175B (15.6%, 2,400x),
    Llama-2 7B (14.6%, 96x), LaMDA 137B (14.3%, 1,879x), Qwen1.5 0.5B (12.2%, 7x),
    LLaMA-1 7B (11.0%), SmolLM2 360M (7.4%, 200x data), Falcon 7B (6.8%), TinyLlama
    1.1B (1.4%, 150x data), Gemma 3 270M (1.4%, 300x data), SmolLM2 135M (1.4%) MATH-500
    4.00% (7.20% maj@8 · 19.00% pass@8) Single-try beats Llama-2 13B (3.9%, 178x),
    LLaMA-1 13B (3.9%), LLaMA-1 7B (2.9%), Llama-2 7B (2.5%), PaLM 8B (1.5%); 8-try
    voting also beats GPT-3 175B (5.2%) & MobileLLM-R1 140M Base (4.6%) ARC-Challenge
    27.30% BLOOM 1.7B (26.9%, 23x), Pythia 1B (26.5%, 14x), BLOOM 1.1B (25.7%, 15x),
    Pythia 410M (24.3%), BLOOM 560M (24.1%), OPT-350M (23.9%), Pythia 160M (23.3%),
    OPT-125M (22.8%), GPT-2 124M (22.7%), Pythia 70M (22.1%) SciQ 79.40% OPT-125M
    (75.1%), OPT-350M (74.8%, 4.8x), Pythia 160M (74.1%), Pythia 70M (60.1%), GPT-Neo
    125M (55.0%) ARC-Easy 47.52% OPT-350M (44.0%, 4.8x), GPT-2 124M (43.8%), Pythia
    160M (43.5%), OPT-125M (43.5%), GPT-Neo 125M (38.5%), Pythia 70M (37.4%) WinoGrande
    50.91% BLOOM 560M (50.4%, 7.7x), OPT-125M (50.3%), GPT-Neo 125M (49.1%), GPT-2
    124M (48.5%) HellaSwag 31.79% OPT-125M (31.3%), GPT-2 124M (31.1%), Pythia 160M
    (30.2%), Pythia 70M (27.3%) PIQA 58.71% Pythia 70M (53.2%) Reproduce Benchmarks
    pip install lm-eval accelerate
- claim: '| MATH-500 | 4.00% | Llama-2 13B：3.9% |'
  excerpt: Benchmark Superintelligence 1 (72.9M) Notable Larger & Peer Models Beaten
    GSM8K 18.95% (23.58% with 8-try voting) LLaMA-1 13B (17.8%, 178x), Gemma 1 2B
    (17.7%, 27x), MobileLLM-R1 140M (16.3%, 210x data), GPT-3 175B (15.6%, 2,400x),
    Llama-2 7B (14.6%, 96x), LaMDA 137B (14.3%, 1,879x), Qwen1.5 0.5B (12.2%, 7x),
    LLaMA-1 7B (11.0%), SmolLM2 360M (7.4%, 200x data), Falcon 7B (6.8%), TinyLlama
    1.1B (1.4%, 150x data), Gemma 3 270M (1.4%, 300x data), SmolLM2 135M (1.4%) MATH-500
    4.00% (7.20% maj@8 · 19.00% pass@8) Single-try beats Llama-2 13B (3.9%, 178x),
    LLaMA-1 13B (3.9%), LLaMA-1 7B (2.9%), Llama-2 7B (2.5%), PaLM 8B (1.5%); 8-try
    voting also beats GPT-3 175B (5.2%) & MobileLLM-R1 140M Base (4.6%) ARC-Challenge
    27.30% BLOOM 1.7B (26.9%, 23x), Pythia 1B (26.5%, 14x), BLOOM 1.1B (25.7%, 15x),
    Pythia 410M (24.3%), BLOOM 560M (24.1%), OPT-350M (23.9%), Pythia 160M (23.3%),
    OPT-125M (22.8%), GPT-2 124M (22.7%), Pythia 70M (22.1%) SciQ 79.40% OPT-125M
    (75.1%), OPT-350M (74.8%, 4.8x), Pythia 160M (74.1%), Pythia 70M (60.1%), GPT-Neo
    125M (55.0%) ARC-Easy 47.52% OPT-350M (44.0%, 4.8x), GPT-2 124M (43.8%), Pythia
    160M (43.5%), OPT-125M (43.5%), GPT-Neo 125M (38.5%), Pythia 70M (37.4%) WinoGrande
    50.91% BLOOM 560M (50.4%, 7.7x), OPT-125M (50.3%), GPT-Neo 125M (49.1%), GPT-2
    124M (48.5%) HellaSwag 31.79% OPT-125M (31.3%), GPT-2 124M (31.1%), Pythia 160M
    (30.2%), Pythia 70M (27.3%) PIQA 58.71% Pythia 70M (53.2%) Reproduce Benchmarks
    pip install lm-eval accelerate
- claim: '| ARC-Challenge | 27.30% | BLOOM 1.7B：26.9%；Pythia 1B：26.5% |'
  excerpt: Benchmark Superintelligence 1 (72.9M) Notable Larger & Peer Models Beaten
    GSM8K 18.95% (23.58% with 8-try voting) LLaMA-1 13B (17.8%, 178x), Gemma 1 2B
    (17.7%, 27x), MobileLLM-R1 140M (16.3%, 210x data), GPT-3 175B (15.6%, 2,400x),
    Llama-2 7B (14.6%, 96x), LaMDA 137B (14.3%, 1,879x), Qwen1.5 0.5B (12.2%, 7x),
    LLaMA-1 7B (11.0%), SmolLM2 360M (7.4%, 200x data), Falcon 7B (6.8%), TinyLlama
    1.1B (1.4%, 150x data), Gemma 3 270M (1.4%, 300x data), SmolLM2 135M (1.4%) MATH-500
    4.00% (7.20% maj@8 · 19.00% pass@8) Single-try beats Llama-2 13B (3.9%, 178x),
    LLaMA-1 13B (3.9%), LLaMA-1 7B (2.9%), Llama-2 7B (2.5%), PaLM 8B (1.5%); 8-try
    voting also beats GPT-3 175B (5.2%) & MobileLLM-R1 140M Base (4.6%) ARC-Challenge
    27.30% BLOOM 1.7B (26.9%, 23x), Pythia 1B (26.5%, 14x), BLOOM 1.1B (25.7%, 15x),
    Pythia 410M (24.3%), BLOOM 560M (24.1%), OPT-350M (23.9%), Pythia 160M (23.3%),
    OPT-125M (22.8%), GPT-2 124M (22.7%), Pythia 70M (22.1%) SciQ 79.40% OPT-125M
    (75.1%), OPT-350M (74.8%, 4.8x), Pythia 160M (74.1%), Pythia 70M (60.1%), GPT-Neo
    125M (55.0%) ARC-Easy 47.52% OPT-350M (44.0%, 4.8x), GPT-2 124M (43.8%), Pythia
    160M (43.5%), OPT-125M (43.5%), GPT-Neo 125M (38.5%), Pythia 70M (37.4%) WinoGrande
    50.91% BLOOM 560M (50.4%, 7.7x), OPT-125M (50.3%), GPT-Neo 125M (49.1%), GPT-2
    124M (48.5%) HellaSwag 31.79% OPT-125M (31.3%), GPT-2 124M (31.1%), Pythia 160M
    (30.2%), Pythia 70M (27.3%) PIQA 58.71% Pythia 70M (53.2%) Reproduce Benchmarks
    pip install lm-eval accelerate
- claim: '| SciQ | 79.40% | OPT-125M：75.1% |'
  excerpt: Benchmark Superintelligence 1 (72.9M) Notable Larger & Peer Models Beaten
    GSM8K 18.95% (23.58% with 8-try voting) LLaMA-1 13B (17.8%, 178x), Gemma 1 2B
    (17.7%, 27x), MobileLLM-R1 140M (16.3%, 210x data), GPT-3 175B (15.6%, 2,400x),
    Llama-2 7B (14.6%, 96x), LaMDA 137B (14.3%, 1,879x), Qwen1.5 0.5B (12.2%, 7x),
    LLaMA-1 7B (11.0%), SmolLM2 360M (7.4%, 200x data), Falcon 7B (6.8%), TinyLlama
    1.1B (1.4%, 150x data), Gemma 3 270M (1.4%, 300x data), SmolLM2 135M (1.4%) MATH-500
    4.00% (7.20% maj@8 · 19.00% pass@8) Single-try beats Llama-2 13B (3.9%, 178x),
    LLaMA-1 13B (3.9%), LLaMA-1 7B (2.9%), Llama-2 7B (2.5%), PaLM 8B (1.5%); 8-try
    voting also beats GPT-3 175B (5.2%) & MobileLLM-R1 140M Base (4.6%) ARC-Challenge
    27.30% BLOOM 1.7B (26.9%, 23x), Pythia 1B (26.5%, 14x), BLOOM 1.1B (25.7%, 15x),
    Pythia 410M (24.3%), BLOOM 560M (24.1%), OPT-350M (23.9%), Pythia 160M (23.3%),
    OPT-125M (22.8%), GPT-2 124M (22.7%), Pythia 70M (22.1%) SciQ 79.40% OPT-125M
    (75.1%), OPT-350M (74.8%, 4.8x), Pythia 160M (74.1%), Pythia 70M (60.1%), GPT-Neo
    125M (55.0%) ARC-Easy 47.52% OPT-350M (44.0%, 4.8x), GPT-2 124M (43.8%), Pythia
    160M (43.5%), OPT-125M (43.5%), GPT-Neo 125M (38.5%), Pythia 70M (37.4%) WinoGrande
    50.91% BLOOM 560M (50.4%, 7.7x), OPT-125M (50.3%), GPT-Neo 125M (49.1%), GPT-2
    124M (48.5%) HellaSwag 31.79% OPT-125M (31.3%), GPT-2 124M (31.1%), Pythia 160M
    (30.2%), Pythia 70M (27.3%) PIQA 58.71% Pythia 70M (53.2%) Reproduce Benchmarks
    pip install lm-eval accelerate
- claim: README 另指出，八次作答投票的 GSM8K 分數為 23.58%，MATH-500 為 7.20%；MATH-500 的 pass@8 為
    19.00%。這些數字採多次作答，不能直接當作單次作答比較。素材未完整提供各模型的提示詞與其他評測設定。
  excerpt: Single-answer scores are shown below; 8-try voting reaches 23.58% on GSM8K
    and 7.20% on MATH-500 ( 19.00% pass@8).
- claim: README 將 GSM8K 和 SciQ 列為 SFT 資料來源，也列出這些基準的測試分數；它另提及保留資料評估，但素材未完整交代各資料集的訓練與測試切分。這不足以判定存在資料洩漏，也不足以排除評測重疊的可能。
  excerpt: Benchmarks Superintelligence 1 ( v1.1.0 , 72.9M params, 20B tokens) beats
    every major open model under 400M on GSM8K math reasoning alongside Gemma 1 2B
    , TinyLlama 1.1B , Qwen1.5 0.5B , Falcon 7B , Llama-2 7B , LLaMA-1 13B , LaMDA
    137B , and GPT-3 175B , while also beating Llama-2 13B on single-try competition
    math ( MATH-500 ) and BLOOM 1.7B / Pythia 1B on ARC-Challenge .
model: gpt-6.1-terra
generated_at: '2026-12-26T20:58:16.949968'
score: 89
---

📌 **7200 萬參數模型挑戰數學推理**

TL;DR：Superintelligence 1 以小模型挑戰推理任務，評測前仍須確認資料切分與測試條件。

🎣 一個不到一億參數的模型，能在數學推理測試中超過數百億參數模型嗎？

Bluestein 的開源專案 Superintelligence 1 宣稱可以做到。README 列出多項基準測試結果，也揭露了模型架構與訓練流程；但比較結果能否推廣到其他情境，仍取決於評測條件與資料切分是否一致。

🤔 **目標是用較少參數處理推理任務**

Superintelligence 1 是參數量為 72.9M 的推理語言模型。README 指出，模型以 20B tokens 進行預訓練，並在數學、科學等基準測試中超過部分更大的模型。

這裡的比較重點是**特定基準分數**，不代表模型在所有任務上的整體能力都優於列出的較大模型。

🧩 **以可學習的跨層注意力取代固定殘差相加**

模型採用 20 層、僅解碼器（decoder-only）的 Transformer，隱藏維度為 512，支援 2,048 token 的上下文。README 列出的主要設計包括：

- **區塊注意力殘差（Block Attention Residuals）**：跨五個深度區塊使用可學習的深度方向 softmax 注意力，取代固定殘差相加。
- **分組查詢注意力（grouped-query attention，GQA）**：使用八個查詢頭與兩組鍵值頭。
- **混合注意力**：結合 1,024 token 的滑動視窗與全域注意力；每四層使用全域注意力，最後一層也使用。
- **鍵值快取（KV cache）**：支援生成與強化學習 rollout。

這些設計說明了專案如何組合模型，但素材沒有提供逐項消融比較，無法判定哪個設計對結果貢獻最大。

🧩 **預訓練後，再做監督式微調與推理強化學習**

README 描述的訓練流程分為幾個階段：

1. **預訓練**：使用一般、教育、原始程式碼、數學與推理資料，採兩階段課程式安排。
2. **監督式微調（supervised fine-tuning，SFT）**：使用精簡的思維鏈（chain-of-thought，CoT）與多輪對話蒸餾資料，其中列有 GSM8K、SciQ 等資料集。
3. **推理強化學習（reinforcement learning，RL）**：結合 SAPO、Dr. GRPO 與 DAPO，並納入推理預算相關的獎勵。
4. **v1.1.0 後續訓練**：先進行多輪對話與推理調整，再執行第二輪數學與科學推理 RL。

推論時可透過 system prompt 設定 `Reasoning effort: none`、`low`、`medium` 或 `high`，控制要求模型輸出的推理詳略。

🎯 **可用 README 指令重現部分基準測試**

README 提供以下評測方式，涵蓋 ARC、HellaSwag、PIQA、WinoGrande 與 SciQ；這組指令不包含 GSM8K 或 MATH-500：

```bash
pip install lm-eval accelerate

lm_eval --model hf \
  --model_args pretrained=plasmova/Superintelligence-1,trust_remote_code=True,dtype=bfloat16 \
  --tasks arc_easy,arc_challenge,hellaswag,piqa,winogrande,sciq \
  --batch_size 64
```

指令會啟用 `trust_remote_code=True`；使用前應先檢查將載入的遠端程式碼。若要進行訓練，README 另提供單 GPU 與多 GPU 執行方式，並指出 GPU 訓練需使用支援 CUDA 的 PyTorch。

📊 **README 列出的單次作答分數，部分高於較大模型**

下表為專案提供的 v1.1.0 基準結果，分數單位皆為百分比；比較基準與數值同樣來自 README。

| 基準測試 | Superintelligence 1 | README 列出的比較模型 |
|---|---:|---|
| GSM8K | 18.95% | GPT-3 175B：15.6%；Gemma 1 2B：17.7% |
| MATH-500 | 4.00% | Llama-2 13B：3.9% |
| ARC-Challenge | 27.30% | BLOOM 1.7B：26.9%；Pythia 1B：26.5% |
| SciQ | 79.40% | OPT-125M：75.1% |

README 另指出，八次作答投票的 GSM8K 分數為 23.58%，MATH-500 為 7.20%；MATH-500 的 pass@8 為 19.00%。這些數字採多次作答，**不能直接當作單次作答比較**。素材未完整提供各模型的提示詞與其他評測設定。

💡 **小模型實驗可參考，但不能只看參數量**

若團隊關注數學或科學推理，這個專案可作為研究小模型架構與後訓練流程的起點。不過，較少參數是否能帶來實際部署優勢，仍需衡量目標環境中的表現；素材沒有提供延遲、記憶體使用量或推論成本數據。

⚠️ **資料切分與比較公平性仍需釐清**

README 將 GSM8K 和 SciQ 列為 SFT 資料來源，也列出這些基準的測試分數；它另提及保留資料評估，但素材未完整交代各資料集的訓練與測試切分。這不足以判定存在資料洩漏，也不足以排除評測重疊的可能。

🎯 **建議在一致設定下重跑目標任務**

使用前可先選定目標基準，確認訓練資料與測試題目的切分，再讓比較模型使用一致的提示詞、作答次數與評分方式。決策時分別記錄任務分數與部署所需資源；這些是建議的驗證步驟，並非素材中已完成的測試。

🔗 **來源**
- 標題：Superintelligence 1: 72.9M SOTA frontier reasoning language model
- 作者／機構：Bluestein
- 連結：https://github.com/CyberTofue/Superintelligence-1

#SmallLanguageModels #Reasoning #Transformer #MachineLearning #OpenSource #ReinforcementLearning #FineTuning #Benchmarking #GSM8K #ModelArchitecture
