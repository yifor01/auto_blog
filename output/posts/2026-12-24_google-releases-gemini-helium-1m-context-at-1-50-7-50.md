---
title: 'Google Releases Gemini Helium: 1M Context at $1.50/$7.50'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/23/google-gemini-helium-release/
evidence_grade: B
insights:
  facts: 同為 50 分，Helium 使用的輸出 token 少逾四成 Artificial Analysis 的資料顯示，Helium 在 high 設定下，Artificial
    Analysis Intelligence Index 得分為 50，每項任務使用 96.4k 輸出 token；Hydrogen 需使用 xhigh 才達到
    50 分，每項任務使用 169k 輸出 token。 其他結果也有不同來源與執行條件： - Google 的結果表中，Helium 在 11 列比較中的 10
    列領先所列模型；相較 Hydrogen，GraphWalks 的最大增幅為 28.3 分。
  analysis: 同價不代表每項任務都更便宜 標準價格為每百萬輸入 token 1.50 美元、每百萬輸出 token 7.50 美元，思考 token 以輸出價格計費；Batch
    與 Flex 的輸入、輸出費率均減半。 較少的輸出 token 可能降低相同任務的費用，但仍要看模型設定與工作負載。Artificial Analysis
    測得 Helium 在 xhigh 下每項任務成本為 3.80 美元，略高於 Hydrogen 的 3.61 美元；Google 則引用 Agent Arena
    的結果，稱 Helium 成本中位數比 Hydrogen 低 17%。這些數字來自不同評估，不能直接視為互相矛盾或等價。
  limitations: 模型改編方式、遷移細節與成本條件仍待確認 現有素材沒有說明 Helium 如何從 Hydrogen 改編，也未提供完整評估條件，因此無法進一步解釋
    token 用量下降的技術原因，或推定所有任務都能得到相同節省幅度。 報導提到遷移指南列有破壞性變更，但未列出具體內容。免費方案雖然存在，Google 可能使用該方案的資料改善產品；使用前應確認資料使用條件。
  validation: 先用相同工作負載比較品質、成本與延遲 建議以團隊自己的代表性任務，比較 Helium 與 Hydrogen：控制輸入、評估方式和執行框架，再分別測試適用的思考程度。決策時同時記錄任務品質、輸入與輸出
    token、每任務成本及等待時間，避免只憑單一基準分數選型。 Helium 已可透過 Gemini API、Google AI Studio 與 Antigravity
    使用，模型 ID 為 `gemini-helium`。
title_zh: Google Gemini Helium：同分耗用更少輸出 Token
tldr: Helium 提供多模態輸入與可調思考程度，成本效益仍取決於任務。
evidence:
- claim: Artificial Analysis 的資料顯示，Helium 在 high 設定下，Artificial Analysis Intelligence
    Index 得分為 50，每項任務使用 96.4k 輸出 token；Hydrogen 需使用 xhigh 才達到 50 分，每項任務使用 169k 輸出
    token。
  excerpt: ''
- claim: '- SWE-sweep 中，使用 Antigravity CLI 與平行子代理時，Helium 得分為 18.9%；使用 mini-SWE 執行框架（harness）時為
    9.1%。兩項結果的執行條件不同，不能單憑分數判定差距的原因。'
  excerpt: ''
- claim: 標準價格為每百萬輸入 token 1.50 美元、每百萬輸出 token 7.50 美元，思考 token 以輸出價格計費；Batch 與 Flex
    的輸入、輸出費率均減半。
  excerpt: ''
- claim: 較少的輸出 token 可能降低相同任務的費用，但仍要看模型設定與工作負載。Artificial Analysis 測得 Helium 在 xhigh
    下每項任務成本為 3.80 美元，略高於 Hydrogen 的 3.61 美元；Google 則引用 Agent Arena 的結果，稱 Helium 成本中位數比
    Hydrogen 低 17%。這些數字來自不同評估，不能直接視為互相矛盾或等價。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-24T22:10:08.638146'
score: 76
---

📌 Google Gemini Helium：同分耗用更少輸出 Token

TL;DR：Helium 提供多模態輸入與可調思考程度，成本效益仍取決於任務。

