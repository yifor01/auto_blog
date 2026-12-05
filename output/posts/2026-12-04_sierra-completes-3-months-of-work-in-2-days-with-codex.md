---
title: Sierra completes 3 months of work in 2 days with Codex
source: OpenAI Blog
url: https://openai.com/business/customer-stories/sierra-internal-ai-codex
model: gpt-6.1-terra
generated_at: '2026-12-05T00:06:19.003918'
pinned: true
---

📌 OpenAI：Sierra 兩天完成權限改造

TL;DR：Sierra 用 Codex 建置內部 AI 平臺，並以子代理程式平行開發權限功能。

🎣 原本預估至少需要一季的權限改造，Sierra 工程師表示，在 Codex 協助下兩天就完成了。

這不是單純讓 AI 產生程式碼：工程師先審核計畫，再讓子代理程式平行提交變更，最後使用瀏覽器工具驗證。時間對比則來自工程師的估算，並非實測對照。

🤔 **內部 AI 平臺上線三個月，使用率超過九成**

Sierra 開發 AI 代理程式（AI agent），也將這項技術用於內部平臺 Pinecone，協助員工查詢內部產品與資料、準備會議、追蹤程式碼審查與訊息等工作。

根據 OpenAI 報導，Pinecone 在內部上線三個月後，Sierra 超過 90% 的員工都在使用。隨著平臺融入日常工作，功能、可靠性與權限管理的需求也隨之增加。

🧩 **沿用 Codex 的代理程式框架，一週跑通雲端代理程式**

Sierra 選擇使用既有的代理程式框架（agent harness），也就是管理模型如何使用工具與執行任務的周邊軟體，把工程資源留給自身需求，例如區分內部與客戶資料，以及打造代理程式測試和評估工具。

團隊透過 Codex app server 將 Pinecone 連接至 Codex 的框架，由 app server 管理工具、MCP 連線與技能，並處理執行緒的啟停、建立側支執行緒及引導進行中的工作。團隊用幾天規劃沙箱基礎設施與產品，並在一週內讓端到端的雲端代理程式運作。

📊 **權限改造拆成平行工作，再逐一驗證**

Sierra 工程師 Allen Chen 需要為 Pinecone 建立角色型存取控制（role-based access control），涵蓋角色與權限定義、存取申請，以及管理員的使用者管理功能。他表示，若沒有 Codex，這項工作預估至少需要一季。

實際流程由 Chen 主導規劃、實作與驗證：

1. Pinecone 和 Codex 協助繪製架構圖，列出數百個步驟。
2. Chen 核准計畫後，Codex 將工作委派給子代理程式，平行產生 pull request。
3. Chen 要求 Codex 的協調代理程式在 Sierra 開發環境中使用瀏覽器工具，逐一驗證 pull request，並回傳列出已檢查情境的測試矩陣。

Chen 表示，兩天內完成的改造涵蓋 80 項權限、存取申請與管理工具、測試及部署；他也表示，Codex 協助產出超過 100 個 pull request、50,000 行程式碼，並透過代理程式使用瀏覽器進行驗證。

🎯 **把工程師的角色放在規劃與驗證上**

這個案例的做法是先利用既有框架縮短平臺建置時間，再將大型改造拆解成可平行執行的工作，同時保留人工核准計畫與指揮驗證的環節。對工程團隊而言，測試矩陣也提供了一種記錄代理程式已檢查情境的方式。

不過，報導中的兩天成果與一季工期是完成時間和事前估算的比較；素材未提供無 Codex 的實測對照，也未說明測試矩陣的完整涵蓋範圍。

🔗 **來源**
- 標題：Sierra completes 3 months of work in 2 days with Codex
- 作者／機構：OpenAI
- 連結：https://openai.com/business/customer-stories/sierra-internal-ai-codex

#OpenAI #Codex #Sierra #AIAgents #AgentHarness #CloudAgents #AccessControl #SoftwareEngineering #AgentOrchestration #DeveloperProductivity
