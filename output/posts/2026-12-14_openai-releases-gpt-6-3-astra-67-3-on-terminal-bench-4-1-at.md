---
title: 'OpenAI Releases GPT-6.3 Astra: 67.3% on Terminal-Bench 4.1 at Same Price'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/12/openai-gpt-6-3-astra-release/
evidence_grade: B
insights:
  facts: 持續推理在兩項結果優於 max，成本須另看 以下數據皆由 OpenAI 提供，報導未交代完整測試設定： | 任務 | 持續推理 | max 推理力度
    | |---|---:|---:| | 數學研究問題 | 78.5% | 67.3% | | KernelGen 1P | 76.5% | 60.8% |
    報導標題另列出 GPT-6.3 Astra 在 Terminal-Bench 4.1 達到 67.3%。在該基準測試中，OpenAI 回報 Astra 每項任務成本為
    4.40 美元，對照的 Claude Fable 5.2 為 49.98 美元。以成本換算，49.98/4.40 約為 11.4；素材未提供兩者完整測試設定。
  analysis: 單位價格不變，長任務總成本仍需評估 API 標準價格與 GPT-6.2 Astra 相同，每百萬 token 的輸入、快取輸入及輸出價格分別為
    8、0.40、40 美元。輸入超過 272,000 token 時，整個請求適用長上下文費率，分別為 16、0.80、60 美元。Batch 為標準費率一半，fast
    mode 則為兩倍。 若團隊處理的是能從反覆嘗試受益的困難任務，持續推理可能值得評估；但即使單位價格不變，較長執行時間對總成本的影響仍需實測。
  limitations: 閉源與測試細節不足，限制結果外推 素材未說明持續推理的內部方法、兩項模式比較的成本，或完整評估設定，因此不能僅憑分數差距判定它對所有任務都更划算。此外，報導指出
    API 不支援 Realtime、Assistants 與微調（fine-tuning）。
  validation: 先用相同任務比較品質、時間與成本 建議挑選一小組實際困難任務，以相同輸入分別測試 max 推理力度與持續推理，記錄結果品質、完成時間及每項任務成本，再依團隊可接受的等待時間與預算決定是否採用。
title_zh: OpenAI Astra 支援最長 24 小時推理
tldr: GPT-6.3 Astra 新增持續推理，讓工程師能以更長時間處理單一任務。
evidence:
- claim: '| 數學研究問題 | 78.5% | 67.3% |'
  excerpt: On math research problems, persistent mode scored 78.5% versus 67.3% at
    max effort.
- claim: '| KernelGen 1P | 76.5% | 60.8% |'
  excerpt: On KernelGen 1P, it scored 76.5% versus 60.8%.
- claim: 報導標題另列出 GPT-6.3 Astra 在 Terminal-Bench 4.1 達到 67.3%。在該基準測試中，OpenAI 回報 Astra
    每項任務成本為 4.40 美元，對照的 Claude Fable 5.2 為 49.98 美元。以成本換算，49.98/4.40 約為 11.4；素材未提供兩者完整測試設定。
  excerpt: ''
- claim: API 標準價格與 GPT-6.2 Astra 相同，每百萬 token 的輸入、快取輸入及輸出價格分別為 8、0.40、40 美元。輸入超過 272,000
    token 時，整個請求適用長上下文費率，分別為 16、0.80、60 美元。Batch 為標準費率一半，fast mode 則為兩倍。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-14T07:10:49.259404'
score: 85
---

📌 OpenAI Astra 支援最長 24 小時推理

TL;DR：GPT-6.3 Astra 新增持續推理，讓工程師能以更長時間處理單一任務。

🎣 **推理力度開到最高，未必是模型工作的時間上限。**MarkTechPost 報導，OpenAI 新推出的 GPT-6.3 Astra 除了既有的推理力度設定，還提供可執行最長 24 小時的持續推理模式。

這對複雜任務有吸引力，但較長的執行時間是否值得，仍要看任務表現與實際成本。

🧩 **持續推理與最高推理力度是兩種設定**

GPT-6.3 Astra 是閉源權重模型，接替 GPT-6.2 Astra，主打程式開發、視覺設計與專業工作。報導指出，它的推理力度（reasoning effort）有五個等級，從 low 到 max；**持續推理（persistent mode）允許單一任務使用比 max 更長的時間**。

根據報導引述的 OpenAI 開發者指南，模型會檢視自己的假設，並利用每次嘗試的所得改進下一次嘗試。素材沒有說明這個過程的具體實作。

持續推理可在 Codex 設定與 Responses API 使用；使用該模式時，應省略 reasoning effort 參數。支援的長時間任務包括困難的程式開發、科學與遊戲問題。

🧩 **音訊直接處理，影片可重新檢視片段**

報導指出，模型將音訊直接作為 token 處理，而非先轉成逐字稿；處理影片時，會一起編碼影格以減少 token 使用，也能以更高影格率重新檢視短片段。

API 模型頁列出的輸入包含文字、影像與音訊，輸出為文字。報導另指出，音訊與影片理解可透過 Responses API 和 Agents API 使用。

📊 **持續推理在兩項結果優於 max，成本須另看**

以下數據皆由 OpenAI 提供，報導未交代完整測試設定：

| 任務 | 持續推理 | max 推理力度 |
|---|---:|---:|
| 數學研究問題 | 78.5% | 67.3% |
| KernelGen 1P | 76.5% | 60.8% |

報導標題另列出 GPT-6.3 Astra 在 Terminal-Bench 4.1 達到 67.3%。在該基準測試中，OpenAI 回報 Astra 每項任務成本為 4.40 美元，對照的 Claude Fable 5.2 為 49.98 美元。以成本換算，49.98/4.40 約為 11.4；素材未提供兩者完整測試設定。

💡 **單位價格不變，長任務總成本仍需評估**

API 標準價格與 GPT-6.2 Astra 相同，每百萬 token 的輸入、快取輸入及輸出價格分別為 8、0.40、40 美元。輸入超過 272,000 token 時，整個請求適用長上下文費率，分別為 16、0.80、60 美元。Batch 為標準費率一半，fast mode 則為兩倍。

若團隊處理的是能從反覆嘗試受益的困難任務，持續推理可能值得評估；但即使單位價格不變，較長執行時間對總成本的影響仍需實測。

⚠️ **閉源與測試細節不足，限制結果外推**

素材未說明持續推理的內部方法、兩項模式比較的成本，或完整評估設定，因此不能僅憑分數差距判定它對所有任務都更划算。此外，報導指出 API 不支援 Realtime、Assistants 與微調（fine-tuning）。

🎯 **先用相同任務比較品質、時間與成本**

建議挑選一小組實際困難任務，以相同輸入分別測試 max 推理力度與持續推理，記錄結果品質、完成時間及每項任務成本，再依團隊可接受的等待時間與預算決定是否採用。

🔗 **來源**
- 標題：OpenAI Releases GPT-6.3 Astra: 67.3% on Terminal-Bench 4.1 at Same Price
- 作者／機構：Michal Sutter／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/12/openai-gpt-6-3-astra-release/

#OpenAI #GPT63Astra #LLM #PersistentReasoning #Coding #MultimodalAI #API #TerminalBench #ModelEvaluation #InferenceCost
