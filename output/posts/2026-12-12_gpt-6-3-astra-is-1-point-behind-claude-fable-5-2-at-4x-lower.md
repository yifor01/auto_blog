---
title: GPT-6.3 Astra is 1 point behind Claude Fable 5.2 at ~4x lower cost per task
source: Hacker News
url: https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence
model: gpt-6.1-terra
generated_at: '2026-12-12T08:55:36.955577'
score: 83
---

📌 OpenAI 新模型：效能逼近，成本更低

TL;DR：GPT-6.3 Astra 指數落後第一名 1 分，每任務成本約四分之一。

🎣 **分數接近，不代表完成任務的成本也相近**

Artificial Analysis 的評測顯示，OpenAI GPT-6.3 Astra 在 Intelligence Index 拿下第二名，僅落後 Claude Fable 5.2 一分。但在最高推理投入程度下，兩者每項指數任務的成本分別為 6.13 與 26.54 美元。

對工程師而言，這提供了一個模型選型的參考：除了看排名，也要看為了取得該分數付出了多少 token 與成本。

📊 **指數差 1 分，每任務成本相差約 4 倍**

以下比較採用素材所列的 Intelligence Index 結果：

| 模型 | Intelligence Index | 每項任務成本 |
|---|---:|---:|
| Claude Fable 5.2 | 65 | 26.54 美元 |
| GPT-6.3 Astra | 64 | 6.13 美元 |
| Gemini 4 Neon | 62 | 6.44 美元 |

GPT-6.3 Astra 在最高推理投入程度下，比前代 GPT-6.2 Astra 高 2 分，平均每項任務多使用約 4,000 個輸出 token。Artificial Analysis 也指出，Claude Fable 5.2 為取得領先的 1 分，每項任務比 GPT-6.3 Astra 多使用約 23 萬個輸出 token。

成本方面，GPT-6.3 Astra 每項任務的 6.13 美元中，快取讀寫佔 4.28 美元，推理與回答 token 佔 1.79 美元。報導將多數成本來自輸入的現象，歸因於代理任務在多輪互動中需要帶入長上下文。

💡 **長輸入請求會觸發更高費率**

GPT-6.3 Astra 採分級定價。報導指出，超過 272K 輸入 token 的請求，輸入費率提高為 2 倍，輸出費率提高為 1.5 倍，而且較高費率適用於整個請求。

因此，評估長上下文任務時，不宜只根據短輸入的費率估算成本；跨過門檻後，整筆請求都會受到影響。

📊 **科學任務領先，程式能力仍有差距**

GPT-6.3 Astra 在 Terminal-Bench-Science 0.1 得到 83%，高於 GPT-6.2 Astra 的 78%，居評測首位。

程式相關評測則呈現較接近的競爭：

- **FrontierCode-AA 2.0**：GPT-6.3 Astra 得分 48%，落後 Claude Fable 5.2 的 49%。
- **Coding Agent Index**：搭配 GPT-6.3 Astra 最高推理投入程度的 Codex 得分 55，排名從第七升至第五。

⚠️ **持續推理並非每項任務都更好**

GPT-6.3 Astra 新增持續推理（persistent reasoning）模式，以截止時間取代推理投入程度設定，最長可處理任務 24 小時。評測中，此模式在 Intelligence Index 得分 63，成本則是最高推理投入程度的 3 倍。

不同任務的結果並不一致：

- 在 Coding Agent Index 所用的 FrontierCode-AA 2.0 評測中，Codex 搭配持續推理得 48 分，比最高推理投入程度高 3 分。
- 在 Terminal-Bench-Science，持續推理得到 79%，反而低於最高推理投入程度的 83%。

評測設定的截止時間通常短於 24 小時，因此這些結果尚未測試持續推理模式的最長執行時間。

⚠️ **幻覺率上升，不確定時更少選擇棄答**

GPT-6.3 Astra 在 AA-Omniscience 的幻覺率為 64%，比前代上升 5 個百分點，也高於 Claude Fable 5.2 的 59%。

這項評測獎勵模型在不知道答案時棄答，並懲罰錯誤猜測。Artificial Analysis 指出，新模型比前代知道的內容略少，卻也較少棄答，因此出現更多自信但錯誤的猜測。

🎯 **依任務衡量成本、品質與推理模式**

若考慮使用 GPT-6.3 Astra，這份評測提供三個檢查方向：

- **比較完整任務成本**：除了輸出 token，也要納入長上下文與快取讀寫。
- **留意分級定價門檻**：超過 272K 輸入 token 後，較高費率適用於整個請求。
- **按任務測試持續推理**：它在部分程式評測中有進步，但在科學任務中低於最高推理投入程度，且整體指數評測成本更高。

🔗 **來源**
- 標題：GPT-6.3 Astra is 1 point behind Claude Fable 5.2 at ~4x lower cost per task
- 作者／機構：waximabbax
- 連結：https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence

#OpenAI #GPT63Astra #ArtificialAnalysis #LLM #ModelEvaluation #InferenceCost #TokenUsage #CodingAgents #PersistentReasoning #Hallucination
