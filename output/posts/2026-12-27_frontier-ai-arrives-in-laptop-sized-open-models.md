---
title: Frontier AI arrives in laptop-sized open models approximately 11 months later
source: Hacker News
url: https://epoch.ai/data-insights/laptop-open-models-eci-gap
evidence_grade: B
insights:
  facts: 來源回報平均差距為 11.2 個月 根據來源，自 2024 年 1 月以來，在 48GB MacBook Pro 可容納的最強開放權重模型，達到前沿模型
    ECI 能力水準平均需要 11.2 個月。這是依 ECI 衡量的平均結果，不代表每個模型或每項任務都有相同延遲。 例如，素材列出的 QwQ-32B 於 2025
    年 3 月發布，ECI 為 136.4；前沿模型紀錄中的 o1-mini 於 2024 年 9 月發布，ECI 為 135.2。這展示了後發布的小型模型在
    ECI 分數上超過較早前沿模型的案例，但不能單憑這兩筆資料推算整體平均差距。
  analysis: 本地部署提供不連接 API 的另一種選擇 如果團隊的編碼或推理工作不要求最新前沿能力，且已有足夠記憶體的硬體，本地開放權重模型可能值得評估。相較連接雲端
    LLM 的 API，本地運行可不連接 API 供應商；但團隊仍需確認任務品質與執行速度是否符合需求。
  limitations: ECI 接近，不等於所有工作表現相同 素材沒有提供 ECI 各項評測的組成，也沒有本地編碼代理測試的詳細結果。因此，不能據此認定本地模型在所有編碼或推理任務上都與前沿模型等效。結論的硬體前提是
    48GB MacBook Pro，也不能直接套用到其他設備。
  validation: 建議用實際任務比較本地與雲端模型 可挑選一組具代表性的編碼任務，讓候選本地模型與現有雲端模型使用相同任務描述及評分標準，再比較任務完成率、執行時間與成本。這是建議的驗證方式，並非來源已完成的測試。
title_zh: 筆電開放權重模型落後前沿多久？
tldr: ECI 顯示，筆電級開放權重模型平均約 11.2 個月追上前沿能力。
evidence:
- claim: 這項分析指出，自 2024 年 1 月以來，能在 48GB MacBook Pro 上運行的頂尖開放權重模型，平均約花 11.2 個月達到前沿模型的能力水準。
  excerpt: Since January 2024, the most capable open-weight models small enough to
    fit on a 48GB MacBook Pro took 11.2 months on average to match frontier models’
    capabilities, as measured by the Epoch Capabilities Index (ECI).
