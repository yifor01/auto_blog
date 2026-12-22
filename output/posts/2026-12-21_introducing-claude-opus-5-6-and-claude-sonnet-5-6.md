---
title: Introducing Claude Opus 5.6 and Claude Sonnet 5.6
source: Anthropic News
url: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
evidence_grade: B
insights:
  facts: 視覺推理分數提升，Sonnet 終端測試則略降 以下為 Anthropic 公布的新舊模型比較。除另有註記外，若有提供設定，分數採各模型最高 effort
    設定；百分比數值愈高代表該測試分數愈高。 | 評測 | Opus 5.5 | Opus 5.6 | Sonnet 5.5 | Sonnet 5.6 | |---|---:|---:|---:|---:|
    | FrontierCode 2.0 Main，代理式程式設計 | 47.3% | 57.6% | 42.2% | 52.1% | | Terminal-Bench
    4.1，代理式程式設計 | 69.2% | 73.0% | 68.8% | 67.9% | | BenchCAD 2.1，使用工具的視覺推理 | 65.3%
    | 91.4% | 60.
  analysis: 同價位升級仍需考量工作流程成本 Opus 5.6 與 Opus 5.5 價格相同；Sonnet 5.6 的每 token 價格也與 Sonnet
    5.5 相同。但如果團隊使用 Claude Code 的預設設定，Sonnet 5.6 納入更多工具上下文所增加的成本，可能抵銷部分升級效益。 Sonnet
    5.6 已成為 claude.ai 免費方案的預設模型；對原本依賴 Sonnet 5.5 行為的使用者而言，值得重新確認既有工作流程的輸出與成本。
  limitations: 基準分數與安全防護不能直接代表所有情境 Sonnet 5.6 在所列 Terminal-Bench 4.1 分數略低於前代，顯示改善並非涵蓋每項測試。素材也未提供完整測試設定或實際任務成本明細，不能據此推定所有工作都會更快或更省。
    Anthropic 表示目前安全防護較保守，可能阻擋部分有價值的工作；因此，處理相關領域任務時，也應考慮請求可能被轉交較早模型。
  validation: 建議用代表性任務比較品質與成本 升級前可挑選既有的程式設計、文件分析或視覺任務，分別由新舊模型處理，盡量控制提示詞與工具設定，再比較輸出品質、每任務成本及需要人工修正的程度。若工作涉及受防護領域，也應確認請求是否被轉交其他模型。
title_zh: Anthropic 推出新一代 Opus 與 Sonnet
tldr: 兩款 Claude 新模型維持前代單價，但任務成本與安全限制仍須評估。
evidence:
- claim: 🎣 模型單價不變，完成任務的成本卻不一定相同。 Anthropic 表示，Sonnet 5.6 在 Claude Code 預設設定下，為了更仔細地處理程式設計工作，會將更多工具納入上下文，成本約增加
    10%。
  excerpt: 'Benchmarks The table below shows how Claude Opus 5.6 and Claude Sonnet
    5.6 compare with their predecessors and with other models in the industry: Latest
    Opus 5.6 Sonnet 5.6 Latest Opus 5.6 Sonnet 5.6 Opus 5.6 Sonnet 5.6 GPT-6.3 Astra
    Gemini 4 Neon Gemini Helium Agentic coding FrontierCode 2.0 Main Agentic coding
    FrontierCode 2.0 Main 57.6% Xhigh effort 52.1% Xhigh effort 44.1% 46.2% High effort
    37.0% Agentic coding Terminal-Bench 4.1 Agentic coding Terminal-Bench 4.1 73.0%
    67.9% 67.3% 65.2% 60.0% Agentic scientific research Terminal-Bench-Science 0.1
    Agentic scientific research Terminal-Bench-Science 0.1 79.3% 74.9% 78.9% 70.5%
    61.0% Legal work Harvey LAB 2.0 (Elo) Legal work Harvey LAB 2.0 (Elo) 2219 2109
    1996 1719 – General intelligence AA Intelligence Index v5.1 General intelligence
    AA Intelligence Index v5.1 65 59 61 59 55 Business workflows AutomationBench 1.5
    Business workflows AutomationBench 1.5 63.0% 50.0% 45.0% 71.0% 52.0% Healthcare
    HealthBench Professional (AA, raw) Healthcare HealthBench Professional (AA, raw)
    76.7% 76.1% 72.0% 75.1% – Visual reasoning BenchCAD 2.1 (with tools) Visual reasoning
    BenchCAD 2.1 (with tools) 91.4% 82.0% – – – Robotics RoboDojo Sim † Robotics RoboDojo
    Sim † 82.2% 59.6% 75.5% 44.2% – Cybersecurity CVE Rediscovery ‡ Cybersecurity
    CVE Rediscovery ‡ 91.2% 85.6% – – – Computational materials science Internal benchmark
    Computational materials science Internal benchmark 56.6 45.5 – – – Unless otherwise
    noted, scores are at each model’s highest effort setting where reported.'
