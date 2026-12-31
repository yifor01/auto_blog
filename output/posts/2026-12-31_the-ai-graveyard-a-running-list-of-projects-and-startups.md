---
title: 'The AI graveyard: a running list of projects and startups that didn’t make
  it'
source: TechCrunch AI
url: https://techcrunch.com/2026/12/31/the-ai-graveyard-a-running-list-of-projects-and-startups-that-didnt-make-it/
evidence_grade: A
insights:
  facts: 42% 描述的是企業比例，並非產品失敗率 42% 的數字來自 S&P Global Market Intelligence 的 2025 年報告，由
    TechCrunch 引述；素材未提供樣本數、調查方法或不同年度的比較數據。文章列出的退場案例也不是一組受控比較，因此無法據此判定哪種 AI 產品類型更容易失敗。
  analysis: 選型時，服務延續性與功能能力都值得考量 從 Opal 與 Agent Builder 的案例可推論：即使供應商保留部分能力或提供替代工具，依賴原服務的團隊仍可能需要調整工作流程。若某項功能是產品的必要依賴，選型時可同時考量替代方案與切換成本，而不只比較現有功能。
  limitations: 不能把所有下線歸因於需求不足 報導提供了部分案例的原因，但 Anything 未公開停用理由；至於功能被整合的產品，素材也不足以證明其原產品在技術或商業上失敗。各案例的退場背景不同，不宜用單一原因概括。
  validation: 建議以相同任務測試替代方案 對已依賴外部 AI 服務的團隊，建議挑選一項實際工作流程，用相同輸入分別測試現行工具與候選替代方案。比較時可記錄任務是否完成、輸出是否符合需求，以及需要修改的流程；再依遷移成本決定是否保留替代方案。這是建議的驗證方式，並非報導中已完成的測試。
title_zh: AI 專案退場潮：關閉不等於失敗
tldr: TechCrunch 整理 AI 產品退場案例，提醒工程師區分服務關閉與功能整合。
evidence:
- claim: TechCrunch 引述 S&P Global Market Intelligence 的 2025 年報告指出，42% 的受訪企業在多數 AI
    計畫進入正式環境前就將其放棄。報導列出的可能原因包括資金不足、技術挑戰、競爭、擴展困難或使用者需求不足。
  excerpt: According to a 2025 report from S&P Global Market Intelligence , 42% of
    companies abandon most of their AI initiatives before they reach production.
- claim: 📊 42% 描述的是企業比例，並非產品失敗率
  excerpt: According to a 2025 report from S&P Global Market Intelligence , 42% of
    companies abandon most of their AI initiatives before they reach production.
- claim: 42% 的數字來自 S&P Global Market Intelligence 的 2025 年報告，由 TechCrunch 引述；素材未提供樣本數、調查方法或不同年度的比較數據。文章列出的退場案例也不是一組受控比較，因此無法據此判定哪種
    AI 產品類型更容易失敗。
  excerpt: According to a 2025 report from S&P Global Market Intelligence , 42% of
    companies abandon most of their AI initiatives before they reach production.
model: gpt-6.1-terra
generated_at: '2026-12-31T22:51:53.571083'
score: 54
---

📌 AI 專案退場潮：關閉不等於失敗

TL;DR：TechCrunch 整理 AI 產品退場案例，提醒工程師區分服務關閉與功能整合。

🎣 **產品消失，不一定代表技術被放棄**

AI 產品的終點不只有一種：有的新創因資金或商業模式問題關門，有的服務則被整合進其他產品。即使功能留下，原有使用方式也可能失效。

對工程團隊來說，重要的不只是知道哪些服務退場，還要看資料、功能與既有工作流程如何受影響。

🤔 **從新創到大型科技公司，都有專案退場**

TechCrunch 引述 S&P Global Market Intelligence 的 2025 年報告指出，42% 的受訪企業在多數 AI 計畫進入正式環境前就將其放棄。報導列出的可能原因包括資金不足、技術挑戰、競爭、擴展困難或使用者需求不足。

