---
title: 'Understanding AI agent costs: Agent-level cost visibility with Amazon Bedrock
  AgentCore'
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/understanding-ai-agent-costs-agent-level-cost-visibility-with-amazon-bedrock-agentcore/
evidence_grade: B
insights:
  facts: 範例中推論佔比從 61.8% 到 94.6% AWS 使用四個協作 Agent 產生投資備忘錄的範例，混合衡量由單一專家回答與需要整個團隊處理的工作階段。其中，單輪工作階段的推論成本佔比為
    61.8%；四輪工作階段為 94.6%。這是範例中的觀察，不能直接代表其他 Agent 工作負載。 文章另列出一次模型呼叫：247 個輸入 Token 與
    41 個輸出 Token，估算輸入成本為 0.0013585 美元、輸出成本為 0.0011275 美元，合計 0.002486 美元。這些估算依 AWS
    公開定價計算。
  analysis: 執行成本歸因補足企業層級預算視角 AWS 同時介紹了跨帳號檢視 Agent 團隊成本的 Fleet cost，以及用於監控企業 AI 支出、設定預算與支出控制的
    AI cost governance。AgentCore Observability 則將視角深入到個別執行步驟。 如果團隊已能掌握整體 AI 支出，但難以定位成本來源，這種分層檢視有助於決定先調查模型呼叫、工具還是執行階段運算；前提是先完成對應資源的追蹤設定。
  limitations: 估算成本不能直接當作帳單或 ROI 成本估算使用 AWS 公開定價，不包含私人定價與折扣，目的在於營運監控及最佳化，而非帳單核對。文章也提出以自訂評估器關聯工作階段成本與任務成功，但所提供素材沒有列出成功率、單次成功任務成本或最佳化前後的比較結果，因此無法據此判定實際
    ROI。
  validation: 建議先比較「成功完成一次任務」的成本 導入時可先選定同類型任務，固定任務範圍與成功判準，比較不同執行方式的成功率、每個工作階段估算成本，以及成功完成一次任務的估算成本。若發現高成本工作階段，再逐層檢查
    trace 與 span，避免只依總帳單決定最佳化方向。
title_zh: Agent 成本從帳單拆到執行步驟
tldr: AWS 提供 Agent 成本歸因，協助工程師定位執行中的花費來源。
evidence:
- claim: 📊 範例中推論佔比從 61.8% 到 94.6%
  excerpt: For our sample scenario, the figure we found most useful per session was
    the inference share itself, which ranged from 61.8 percent in a single-turn session
    to 94.6 percent in the four-turn session.
- claim: AWS 使用四個協作 Agent 產生投資備忘錄的範例，混合衡量由單一專家回答與需要整個團隊處理的工作階段。其中，單輪工作階段的推論成本佔比為 61.8%；四輪工作階段為
    94.6%。這是範例中的觀察，不能直接代表其他 Agent 工作負載。
  excerpt: For our sample scenario, the figure we found most useful per session was
    the inference share itself, which ranged from 61.8 percent in a single-turn session
    to 94.6 percent in the four-turn session.
- claim: 文章另列出一次模型呼叫：247 個輸入 Token 與 41 個輸出 Token，估算輸入成本為 0.0013585 美元、輸出成本為 0.0011275
    美元，合計 0.002486 美元。這些估算依 AWS 公開定價計算。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-18T21:34:32.877868'
score: 72
---

📌 Agent 成本從帳單拆到執行步驟

TL;DR：AWS 提供 Agent 成本歸因，協助工程師定位執行中的花費來源。

🎣 同一個 AI Agent，遇到不同問題時，可能只呼叫一個專家，也可能派出整個團隊完成任務。帳單可以告訴你花了多少錢，卻不一定能指出是哪次模型呼叫或工具操作造成支出。

AWS 在 re:Invent 2026 介紹了 Amazon Bedrock AgentCore 的 Agent 成本可視性功能，試圖將成本估算與實際執行流程連在一起。該功能目前處於預覽階段。

🤔 **從總帳單往下追，才能找到成本成因**

Agent 會在執行時動態選擇模型、呼叫工具並決定步驟數。因此，即使是同一個 Agent，不同工作階段的成本也可能不同。

AWS 指出，傳統帳單報表無法揭露多餘支出是否來自效率不佳的檢索步驟、重複模型呼叫或失敗的對話。相較之下，AgentCore Observability 將**估算成本**歸因到 Agent、工作階段、追蹤（trace）與執行區段（span），讓工程師能沿著執行流程排查。

