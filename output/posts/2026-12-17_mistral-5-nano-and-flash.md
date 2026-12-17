---
title: Mistral 5. Nano and Flash
source: Mistral AI
url: https://mistral.ai/news/mistral-5/
evidence_grade: B
insights:
  facts: Flash 的綜合指數為 40.4，資安拒答率仍屬初步結果 Mistral 公布的 Artificial Analysis Intelligence
    Index v5.0.2 圖表中，Nano 為 35.6，Flash 為 40.4；該指數綜合知識工作、程式撰寫、科學與一般智慧能力評估。圖表同時列出的 DeepSeek
    V4.1 Flash 1214 為 40.6，但素材未提供各項測試設定與分項結果。 資安方面，Mistral 表示 Nano 在 Artificial Analysis
    Cyber Index 的防禦任務上，與一款體積為其 28 倍的模型並列開放模型最高分。兩款模型在數個資安基準上的惡意請求拒答率初步介於 97.7% 至 100%；素材未提供各模型、各基準的分項數據。
  analysis: 自行部署的價值取決於團隊需求 如果團隊需要在自有基礎設施執行資安防禦任務，Nano 的單張 GPU 宣稱與開放權重值得評估。若主要透過 API
    使用，則可依實際輸入、快取輸入與輸出量比較價格；自行部署則還需要評估硬體與維運成本，不能只用 API 價格判定哪種方式較划算。
  limitations: 預覽版的效能與安全證據仍不完整 目前缺少完整架構、部署設定及細項基準結果，因此不能直接推定模型在特定硬體或工作流程中的效能。拒答率也是初步結果，外部紅隊測試仍在進行中；API
    使用的審核防護與自行部署時的安全配置，也不宜視為相同。
  validation: 建議用相同任務比較部署成本與品質 導入前可選取一組代表性的防禦或程式撰寫任務，在相同測試資料與評分方式下，比較 Nano、Flash 與現有方案的任務品質、延遲及成本。若考慮自行部署，應另外確認硬體需求、安全配置與授權條款。
title_zh: Mistral 5：用更少啟用參數部署開放模型
tldr: Mistral 推出兩款開放權重預覽模型，主打部署效率與資安防禦。
evidence:
- claim: 🧩 Nano 與 Flash 分別啟用 7B、24B 參數
  excerpt: ''
- claim: '| Mistral 5 Nano | 95B | 7B | 高流量、對延遲與成本敏感的推理及代理任務 |'
  excerpt: Mistral 5 Nano delivers frontier-class intelligence at about 1/10th the
    size of the average frontier model at 95B parameters (7B active).
- claim: '| Mistral 5 Flash | 422B | 24B | 著重智慧能力、速度與成本平衡，面向代理及程式撰寫任務 |'
  excerpt: Mistral 5 Flash is even smarter and matches the performance of the latest
    models from DeepSeek, GLM, and Qwen at a significantly smaller size of 422B (24B
    active), putting Europe and the US ahead of or at least toe-to-toe with China
    at the open frontier.
- claim: '| Nano | $0.105 | $0.0125 | $0.30 |'
  excerpt: 'Starting today in Preview, Mistral 5 Flash is priced at $0.21 input /
    M, $0.025 cached input / M, and $0.60 output / M tokens, with Mistral 5 Nano at:
    $0.105 input / M, $0.0125 cached input / M, and $0.30 output / M tokens.'
- claim: '| Flash | $0.21 | $0.025 | $0.60 |'
  excerpt: 'Starting today in Preview, Mistral 5 Flash is priced at $0.21 input /
    M, $0.025 cached input / M, and $0.60 output / M tokens, with Mistral 5 Nano at:
    $0.105 input / M, $0.0125 cached input / M, and $0.30 output / M tokens.'
- claim: 資安方面，Mistral 表示 Nano 在 Artificial Analysis Cyber Index 的防禦任務上，與一款體積為其 28
    倍的模型並列開放模型最高分。兩款模型在數個資安基準上的惡意請求拒答率初步介於 97.7% 至 100%；素材未提供各模型、各基準的分項數據。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-17T21:33:22.448571'
score: 97
---

📌 **Mistral 5：用更少啟用參數部署開放模型**