- claim: '| FrontierCode 2.0 Main，代理式程式設計 | 47.3% | 57.6% | 42.2% | 52.1% |'
  excerpt: ''
- claim: '| Terminal-Bench 4.1，代理式程式設計 | 69.2% | 73.0% | 68.8% | 67.9% |'
  excerpt: ''
- claim: '| BenchCAD 2.1，使用工具的視覺推理 | 65.3% | 91.4% | 60.9% | 82.0% |'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-21T23:51:01.321841'
pinned: true
---

📌 Anthropic 推出新一代 Opus 與 Sonnet

TL;DR：兩款 Claude 新模型維持前代單價，但任務成本與安全限制仍須評估。

🎣 **模型單價不變，完成任務的成本卻不一定相同。** Anthropic 表示，Sonnet 5.6 在 Claude Code 預設設定下，為了更仔細地處理程式設計工作，會將更多工具納入上下文，成本約增加 10%。

🤔 **兩款模型分別強調視覺能力與大量工作可靠性**

Anthropic 宣布推出 Claude Opus 5.6 與 Claude Sonnet 5.6，定位涵蓋程式設計、分析與設計。

相較於 Opus 5.5，Anthropic 表示 Opus 5.6 會更深入閱讀來源，也會做更多工作來檢查結果；視覺與空間感知能力的改善，則有助於製作模擬、視覺化內容與 3D 模型，以及閱讀密集圖表和文件。

Sonnet 5.6 則強調大量工作上的可靠性。Anthropic 表示，早期測試者認為它在日常對話中的回覆比 Sonnet 5.5 更清楚、易讀。

🧩 **產品整合與安全防護改變實際使用流程**

兩款模型正陸續整合至主動式日常工作代理 Claude Duet。Anthropic 也推出 Claude 3D Builds，讓使用者依照指令建立與調整 3D 模型。

在生物學、網路安全、密碼學及特定 AI 研究領域，Anthropic 對兩款模型加入額外防護。AI 研究的範圍限於 LLM 預訓練，不包括日常程式設計或機器學習。多數情況下，部分請求會被轉交給較早的模型。

素材描述了模型行為與防護流程，但**沒有提供模型架構、訓練方法或防護機制的實作細節**，因此無法進一步比較其內部技術設計。

📊 **視覺推理分數提升，Sonnet 終端測試則略降**

以下為 Anthropic 公布的新舊模型比較。除另有註記外，若有提供設定，分數採各模型最高 effort 設定；百分比數值愈高代表該測試分數愈高。

| 評測 | Opus 5.5 | Opus 5.6 | Sonnet 5.5 | Sonnet 5.6 |
|---|---:|---:|---:|---:|
| FrontierCode 2.0 Main，代理式程式設計 | 47.3% | 57.6% | 42.2% | 52.1% |
| Terminal-Bench 4.1，代理式程式設計 | 69.2% | 73.0% | 68.8% | 67.9% |
| BenchCAD 2.1，使用工具的視覺推理 | 65.3% | 91.4% | 60.9% | 82.0% |

Anthropic 另指出，Opus 5.6 在預設 effort 下，相較 Opus 5.5 的每任務成本相近或更低；摘要未提供具體金額。

💡 **同價位升級仍需考量工作流程成本**

Opus 5.6 與 Opus 5.5 價格相同；Sonnet 5.6 的每 token 價格也與 Sonnet 5.5 相同。但如果團隊使用 Claude Code 的預設設定，Sonnet 5.6 納入更多工具上下文所增加的成本，可能抵銷部分升級效益。

Sonnet 5.6 已成為 claude.ai 免費方案的預設模型；對原本依賴 Sonnet 5.5 行為的使用者而言，值得重新確認既有工作流程的輸出與成本。

⚠️ **基準分數與安全防護不能直接代表所有情境**

Sonnet 5.6 在所列 Terminal-Bench 4.1 分數略低於前代，顯示改善並非涵蓋每項測試。素材也未提供完整測試設定或實際任務成本明細，不能據此推定所有工作都會更快或更省。

Anthropic 表示目前安全防護較保守，可能阻擋部分有價值的工作；因此，處理相關領域任務時，也應考慮請求可能被轉交較早模型。

🎯 **建議用代表性任務比較品質與成本**

升級前可挑選既有的程式設計、文件分析或視覺任務，分別由新舊模型處理，盡量控制提示詞與工具設定，再比較輸出品質、每任務成本及需要人工修正的程度。若工作涉及受防護領域，也應確認請求是否被轉交其他模型。

🔗 **來源**
- 標題：Introducing Claude Opus 5.6 and Claude Sonnet 5.6
- 作者／機構：Anthropic
- 連結：https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6

#Anthropic #Claude #Opus #Sonnet #LLM #AIAgents #Coding #VisualReasoning #AISafety #ModelEvaluation