- claim: 分析以 Epoch Capabilities Index（ECI）衡量模型能力，整理兩組創下 ECI 紀錄的模型：參數少於 400 億的開放權重模型，以及不限定種類的前沿模型。素材也列出兩組模型隨時間變化的趨勢線與
    90% 信賴帶。
  excerpt: Table Record-setting open-weight models under 40 billion parameters on
    the ECI Record-setting open-weight models under 40 billion parameters on the ECI
    Record-setting models of any kind on the ECI Trend lines and 90% confidence bands
    Record-setting open-weight models under 40 billion parameters on the ECI Record-setting
    models of any kind on the ECI Trend lines and 90% confidence bands Record-setting
    open-weight models under 40 billion parameters on the ECI Model Organization Release
    date Parameters (billions) ECI score phi-3-small 7.4B Microsoft 2024-04-23 7.4
    116.1 Gemma 2 27B Google DeepMind 2024-06-24 27.0 119.0 Phi-4 Microsoft Research
    2024-12-12 14.0 129.7 QwQ-32B Alibaba 2025-03-05 32.5 136.4 Qwen3-32B Alibaba
    2025-04-29 32.8 136.7 Qwen3-30B-A3B-Thinking (Jul 2025) Alibaba 2025-07-30 30.0
    138.1 Qwen3.5-35B-A3B Alibaba 2026-02-24 35.0 143.9 Gemma 4 31B IT Google DeepMind
    2026-04-02 31.0 145.9 Qwen3.6 27B Alibaba 2026-04-22 27.0 146.7 Qwen 3.8 27B Alibaba
    2026-08-14 27.0 150.7 Inkling 2 Mini Thinking Machines 2026-11-20 26.4 151.0 Muse
    Glimmer 1.5 Meta AI 2026-12-18 30.0 156.3 Record-setting models of any kind on
    the ECI Model Organization Release date ECI score GPT-4 Turbo (Nov 2023) OpenAI
    2024-01-25 125.0 Claude 3 Opus Anthropic 2024-02-29 125.9 GPT-4 Turbo (Apr 2024)
    OpenAI 2024-04-09 126.3 GPT-4o (May 2024) OpenAI 2024-05-13 128.6 Claude 3.5 Sonnet
    Anthropic 2024-06-20 130.0 o1-mini OpenAI 2024-09-12 135.2 o1 OpenAI 2024-12-17
    141.1 Claude 3.7 Sonnet Anthropic 2025-02-24 141.3 Gemini 2.5 Pro (Mar 2025) Google
    DeepMind 2025-03-31 144.3 o3 OpenAI 2025-04-16 146.9 o3-pro OpenAI 2025-06-10
    147.3 GPT-5 OpenAI 2025-08-07 150.0 GPT-5 Pro OpenAI 2025-10-07 151.5 Gemini 3
    Pro Google DeepMind 2025-11-18 152.7 GPT-5.2 Pro OpenAI 2025-12-11 157.2 GPT-5.4
    Pro OpenAI 2026-03-05 160.3 GPT-5.5 Pro OpenAI 2026-04-23 163.0 Claude Fable 5
    Anthropic 2026-06-09 163.6 Claude Opus 5 Anthropic 2026-07-24 164.3 Claude Fable
    5.1 Anthropic 2026-09-01 166.2 GPT-6 Astra OpenAI 2026-09-03 169.4 Claude Fable
    5.2 Anthropic 2026-11-09 172.1 GPT-6.3 Astra OpenAI 2026-12-11 174.8 GPT-Ada OpenAI
    2026-12-21 177.4 Trend lines and 90% confidence bands Series Date Trend (ECI score)
    90% confidence band lower (ECI score) 90% confidence band upper (ECI score) Beyond
    fitted range Frontier models 2024-01-25 123.79 123.00 124.56 no Frontier models
    2024-02-01 124.12 123.34 124.88 no Frontier models 2024-03-01 125.49 124.75 126.21
    no Frontier models 2024-04-01 126.95 126.25 127.63 no Frontier models 2024-05-01
    128.37 127.70 129.01 no Frontier models 2024-06-01 129.83 129.20 130.44 no Frontier
    models 2024-07-01 131.25 130.65 131.82 no Frontier models 2024-08-01 132.71 132.14
    133.25 no Frontier models 2024-09-01 134.18 133.64 134.69 no Frontier models 2024-10-01
    135.59 135.08 136.08 no Frontier models 2024-11-01 137.06 136.57 137.52 no Frontier
    models 2024-12-01 138.47 138.01 138.93 no Frontier models 2025-01-01 139.94 139.48
    140.38 no Frontier models 2025-02-01 141.40 140.95 141.83 no Frontier models 2025-03-01
    142.72 142.28 143.15 no Frontier models 2025-04-01 144.19 143.74 144.61 no Frontier
    models 2025-05-01 145.60 145.16 146.04 no Frontier models 2025-06-01 147.07 146.61
    147.51 no Frontier models 2025-07-01 148.48 148.01 148.94 no Frontier models 2025-08-01
    149.94 149.46 150.42 no Frontier models 2025-09-01 151.41 150.89 151.91 no Frontier
    models 2025-10-01 152.82 152.28 153.35 no Frontier models 2025-11-01 154.29 153.71
    154.84 no Frontier models 2025-12-01 155.70 155.09 156.28 no Frontier models 2026-01-01
    157.17 156.51 157.78 no Frontier models 2026-02-01 158.63 157.94 159.28 no Frontier
    models 2026-03-01 159.95 159.22 160.63 no Frontier models 2026-04-01 161.42 160.64
    162.13 no Frontier models 2026-05-01 162.83 162.02 163.58 no Frontier models 2026-06-01
    164.30 163.44 165.08 no Frontier models 2026-07-01 165.71 164.81 166.53 no Frontier
    models 2026-08-01 167.18 166.22 168.04 no Frontier models 2026-09-01 168.64 167.64
    169.54 no Frontier models 2026-10-01 170.06 169.01 170.99 no Frontier models 2026-11-01
    171.52 170.42 172.49 no Frontier models 2026-12-01 172.94 171.80 173.95 no Frontier
    models 2026-12-21 173.88 172.71 174.92 no Frontier models 2027-01-01 174.40 173.22
    175.46 yes Frontier models 2027-02-01 175.86 174.63 176.97 yes Frontier models
    2027-03-01 177.18 175.91 178.33 yes Frontier models 2027-04-01 178.65 177.32 179.84
    yes Frontier models 2027-05-01 180.06 178.69 181.30 yes Frontier models 2027-06-01
    181.53 180.11 182.81 yes Frontier models 2027-07-01 182.94 181.47 184.27 yes Frontier
    models 2027-08-01 184.41 182.89 185.78 yes Frontier models 2027-09-01 185.87 184.30
    187.29 yes Frontier models 2027-10-01 187.29 185.67 188.76 yes Frontier models
    2027-11-01 188.75 187.08 190.26 yes Frontier models 2027-12-01 190.17 188.45 191.72
    yes Frontier models 2028-01-01 191.63 189.86 193.23 yes Frontier models 2028-02-01
    193.09 191.28 194.74 yes Open models under 40B 2024-04-23 119.78 117.38 124.69
    no Open models under 40B 2024-05-01 120.07 117.71 124.93 no Open models under
    40B 2024-06-01 121.22 118.95 125.86 no Open models under 40B 2024-07-01 122.33
    120.14 126.77 no Open models under 40B 2024-08-01 123.48 121.37 127.71 no Open
    models under 40B 2024-09-01 124.62 122.62 128.65 no Open models under 40B 2024-10-01
    125.73 123.81 129.57 no Open models under 40B 2024-11-01 126.88 125.04 130.50
    no Open models under 40B 2024-12-01 127.98 126.23 131.40 no Open models under
    40B 2025-01-01 129.13 127.45 132.34 no Open models under 40B 2025-02-01 130.28
    128.67 133.27 no Open models under 40B 2025-03-01 131.31 129.78 134.12 no Open
    models under 40B 2025-04-01 132.46 131.00 135.07 no Open models under 40B 2025-05-01
    133.57 132.17 135.98 no Open models under 40B 2025-06-01 134.71 133.38 136.93
    no Open models under 40B 2025-07-01 135.82 134.54 137.85 no Open models under
    40B 2025-08-01 136.97 135.74 138.82 no Open models under 40B 2025-09-01 138.11
    136.94 139.81 no Open models under 40B 2025-10-01 139.22 138.09 140.79 no Open
    models under 40B 2025-11-01 140.37 139.27 141.79 no Open models under 40B 2025-12-01
    141.48 140.41 142.79 no Open models under 40B 2026-01-01 142.62 141.59 143.85
    no Open models under 40B 2026-02-01 143.77 142.74 144.96 no Open models under
    40B 2026-03-01 144.80 143.79 145.99 no Open models under 40B 2026-04-01 145.95
    144.95 147.16 no Open models under 40B 2026-05-01 147.06 146.02 148.32 no Open
    models under 40B 2026-06-01 148.20 147.11 149.52 no Open models under 40B 2026-07-01
    149.31 148.14 150.69 no Open models under 40B 2026-08-01 150.46 149.17 151.91
    no Open models under 40B 2026-09-01 151.60 150.20 153.14 no Open models under
    40B 2026-10-01 152.71 151.18 154.33 no Open models under 40B 2026-11-01 153.86
    152.18 155.56 no Open models under 40B 2026-12-01 154.97 153.14 156.76 no Open
    models under 40B 2026-12-18 155.59 153.68 157.44 no Open models under 40B 2027-01-01
    156.11 154.12 158.01 yes Open models under 40B 2027-02-01 157.26 155.11 159.25
    yes Open models under 40B 2027-03-01 158.29 155.97 160.36 yes Open models under
    40B 2027-04-01 159.44 156.93 161.60 yes Open models under 40B 2027-05-01 160.55
    157.88 162.81 yes Open models under 40B 2027-06-01 161.69 158.84 164.05 yes Open
    models under 40B 2027-07-01 162.80 159.75 165.26 yes Open models under 40B 2027-08-01
    163.95 160.70 166.51 yes Open models under 40B 2027-09-01 165.09 161.64 167.75
    yes Open models under 40B 2027-10-01 166.20 162.57 168.
