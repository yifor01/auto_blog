---
title: 'Meta AI Releases Muse Ember 1.1: 30% Cheaper Small Model Built for Agent Subtasks'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/09/meta-muse-ember-1-1-release/
model: gpt-6.1-terra
generated_at: '2026-12-10T07:12:31.298923'
score: 71
---

📌 Meta 小模型聚焦代理子任務

TL;DR：Muse Ember 1.1 降低輸入價格，適合評估高頻代理任務的成本與可靠性。

🎣 一個代理系統不一定要由同一個模型負責規劃和執行。Meta 將新發布的 Muse Ember 1.1 定位為子代理：讓較大的模型處理規劃，再把反覆執行的工作交給較小的模型。

代價是，即使單次任務成本下降，事實可靠性仍需要工程師特別留意。

🧩 **由大模型規劃，Ember 執行重複任務**

Muse Ember 1.1 是 Meta 的專有多模態推理模型，也是 Muse 系列中最小模型的第二個版本。Meta 表示，它最適合作為子代理（subagent），承接工具呼叫、程式編寫子任務、路由、資訊擷取和長文件解析。

模型支援文字、圖片、音訊及影片輸入，內容視窗（context window）為 100 萬 tokens。模型權重與參數量未公開。

Ember 1.1 可透過 Meta Model API 和 Muse Code 使用，API 模型 ID 為 `muse-ember-1.1`。

📊 **輸入定價降低 30%，單次索引任務成本也下降**

Ember 1.1 的輸入定價降至每百萬 tokens 0.07 美元，比前一版降低 30%；1.0 的長提示詞額外費用也已取消。

依 Artificial Analysis 的數據，每個索引任務的成本如下：

| 模型 | 每個索引任務成本 |
|---|---:|
| Muse Ember 1.1 | 0.0773 美元 |
| Muse Ember 1.0 | 0.136 美元 |

這項測量顯示，Ember 1.1 在該索引任務的成本約為前一版的 57%。**輸入定價降幅與單次任務成本降幅是不同指標**，不能直接視為所有工作負載都會有相同節省比例。

Artificial Analysis 另測得每秒輸出 368 tokens、首個回應 token 的等待時間為 8.99 秒；每個索引任務約使用 95.9K 輸出 tokens。

⚠️ **成本較低，仍要檢查任務表現與幻覺**

Meta 表示 Ember 1.1 在代理、程式編寫與多模態測試上的分數有所提升，但它並非在所有測試中領先。例如，在 FrontierCode 2.0.1-AA 中，Claude Haiku 5.5 得分為 34.9，Ember 1.1 為 29.7。

事實可靠性也值得注意。Artificial Analysis 在 AA-Omniscience 測得 Ember 1.1 的非幻覺率為 75.83%，約 24.2% 的回答出現幻覺。報導指出，模型傾向回答更多問題，而非拒答。

這些基準分數使用最大推理強度；分數來自 Meta 公布的表格，其中標記為 AA 的項目由 Artificial Analysis 執行，部分項目則非外部實驗室測試。

🎯 **先以實際子任務驗證成本與可靠性**

對工程師而言，Ember 1.1 的定位適合拿來評估高頻、重複的代理子任務。導入時可分別檢查實際任務成本，以及資訊擷取、程式編寫等工作的輸出可靠性，而不只依賴輸入 token 的牌價或單一基準分數。

Meta Model API 提供免費使用至 2026 年 12 月 15 日太平洋時間晚上 11:59；期間限制為每分鐘 150 個請求及 300 萬 tokens。

🔗 **來源**
- 標題：Meta AI Releases Muse Ember 1.1: 30% Cheaper Small Model Built for Agent Subtasks
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/09/meta-muse-ember-1-1-release/

#MetaAI #MuseEmber #AIAgents #Subagents #MultimodalAI #ReasoningModels #LLM #ModelPricing #Hallucination #AgenticAI