🧩 **成本可依執行層級與資源類型拆解**

AgentCore Observability 涵蓋的估算成本包括模型推論、執行階段運算、Gateway、Memory、Browser、Code Interpreter 與線上評估（online evaluations）。

在主控臺中，排查流程可以從總覽逐層深入：

1. 在 Observability 的 Cost 分頁選擇 Agent 與日期範圍，查看總成本、Token 總成本和每個工作階段的平均成本。
2. 從成本排名或工作階段成本走勢圖，選出值得調查的工作階段。
3. 依成本排序該工作階段的追蹤紀錄，進入 trace 查看 span 樹狀結構。
4. 檢查高成本 span；例如 LLM 呼叫可查看輸入與輸出 Token 數、延遲及該操作的成本。

也可以改用資源類型檢視。若推論佔比高，文章建議檢查提示詞大小、輸出長度與模型選擇；若 Memory 或 Gateway 成本較高，則可留意記憶寫入或工具呼叫的頻率。

🧩 **啟用追蹤是取得完整歸因的前提**

AWS 的範例使用 Strands Agent，執行於 AgentCore Runtime，並以 AWS Distro for OpenTelemetry（ADOT）收集遙測資料；文章指出，此功能不限於這種配置。

AWS 建議在 `requirements.txt` 加入 `aws-opentelemetry-distro`，並以 `opentelemetry-instrument` 啟動容器。此外，還需要：

- 在帳號與區域中啟用 Amazon CloudWatch Transaction Search，該功能預設未啟用。
- 為 Agent Runtime，以及 Agent 使用的 Gateway、Memory、Code Interpreter 和 Browser 分別啟用追蹤。

若未替後者啟用追蹤，只有 Agent 自身的模型呼叫 span 會加入成本估算屬性，不會顯示 Runtime、Gateway、Memory、Code Interpreter 或 Browser 的成本估算。

📊 **範例中推論佔比從 61.8% 到 94.6%**

AWS 使用四個協作 Agent 產生投資備忘錄的範例，混合衡量由單一專家回答與需要整個團隊處理的工作階段。其中，單輪工作階段的推論成本佔比為 61.8%；四輪工作階段為 94.6%。這是範例中的觀察，不能直接代表其他 Agent 工作負載。

文章另列出一次模型呼叫：247 個輸入 Token 與 41 個輸出 Token，估算輸入成本為 0.0013585 美元、輸出成本為 0.0011275 美元，合計 0.002486 美元。這些估算依 AWS 公開定價計算。

💡 **執行成本歸因補足企業層級預算視角**

AWS 同時介紹了跨帳號檢視 Agent 團隊成本的 Fleet cost，以及用於監控企業 AI 支出、設定預算與支出控制的 AI cost governance。AgentCore Observability 則將視角深入到個別執行步驟。

如果團隊已能掌握整體 AI 支出，但難以定位成本來源，這種分層檢視有助於決定先調查模型呼叫、工具還是執行階段運算；前提是先完成對應資源的追蹤設定。

⚠️ **估算成本不能直接當作帳單或 ROI**

成本估算使用 AWS 公開定價，不包含私人定價與折扣，目的在於營運監控及最佳化，而非帳單核對。文章也提出以自訂評估器關聯工作階段成本與任務成功，但所提供素材沒有列出成功率、單次成功任務成本或最佳化前後的比較結果，因此無法據此判定實際 ROI。

🎯 **建議先比較「成功完成一次任務」的成本**

導入時可先選定同類型任務，固定任務範圍與成功判準，比較不同執行方式的成功率、每個工作階段估算成本，以及成功完成一次任務的估算成本。若發現高成本工作階段，再逐層檢查 trace 與 span，避免只依總帳單決定最佳化方向。

🔗 **來源**
- 標題：Understanding AI agent costs: Agent-level cost visibility with Amazon Bedrock AgentCore
- 作者／機構：Eric Peña
- 連結：https://aws.amazon.com/blogs/machine-learning/understanding-ai-agent-costs-agent-level-cost-visibility-with-amazon-bedrock-agentcore/

#AIAgents #AgentObservability #CostAttribution #AICostManagement #AmazonBedrock #AgentCore #OpenTelemetry #CloudWatch #LLMOps #FinOps