- claim: 作者另以三個 ECI 得分最高的開放權重模型，在 48GB MacBook Pro 上執行編碼代理（coding agent）任務，確認其實用性。素材未提供任務內容、完成率或執行速度。
  excerpt: Since January 2024, the most capable open-weight models small enough to
    fit on a 48GB MacBook Pro took 11.2 months on average to match frontier models’
    capabilities, as measured by the Epoch Capabilities Index (ECI).
- claim: 根據來源，自 2024 年 1 月以來，在 48GB MacBook Pro 可容納的最強開放權重模型，達到前沿模型 ECI 能力水準平均需要 11.2
    個月。這是依 ECI 衡量的平均結果，不代表每個模型或每項任務都有相同延遲。
  excerpt: Since January 2024, the most capable open-weight models small enough to
    fit on a 48GB MacBook Pro took 11.2 months on average to match frontier models’
    capabilities, as measured by the Epoch Capabilities Index (ECI).
- claim: 例如，素材列出的 QwQ-32B 於 2025 年 3 月發布，ECI 為 136.4；前沿模型紀錄中的 o1-mini 於 2024 年 9 月發布，ECI
    為 135.2。這展示了後發布的小型模型在 ECI 分數上超過較早前沿模型的案例，但不能單憑這兩筆資料推算整體平均差距。
  excerpt: Table Record-setting open-weight models under 40 billion parameters on
    the ECI Record-setting open-weight models under 40 billion parameters on the ECI
    Record-setting models of any kind on the ECI Trend lines and 90% confidence bands
    Record-setting open-weight models under 40 billion parameters on the ECI Record-setting
    models of any kind on the ECI Trend lines and 90% confidence bands Record-setting
    open-weight models under 40 billion parameters on the ECI Model Organization Release
    date Parameters (billions) ECI score phi-3-small 7.4B Microsoft 2024-04-23 7.4
    116.1 Gemma 2 27B Google DeepMind 2024-06-24 27.0 119.0 Phi-4 Microsoft Research
    2024-12-12 14.0 129.7 QwQ-32B Alibaba 2025-03-05 32.5 136.4 Qwen3-32B Alibaba
    2025-04-29 32.8 136.7 Qwen3-30B-A3B-Thinking (Jul 2025) Alibaba 2025-07-30 30.0
    138.1 Qwen3.5-35B-A3B Alibaba 2026-02-24 35.0 143.9 Gemma 4 31B IT Google DeepMind
    2026-04-02 31.0 145.9 Qwen3.6 27B Alibaba 2026-04-22 27.0 146.7 Qwen 3.8 27B Alibaba
    2026-08-14 27.0 150.7 Inkling 2 Mini Thinking Machines 2026-11-20 26.4 151.0 Muse
    Glimmer 1.5 Meta AI 2026-12-18 30.0 156.3 Record-setting models of any kind on
    the ECI Model Organization Release date ECI score GPT-4 Turbo (Nov 2023) OpenAI
    2024-01-25 125.0 Claude 3 Opus Anthropic 2024-02-29 125.9 GPT-4 Turbo (Apr 2024)
    OpenAI 2024-04-09 126.3 GPT-4o (May 2024) OpenAI 2024-05-13 128.6 Claude 3.5 Sonnet
    Anthropic 2024-06-20 130.0 o1-mini OpenAI 2024-09-12 135.2 o1 OpenAI 2024-12-17
    141.1 Claude 3.7 Sonnet Anthropic 2025-02-24 141.3 Gemini 2.5 Pro (Mar 2025) Google
    DeepMind 2025-03-31 144.3 o3 OpenAI 2025-04-16 146.9 o3-pro OpenAI 2025-06-10
    147.3 GPT-5 OpenAI 2025-08-07 150.0 GPT-5 Pro OpenAI 2025-10-07 151.5 Gemini 3
    Pro Google DeepMind 2025-11-18 152.7 GPT-5.2 Pro OpenAI 2025-12-11 157.2 GPT-5.4
    Pro OpenAI 2026-03-05 160.3 GPT-5.5 Pro OpenAI 2026-04-23 163.0 Claude Fable 5
    Anthropic 2026-06-09 163.6 Claude Opus 5 Anthropic 2026-07-24 164.3 Claude Fable
    5.1 Anthropic 2026-09-01 166.2 GPT-6 Astra OpenAI 2026-09-03 169.4 Claude Fable
    5.2 Anthropic 2026-11-09 172.1 GPT-6.3 Astra OpenAI 2026-12-11 174.8 GPT-Ada OpenAI
    2026-12-21 177.4 Trend lines and 90% confidence bands Series Date Trend (ECI score)
    90% confidence band lower (ECI score) 90% confidence band upper (ECI score) Beyond
    fitted range Frontier models 2024-01-25 123.79 123.00 124.56 no Frontier models
    2024-02-01 124.12 123.34 124.88 no Frontier models 2024-03-01 125.49 124.75 126.21
    no Frontier models 2024-04-01 126.95 126.25 127.63 no Frontier models 2024-05-01
    128.37 127.70 129.01 no Frontier models 2024-06-01 129.83 129.20 130.44 no Frontier
    models 2024-07-01 131.25 130.65 131.82 no Frontier models 2024-08-01 132.71 132.14
    133.25 no Frontier models 2024-09-01 134.18 133.64 134.69 no Frontier models 2024-10-01
    135.59 135.08 136.08 no Frontier models 2024-11-01 137.06 136.57 137.52 no Frontier
    models 2024-12-01 138.47 138.01 138.93 no Frontier models 2025-01-01 139.94 139.48
    140.38 no Frontier models 2025-02-01 141.40 140.95 141.83 no Frontier models 2025-03-01
    142.72 142.28 143.15 no Frontier models 2025-04-01 144.19 143.74 144.61 no Frontier
    models 2025-05-01 145.60 145.16 146.04 no Frontier models 2025-06-01 147.07 146.61
    147.51 no Frontier models 2025-07-01 148.48 148.01 148.94 no Frontier models 2025-08-01
    149.94 149.46 150.42 no Frontier models 2025-09-01 151.41 150.89 151.91 no Frontier
    models 2025-10-01 152.82 152.28 153.35 no Frontier models 2025-11-01 154.29 153.71
    154.84 no Frontier models 2025-12-01 155.70 155.09 156.28 no Frontier models 2026-01-01
    157.17 156.51 157.78 no Frontier models 2026-02-01 158.63 157.94 159.28 no Frontier
    models 2026-03-01 159.95 159.22 160.63 no Frontier models 2026-04-01 161.42 160.64
    162.13 no Frontier models 2026-05-01 162.83 162.02 163.58 no Frontier models 2026-06-01
    164.30 163.44 165.08 no Frontier models 2026-07-01 165.71 164.81 166.53 no Frontier
    models 2026-08-01 167.18 166.22 168.04 no Frontier models 2026-09-01 168.64 167.64
    169.54 no Frontier models 2026-10-01 170.06 169.01 170.99 no Frontier models 2026-11-01
    171.52 170.42 172.49 no Frontier models 2026-12-01 172.94 171.80 173.95 no Frontier
    models 2026-12-21 173.88 172.71 174.92 no Frontier models 2027-01-01 174.40 173.22
    175.46 yes Frontier models 2027-02-01 175.86 174.63 176.97 yes Frontier models
    2027-03-01 177.18 175.91 178.33 yes Frontier models 2027-04-01 178.65 177.32 179.84
    yes Frontier models 2027-05-01 180.06 178.69 181.30 yes Frontier models 2027-06-01
    181.53 180.11 182.81 yes Frontier models 2027-07-01 182.94 181.47 184.27 yes Frontier
    models 2027-08-01 184.41 182.89 185.78 yes Frontier models 2027-09-01 185.87 184.30
    187.29 yes Frontier models 2027-10-01 187.29 185.67 188.76 yes Frontier models
    2027-11-01 188.75 187.08 190.26 yes Frontier models 2027-12-01 190.17 188.45 191.72
    yes Frontier models 2028-01-01 191.63 189.86 193.23 yes Frontier models 2028-02-01
    193.09 191.28 194.74 yes Open models under 40B 2024-04-23 119.78 117.38 124.69
    no Open models under 40B 2024-05-01 120.07 117.71 124.93 no Open models under
    40B 2024-06-01 121.22 118.95 125.86 no Open models under 40B 2024-07-01 122.33
    120.14 126.77 no Open models under 40B 2024-08-01 123.48 121.37 127.71 no Open
    models under 40B 2024-09-01 124.62 122.62 128.65 no Open models under 40B 2024-10-01
    125.73 123.81 129.57 no Open models under 40B 2024-11-01 126.88 125.04 130.50
    no Open models under 40B 2024-12-01 127.98 126.23 131.40 no Open models under
    40B 2025-01-01 129.13 127.45 132.34 no Open models under 40B 2025-02-01 130.28
    128.67 133.27 no Open models under 40B 2025-03-01 131.31 129.78 134.12 no Open
    models under 40B 2025-04-01 132.46 131.00 135.07 no Open models under 40B 2025-05-01
    133.57 132.17 135.98 no Open models under 40B 2025-06-01 134.71 133.38 136.93
    no Open models under 40B 2025-07-01 135.82 134.54 137.85 no Open models under
    40B 2025-08-01 136.97 135.74 138.82 no Open models under 40B 2025-09-01 138.11
    136.94 139.81 no Open models under 40B 2025-10-01 139.22 138.09 140.79 no Open
    models under 40B 2025-11-01 140.37 139.27 141.79 no Open models under 40B 2025-12-01
    141.48 140.41 142.79 no Open models under 40B 2026-01-01 142.62 141.59 143.85
    no Open models under 40B 2026-02-01 143.77 142.74 144.96 no Open models under
    40B 2026-03-01 144.80 143.79 145.99 no Open models under 40B 2026-04-01 145.95
    144.95 147.16 no Open models under 40B 2026-05-01 147.06 146.02 148.32 no Open
    models under 40B 2026-06-01 148.20 147.11 149.52 no Open models under 40B 2026-07-01
    149.31 148.14 150.69 no Open models under 40B 2026-08-01 150.46 149.17 151.91
    no Open models under 40B 2026-09-01 151.60 150.20 153.14 no Open models under
    40B 2026-10-01 152.71 151.18 154.33 no Open models under 40B 2026-11-01 153.86
    152.18 155.56 no Open models under 40B 2026-12-01 154.97 153.14 156.76 no Open
    models under 40B 2026-12-18 155.59 153.68 157.44 no Open models under 40B 2027-01-01
    156.11 154.12 158.01 yes Open models under 40B 2027-02-01 157.26 155.11 159.25
    yes Open models under 40B 2027-03-01 158.29 155.97 160.36 yes Open models under
    40B 2027-04-01 159.44 156.93 161.60 yes Open models under 40B 2027-05-01 160.55
    157.88 162.81 yes Open models under 40B 2027-06-01 161.69 158.84 164.05 yes Open
    models under 40B 2027-07-01 162.80 159.75 165.26 yes Open models under 40B 2027-08-01
    163.95 160.70 166.51 yes Open models under 40B 2027-09-01 165.09 161.64 167.75
    yes Open models under 40B 2027-10-01 166.20 162.57 168.
