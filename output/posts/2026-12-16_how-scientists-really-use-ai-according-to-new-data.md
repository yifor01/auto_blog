---
title: How scientists really use AI, according to new data
source: Google AI Blog
url: https://blog.google/innovation-and-ai/technology/ai/ai-science-research-december-2026/
evidence_grade: B
insights:
  facts: AI 使用者回報平均每週省下 8 小時 Google 報導，近五分之四使用 AI 的科學家表示因此節省時間；AI 使用者平均每週省下 8 小時，並表示會將大部分時間重新投入研究。此外，三分之二表示，現在能追尋先前認為不切實際或不可能回答的問題。
    這些數字來自對全球超過 1,600 位活躍科學家的調查，屬於受訪者回報，並非素材中可見的獨立生產力測量。研究也分析了超過 100 萬筆去識別化 Gemini
    科學互動、18.5 萬個 Google Antigravity 科學代理工作流程，以及約 2.2 萬個科學專門 AI 工具。
  analysis: 省時與新增驗證工作，必須一起評估 報導指出，36% 的受訪科學家表示，主要瓶頸已轉移至實體實驗、驗證與寫作；37% 表示未測試的假說正在累積，50%
    表示花費超過四分之一的節省時間來驗證輸出。 對考慮導入 AI 的研究團隊而言，如果工具能加速提出與分析假說，但驗證資源沒有同步增加，待測試工作可能累積。因此，評估工具時不能只看產出速度，也要考慮驗證所需時間。
  limitations: 工具被提及，不代表研究成果已獲驗證 這份素材沒有提供工作流程的工具串接方式、研究成果的獨立驗證結果，或各領域任務統計的詳細定義。因此，不能據此判定代理搭配專門工具一定比單獨使用工具更有效，也不能將受訪者回報的省時直接視為因果效果。
  validation: 建議以相同研究任務比較端到端成本 導入前可選一項既有研究任務，在相同資料與驗證標準下，比較原有流程與 AI 輔助流程。建議同時記錄完成任務的時間、驗證輸出所需時間，以及最終通過驗證的結果，避免只以生成速度決定是否採用。
title_zh: Google揭科學家如何搭配AI工具
tldr: Google 的調查顯示，科學家搭配通用與專門 AI，但驗證仍是關鍵成本。
evidence:
- claim: 這些工具也開始搭配使用：近 12% 的 Google Antigravity 科學工作流程提及專門工具，包括生命科學領域的 AlphaFold 2、AlphaFold
    3 或 AlphaGenome。報導將此視為通用協調代理（orchestrator agent）操作領域工具的早期跡象。
  excerpt: Nearly 12% of Google Antigravity’s science workflows mention specialized
    tools — including AlphaFold 2 and 3 or AlphaGenome in the life sciences — giving
    us an early glimpse of how people can use general-purpose “orchestrator” agents
    to operate domain-specific tools.
- claim: 報導指出，36% 的受訪科學家表示，主要瓶頸已轉移至實體實驗、驗證與寫作；37% 表示未測試的假說正在累積，50% 表示花費超過四分之一的節省時間來驗證輸出。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-16T08:19:19.124793'
pinned: true
---

📌 Google揭科學家如何搭配AI工具

TL;DR：Google 的調查顯示，科學家搭配通用與專門 AI，但驗證仍是關鍵成本。

🎣 AI 幫科學家省下的時間，不一定都能直接投入新發現。受訪科學家一方面表示能探索過去難以處理的問題，另一方面也面臨待驗證假說累積的挑戰。

Google、Google DeepMind 與 MIT FutureTech 整合 AI 互動紀錄、工作流程、專門工具資料及全球科學家調查，觀察研究者實際如何使用 AI。

🧩 **聊天機器人與代理處理通用任務，專門工具負責領域預測**

根據報導，科學家使用聊天機器人與 AI 代理（agent）進行假說生成、程式撰寫、分析與寫作；專門工具則處理蛋白質結構、天氣預報等特定領域的預測。

這些工具也開始搭配使用：近 12% 的 Google Antigravity 科學工作流程提及專門工具，包括生命科學領域的 AlphaFold 2、AlphaFold 3 或 AlphaGenome。報導將此視為通用協調代理（orchestrator agent）操作領域工具的早期跡象。

不過，**工作流程提及工具，不等於素材已證明每次都成功操作工具**；報導也未提供代理如何串接工具的實作細節。

📊 **AI 使用者回報平均每週省下 8 小時**

Google 報導，近五分之四使用 AI 的科學家表示因此節省時間；AI 使用者平均每週省下 8 小時，並表示會將大部分時間重新投入研究。此外，三分之二表示，現在能追尋先前認為不切實際或不可能回答的問題。

這些數字來自對全球超過 1,600 位活躍科學家的調查，屬於受訪者回報，並非素材中可見的獨立生產力測量。研究也分析了超過 100 萬筆去識別化 Gemini 科學互動、18.5 萬個 Google Antigravity 科學代理工作流程，以及約 2.2 萬個科學專門 AI 工具。

💡 **省時與新增驗證工作，必須一起評估**

報導指出，36% 的受訪科學家表示，主要瓶頸已轉移至實體實驗、驗證與寫作；37% 表示未測試的假說正在累積，50% 表示花費超過四分之一的節省時間來驗證輸出。

對考慮導入 AI 的研究團隊而言，如果工具能加速提出與分析假說，但驗證資源沒有同步增加，待測試工作可能累積。因此，評估工具時不能只看產出速度，也要考慮驗證所需時間。

⚠️ **工具被提及，不代表研究成果已獲驗證**

這份素材沒有提供工作流程的工具串接方式、研究成果的獨立驗證結果，或各領域任務統計的詳細定義。因此，不能據此判定代理搭配專門工具一定比單獨使用工具更有效，也不能將受訪者回報的省時直接視為因果效果。

🎯 **建議以相同研究任務比較端到端成本**

導入前可選一項既有研究任務，在相同資料與驗證標準下，比較原有流程與 AI 輔助流程。建議同時記錄完成任務的時間、驗證輸出所需時間，以及最終通過驗證的結果，避免只以生成速度決定是否採用。

🔗 **來源**
- 標題：How scientists really use AI, according to new data
- 作者／機構：Mihai Codreanu、Juan Mateos-Garcia／Google
- 連結：https://blog.google/innovation-and-ai/technology/ai/ai-science-research-december-2026/

#AI #ScientificResearch #AIAgents #ScientificWorkflows #Gemini #GoogleAntigravity #AlphaFold #AIEvaluation #ResearchProductivity #ScientificValidation