🎣 同樣拿到 50 分，新模型的輸出 token 用量可以少逾四成；但在另一項每任務成本比較中，它卻比前代稍貴。Google DeepMind 推出的 Gemini Helium，讓「更省 token」與「更省錢」之間的差別值得仔細看。

🤔 **多模態輸入搭配文字輸出，主打高工作量任務**

根據 MarkTechPost 報導，Gemini Helium 是 Google 的閉源權重多模態模型，面向程式編寫、子代理（subagents）與高工作量任務。模型可接收文字、圖片、音訊、影片及文件，輸出則為文字；報導標題稱其具備 100 萬 token 上下文。

模型卡指出，Helium 改編自 Gemini 4 Hydrogen。兩者的標準 token 價格相同，但 Helium 在所列比較中，能以較少輸出 token 達到 Hydrogen 的最高指數分數。

🧩 **五種思考程度，以等待時間和 token 換取分數**

開發者可選擇 minimal、low、medium、high 或 xhigh 思考程度，其中 high 是預設值，minimal 則是重新提供的選項。報導指出，增加思考程度會同時提高分數、token 用量與等待時間。

Google 也將 Gemini 4 Neon 定位為規劃者，讓 Helium 處理平行查詢與實作。這是報導描述的模型分工，而非已證實適用於所有任務的最佳配置。

📊 **同為 50 分，Helium 使用的輸出 token 少逾四成**

Artificial Analysis 的資料顯示，Helium 在 high 設定下，Artificial Analysis Intelligence Index 得分為 50，每項任務使用 96.4k 輸出 token；Hydrogen 需使用 xhigh 才達到 50 分，每項任務使用 169k 輸出 token。

其他結果也有不同來源與執行條件：

- Google 的結果表中，Helium 在 11 列比較中的 10 列領先所列模型；相較 Hydrogen，GraphWalks 的最大增幅為 28.3 分。
- 報導指出，指數由 Artificial Analysis 提供，AutomationBench 由 Zapier 提供；SWE-sweep、Terminal-Bench 4.1、GraphWalks 和 Agents’ Last Exam 的 Helium 結果則由 Google 計算。
- SWE-sweep 中，使用 Antigravity CLI 與平行子代理時，Helium 得分為 18.9%；使用 mini-SWE 執行框架（harness）時為 9.1%。兩項結果的執行條件不同，不能單憑分數判定差距的原因。

💡 **同價不代表每項任務都更便宜**

標準價格為每百萬輸入 token 1.50 美元、每百萬輸出 token 7.50 美元，思考 token 以輸出價格計費；Batch 與 Flex 的輸入、輸出費率均減半。

較少的輸出 token 可能降低相同任務的費用，但仍要看模型設定與工作負載。Artificial Analysis 測得 Helium 在 xhigh 下每項任務成本為 3.80 美元，略高於 Hydrogen 的 3.61 美元；Google 則引用 Agent Arena 的結果，稱 Helium 成本中位數比 Hydrogen 低 17%。這些數字來自不同評估，不能直接視為互相矛盾或等價。

⚠️ **模型改編方式、遷移細節與成本條件仍待確認**

現有素材沒有說明 Helium 如何從 Hydrogen 改編，也未提供完整評估條件，因此無法進一步解釋 token 用量下降的技術原因，或推定所有任務都能得到相同節省幅度。

報導提到遷移指南列有破壞性變更，但未列出具體內容。免費方案雖然存在，Google 可能使用該方案的資料改善產品；使用前應確認資料使用條件。

🎯 **先用相同工作負載比較品質、成本與延遲**

建議以團隊自己的代表性任務，比較 Helium 與 Hydrogen：控制輸入、評估方式和執行框架，再分別測試適用的思考程度。決策時同時記錄任務品質、輸入與輸出 token、每任務成本及等待時間，避免只憑單一基準分數選型。

Helium 已可透過 Gemini API、Google AI Studio 與 Antigravity 使用，模型 ID 為 `gemini-helium`。

🔗 **來源**
- 標題：Google Releases Gemini Helium: 1M Context at $1.50/$7.50
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/23/google-gemini-helium-release/

#GoogleDeepMind #GeminiHelium #MultimodalAI #LLM #AIAgents #Subagents #ReasoningModels #TokenEconomics #Benchmarking #DeveloperTools