- claim: 素材沒有提供 ECI 各項評測的組成，也沒有本地編碼代理測試的詳細結果。因此，不能據此認定本地模型在所有編碼或推理任務上都與前沿模型等效。結論的硬體前提是
    48GB MacBook Pro，也不能直接套用到其他設備。
  excerpt: Since January 2024, the most capable open-weight models small enough to
    fit on a 48GB MacBook Pro took 11.2 months on average to match frontier models’
    capabilities, as measured by the Epoch Capabilities Index (ECI).
model: gpt-6.1-terra
generated_at: '2026-12-27T21:31:03.235274'
score: 101
---

📌 筆電開放權重模型落後前沿多久？

TL;DR：ECI 顯示，筆電級開放權重模型平均約 11.2 個月追上前沿能力。

🎣 **去年的雲端前沿能力，如今可能在筆電上取得**

開放權重模型與前沿模型的差距，不一定只能用分數衡量：如果把差距換成「等待多久」，會得到什麼答案？

這項分析指出，自 2024 年 1 月以來，能在 48GB MacBook Pro 上運行的頂尖開放權重模型，平均約花 11.2 個月達到前沿模型的能力水準。

🧩 **用 ECI 分數比較兩條模型進展曲線**

分析以 Epoch Capabilities Index（ECI）衡量模型能力，整理兩組創下 ECI 紀錄的模型：參數少於 400 億的開放權重模型，以及不限定種類的前沿模型。素材也列出兩組模型隨時間變化的趨勢線與 90% 信賴帶。