TL;DR：Mistral 推出兩款開放權重預覽模型，主打部署效率與資安防禦。

🎣 前沿模型的總參數量可能超過兆級，但部署時，總參數量不一定等於每次運算啟用的參數量。

Mistral 與 NVIDIA 合作推出的 Mistral 5 Nano、Flash，正是以這個差異為訴求：兩者都是混合專家模型（Mixture of Experts，MoE），並提供開放權重，讓團隊評估自行部署的可能性。

🧩 **Nano 與 Flash 分別啟用 7B、24B 參數**

| 模型 | 總參數量 | 啟用參數量 | 定位 |
|---|---:|---:|---|
| Mistral 5 Nano | 95B | 7B | 高流量、對延遲與成本敏感的推理及代理任務 |
| Mistral 5 Flash | 422B | 24B | 著重智慧能力、速度與成本平衡，面向代理及程式撰寫任務 |

兩款模型由 Mistral 與 NVIDIA 的 Nemotron 預訓練團隊合作進行預訓練，後訓練則由 Mistral 負責。素材沒有提供專家數量、路由機制或訓練資料，因此無法進一步判斷其 MoE 設計與其他模型的架構差異。

Mistral 表示，Nano 可在單張 NVIDIA Hopper GPU 上執行，也可透過 API 使用。相較只能透過託管 API 使用的資安模型，開放權重提供自行部署的選項；但素材沒有列出完整的部署設定或資源需求。

🧩 **開放權重可供測試，但商用條款仍須確認**

兩款模型目前都是預覽版，可下載權重、部署與客製化。授權採用 Mistral Ecosystem Open-Weight 5，Mistral 將其描述為修改版 MIT 授權，並表示測試與基準評估獲得允許；對模型託管商或大型企業，則可能有不同條件。

使用 API 的預覽價格如下，單位皆為每百萬 token 美元：

| 模型 | 輸入 | 快取輸入 | 輸出 |
|---|---:|---:|---:|
| Nano | $0.105 | $0.0125 | $0.30 |
| Flash | $0.21 | $0.025 | $0.60 |

📊 **Flash 的綜合指數為 40.4，資安拒答率仍屬初步結果**

Mistral 公布的 Artificial Analysis Intelligence Index v5.0.2 圖表中，Nano 為 **35.6**，Flash 為 **40.4**；該指數綜合知識工作、程式撰寫、科學與一般智慧能力評估。圖表同時列出的 DeepSeek V4.1 Flash 1214 為 40.6，但素材未提供各項測試設定與分項結果。

資安方面，Mistral 表示 Nano 在 Artificial Analysis Cyber Index 的防禦任務上，與一款體積為其 28 倍的模型並列開放模型最高分。兩款模型在數個資安基準上的惡意請求拒答率初步介於 **97.7% 至 100%**；素材未提供各模型、各基準的分項數據。

💡 **自行部署的價值取決於團隊需求**

如果團隊需要在自有基礎設施執行資安防禦任務，Nano 的單張 GPU 宣稱與開放權重值得評估。若主要透過 API 使用，則可依實際輸入、快取輸入與輸出量比較價格；自行部署則還需要評估硬體與維運成本，不能只用 API 價格判定哪種方式較划算。

⚠️ **預覽版的效能與安全證據仍不完整**

目前缺少完整架構、部署設定及細項基準結果，因此不能直接推定模型在特定硬體或工作流程中的效能。拒答率也是初步結果，外部紅隊測試仍在進行中；API 使用的審核防護與自行部署時的安全配置，也不宜視為相同。

🎯 **建議用相同任務比較部署成本與品質**

導入前可選取一組代表性的防禦或程式撰寫任務，在相同測試資料與評分方式下，比較 Nano、Flash 與現有方案的任務品質、延遲及成本。若考慮自行部署，應另外確認硬體需求、安全配置與授權條款。

🔗 **來源**
- 標題：Mistral 5. Nano and Flash
- 作者／機構：Mistral
- 連結：https://mistral.ai/news/mistral-5/

#MistralAI #Mistral5 #OpenWeights #MoE #LLM #Cybersecurity #AIAgents #ModelDeployment #Inference #AISafety