不過，這個數字描述的是**企業放棄多數計畫的比例**，不是 AI 計畫本身的失敗率，也不能直接用來衡量個別新創的存活機率。

🧩 **同樣是退場，原因與後續並不相同**

- **Rocket：資金安排中斷後關閉。** 這家以自然語言開發應用程式的氛圍編程（vibe coding）新創，原訂於 2026 年 12 月底關閉。公司發言人表示，在共同創辦人兼執行長 Vishal Virani 遭遇嚴重健康問題後，投資人退出原定募資，當時公司的剩餘營運資金僅夠支撐數個月。
- **Mem：調整產品與定價後仍未建立可持續業務。** 這款 AI 筆記應用程式協助使用者整理筆記、查找資訊，不必將所有內容分類到資料夾。公司宣布將於 2027 年 1 月 15 日關閉。
- **Anything：服務下線，但原因未公開。** 公司宣布停止 AI 應用程式建構工具，也將結束 AI 代理建構平臺 Skydive 的現行版本；兩項服務預定於 2027 年 1 月 4 日離線。公司未說明決定原因或未來計畫。

🧩 **功能被整合後，原產品的使用方式仍可能消失**

Google 於 2026 年 11 月 17 日停止實驗性工具 Opal，並將實驗所得納入 Gemini 的 Skills 功能。使用者建立的提示詞仍保留在 Google Drive，但原先製作的迷你應用程式已無法運作。

OpenAI 也將部分獨立產品的功能併入 ChatGPT。例如，獨立瀏覽器 ChatGPT Atlas 停止服務後，其部分功能被納入 ChatGPT；Operator 的功能也被整合進 ChatGPT。另一方面，視覺化 AI 代理工作流程工具 Agent Builder 與 Evals 已於 2026 年 11 月 30 日關閉，OpenAI 建議開發者改用 Agents SDK 與 ChatGPT Workspace Agents。

這些案例的共同點是原服務不再可用；差別則在於功能是否延續，以及使用者需要改變多少既有操作方式。素材未提供新舊工具的功能相容性細節。

📊 **42% 描述的是企業比例，並非產品失敗率**

42% 的數字來自 S&P Global Market Intelligence 的 2025 年報告，由 TechCrunch 引述；素材未提供樣本數、調查方法或不同年度的比較數據。文章列出的退場案例也不是一組受控比較，因此無法據此判定哪種 AI 產品類型更容易失敗。

💡 **選型時，服務延續性與功能能力都值得考量**

從 Opal 與 Agent Builder 的案例可推論：即使供應商保留部分能力或提供替代工具，依賴原服務的團隊仍可能需要調整工作流程。若某項功能是產品的必要依賴，選型時可同時考量替代方案與切換成本，而不只比較現有功能。

⚠️ **不能把所有下線歸因於需求不足**

報導提供了部分案例的原因，但 Anything 未公開停用理由；至於功能被整合的產品，素材也不足以證明其原產品在技術或商業上失敗。各案例的退場背景不同，不宜用單一原因概括。

🎯 **建議以相同任務測試替代方案**

對已依賴外部 AI 服務的團隊，建議挑選一項實際工作流程，用相同輸入分別測試現行工具與候選替代方案。比較時可記錄任務是否完成、輸出是否符合需求，以及需要修改的流程；再依遷移成本決定是否保留替代方案。這是建議的驗證方式，並非報導中已完成的測試。

🔗 **來源**
- 標題：The AI graveyard: a running list of projects and startups that didn’t make it
- 作者／機構：Lauren Forristal, TechCrunch Staff
- 連結：https://techcrunch.com/2026/12/31/the-ai-graveyard-a-running-list-of-projects-and-startups-that-didnt-make-it/

#AI #AIStartups #AIProducts #VibeCoding #AIAgents #ProductStrategy #TechIndustry #SoftwareEngineering #VendorRisk #ProductLifecycle