這與只比較同一時間點的分數不同：分析關注的是，小型開放權重模型何時達到前沿模型先前的能力水準。不過，素材未交代 ECI 的組成，也未說明 11.2 個月的詳細計算方式。

作者另以三個 ECI 得分最高的開放權重模型，在 48GB MacBook Pro 上執行編碼代理（coding agent）任務，確認其實用性。素材未提供任務內容、完成率或執行速度。

📊 **來源回報平均差距為 11.2 個月**

根據來源，自 2024 年 1 月以來，在 48GB MacBook Pro 可容納的最強開放權重模型，達到前沿模型 ECI 能力水準平均需要 **11.2 個月**。這是依 ECI 衡量的平均結果，不代表每個模型或每項任務都有相同延遲。

例如，素材列出的 QwQ-32B 於 2025 年 3 月發布，ECI 為 136.4；前沿模型紀錄中的 o1-mini 於 2024 年 9 月發布，ECI 為 135.2。這展示了後發布的小型模型在 ECI 分數上超過較早前沿模型的案例，但不能單憑這兩筆資料推算整體平均差距。

💡 **本地部署提供不連接 API 的另一種選擇**

如果團隊的編碼或推理工作不要求最新前沿能力，且已有足夠記憶體的硬體，本地開放權重模型可能值得評估。相較連接雲端 LLM 的 API，本地運行可不連接 API 供應商；但團隊仍需確認任務品質與執行速度是否符合需求。

⚠️ **ECI 接近，不等於所有工作表現相同**

素材沒有提供 ECI 各項評測的組成，也沒有本地編碼代理測試的詳細結果。因此，不能據此認定本地模型在所有編碼或推理任務上都與前沿模型等效。結論的硬體前提是 48GB MacBook Pro，也不能直接套用到其他設備。

🎯 **建議用實際任務比較本地與雲端模型**

可挑選一組具代表性的編碼任務，讓候選本地模型與現有雲端模型使用相同任務描述及評分標準，再比較任務完成率、執行時間與成本。這是建議的驗證方式，並非來源已完成的測試。

🔗 **來源**
- 標題：Frontier AI arrives in laptop-sized open models approximately 11 months later
- 作者／機構：ksec
- 連結：https://epoch.ai/data-insights/laptop-open-models-eci-gap

#OpenWeightModels #LocalLLM #FrontierAI #ECI #CodingAgents #LLM #ModelEvaluation #OnDeviceAI #MachineLearning #AIInference
