---
title: Popular to-do app Things now works with ChatGPT and Claude
source: TechCrunch AI
url: https://techcrunch.com/2026/12/24/popular-to-do-app-things-now-works-with-chatgpt-and-claude/
evidence_grade: B
insights:
  validation: 使用前須更新版本並完成伺服器設定 使用任一伺服器前，使用者都需要先將 Things 更新至 3.26，再依本機或雲端伺服器的設定說明完成設定。Cultured
    Code 表示，雲端伺服器設定完成後，使用者偏好的 AI 應用程式即可在其所有裝置上使用該連線。 建議用相同任務比較兩種連線 實際導入前，可在相同 AI 應用程式中，分別透過本機與雲端伺服器測試建立清單及編輯專案；若需要查詢既有資料，再單獨驗證本機連線。建議以任務是否正確完成、資料存取範圍是否符合需求作為判斷指標。
  facts: 來源確認雙伺服器設計，未提供效能數據 TechCrunch 引述 Cultured Code 指出，本機伺服器可完整存取 Things 資料，雲端伺服器則不能讀取既有資料。素材未提供操作效能、成功率或與其他整合方式的比較數據。
  analysis: 是否需要讀取既有資料，是選擇的關鍵 如果工作流程需要 AI 根據現有清單或筆記協助整理，本機伺服器較符合這項需求，但也代表 AI 可完整存取
    Things 資料。如果只需透過 AI 新增或編輯待辦事項與專案，雲端伺服器可能足夠。
  limitations: 公開測試版的權限細節與實際表現仍待確認 素材沒有說明更細緻的權限設定、操作失敗處理或公開測試版的穩定性。因此，不能僅憑伺服器的讀寫描述，推定整合已涵蓋所有使用情境。
title_zh: Things 串接 AI：本機可讀、雲端限寫
tldr: Things 新增 MCP 公開測試版，可依讀寫需求選擇本機或雲端伺服器。
model: gpt-6.1-terra
generated_at: '2026-12-24T22:12:33.836694'
score: 70
---

📌 Things 串接 AI：本機可讀、雲端限寫

TL;DR：Things 新增 MCP 公開測試版，可依讀寫需求選擇本機或雲端伺服器。

🎣 **同樣是讓 AI 管理待辦事項，資料權限卻不一樣**

你可以請 AI 在 Things 建立清單，也可以讓它查詢現有筆記。但能不能讀取既有資料，取決於你連接的是本機還是雲端伺服器。

🧩 **兩種 MCP 伺服器，提供不同資料存取能力**

Things 開發商 Cultured Code 推出模型上下文協定（Model Context Protocol，MCP）支援的公開測試版，讓使用者從 ChatGPT、Claude 等 AI 應用程式操作 Things。

這次提供兩種伺服器：

- **本機 MCP 伺服器**：在使用者的 Mac 上執行，讓 AI 應用程式開啟 Things，並完整存取使用者的 Things 資料。
- **雲端 MCP 伺服器**：可透過行動裝置上的 AI 應用程式，隨時建立待辦事項與專案。它不能讀取使用者既有的 Things 資料，但能在使用者與 AI 對話時，輸入資料以建立或編輯待辦清單和專案。

報導也指出，雲端伺服器支援 AI 代理程式在背景新增清單項目與待辦事項。

🤔 **從既有 Siri 支援，擴展到第三方 AI 應用程式**

使用者原本就能在 Things 建立待辦事項、清單、提醒，以及規劃一天或一週的行程。新增 MCP 支援後，使用者也能透過 AI 應用程式提出這些需求，例如建立清單、用標題與筆記整理專案，或查詢現有內容。

這項更新把 Things 的 AI 整合範圍，從既有的 Siri 支援擴展到第三方 AI 應用程式。若需求包含**讀取現有筆記或清單**，就需要考量本機與雲端伺服器的權限差異。

🎯 **使用前須更新版本並完成伺服器設定**

使用任一伺服器前，使用者都需要先將 Things 更新至 **3.26**，再依本機或雲端伺服器的設定說明完成設定。Cultured Code 表示，雲端伺服器設定完成後，使用者偏好的 AI 應用程式即可在其所有裝置上使用該連線。

📊 **來源確認雙伺服器設計，未提供效能數據**

TechCrunch 引述 Cultured Code 指出，本機伺服器可完整存取 Things 資料，雲端伺服器則不能讀取既有資料。素材未提供操作效能、成功率或與其他整合方式的比較數據。

💡 **是否需要讀取既有資料，是選擇的關鍵**

如果工作流程需要 AI 根據現有清單或筆記協助整理，本機伺服器較符合這項需求，但也代表 AI 可完整存取 Things 資料。如果只需透過 AI 新增或編輯待辦事項與專案，雲端伺服器可能足夠。

⚠️ **公開測試版的權限細節與實際表現仍待確認**

素材沒有說明更細緻的權限設定、操作失敗處理或公開測試版的穩定性。因此，不能僅憑伺服器的讀寫描述，推定整合已涵蓋所有使用情境。

🎯 **建議用相同任務比較兩種連線**

實際導入前，可在相同 AI 應用程式中，分別透過本機與雲端伺服器測試建立清單及編輯專案；若需要查詢既有資料，再單獨驗證本機連線。建議以任務是否正確完成、資料存取範圍是否符合需求作為判斷指標。

🔗 **來源**
- 標題：Popular to-do app Things now works with ChatGPT and Claude
- 作者／機構：Sarah Perez／TechCrunch AI
- 連結：https://techcrunch.com/2026/12/24/popular-to-do-app-things-now-works-with-chatgpt-and-claude/

#Things #MCP #ModelContextProtocol #AIAgents #ChatGPT #Claude #Productivity #TaskManagement #DataAccess #AIIntegration
