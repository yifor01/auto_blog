---
title: How CentralSquare builds and tests software with AI-driven development
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/how-centralsquare-builds-and-tests-software-with-ai-driven-development/
model: gpt-6.1-terra
generated_at: '2026-12-09T02:52:53.711954'
score: 79
---

📌 AWS 與 CentralSquare 的 AI 開發實戰

TL;DR：CentralSquare 串接工具與共用技能，讓 AI 協助開發，同時保留人工審核。

🎣 收到的支援請求可能只有一張截圖、截斷的堆疊追蹤，或不完整的驗收條件。寫程式之前，開發者得先找出對應的需求、程式碼路徑與測試。

CentralSquare 的做法不是只讓 AI 產生程式碼，而是先讓它取得工作脈絡，再由開發者審核結果。不過，同一套流程並不適合所有變更。

🤔 **從真實工作中導入 AI 開發流程**

CentralSquare Technologies 的軟體支援地方政府的公共安全與行政業務。2026 年 3 月至 6 月，AWS 與 CentralSquare 舉辦五場實體工作坊，讓工程團隊把 AI 驅動開發生命週期（AI-Driven Development Lifecycle，AI-DLC）用於支援請求、測試覆蓋缺口、框架升級、資料遷移與新功能開發。

團隊後來將工作坊的實務轉化為自己的基礎設施，包括 AI 測試架構、代理協作與共用技能庫。

🧩 **先串接工作系統，再讓代理執行多步驟任務**

團隊使用 Kiro 與 Claude Code 讀取程式碼庫並提出修改。Claude Code 透過 Amazon Bedrock 使用 Anthropic Claude 模型；CentralSquare 選擇 Bedrock，是為了沿用既有 AWS 帳號與治理機制。

團隊也透過模型上下文協定（Model Context Protocol，MCP）將工具連接到 DevOps 系統。該系統包含工單與持續整合、持續交付（CI/CD）流程。連接後，AI 代理可以讀取工單、附件與歷史紀錄，再把分析寫回團隊原本的工作位置。

其中一位工程師透過連接監控系統的 MCP，約一分鐘就定位問題；文章指出，過去定位這類問題需要數小時分析日誌。這是單一工程師的案例，不代表所有問題都有相同改善幅度。

🧩 **用共用脈絡與技能，減少重複探索**

為了讓工具了解程式碼庫，團隊把建置方式、程式碼組織與慣例寫入隨程式碼保存的脈絡檔。Claude Code 的 `/init` 指令可產生 `CLAUDE.md`；團隊再補充各產品的架構與限制，並將檔案提交至儲存庫，讓開發者的工作階段從相同脈絡開始。

團隊也把重複工作整理成可重用的書面指令，稱為「技能」（skills）。例如：

- 一項技能讀取工作項目、追查程式碼庫，並將根本原因分析寫回工單。
- 另一項技能實作修復，再交由開發者核准。
- 一位產品負責人建立預先篩選步驟，先分析新進缺陷並草擬測試案例。對經過篩選的缺陷，開發者熟悉問題的時間從數小時縮短至數分鐘。

一位工程師還將程式碼庫的語意索引（semantic index）作為 MCP 伺服器提供。在這位工程師的比較中，索引產生的規劃產出約為團隊先前僅使用規格驅動流程的三倍；文章未提供更完整的比較細節。

有效的技能與代理被收進共用庫，供超過 100 位工程團隊成員使用和改進。

📊 **框架升級的關鍵，是先建立驗證方式**

一支團隊從 Vue 2 升級至 Vue 3 時，沒有自動化升級路徑，而破壞性變更也讓既有測試套件無法跨版本執行。

團隊因此用 Playwright 建立並列驗證架構，讓一個代理操作兩個版本，確認各頁面與流程的行為是否一致。有了驗證方式後，升級工作才得以繼續。

這個案例的重點不只是加速修改，而是先處理「如何確認修改安全」的障礙。

⚠️ **小型熟悉變更，既有流程可能更合適**

並非所有工作都適合完整 AI-DLC 流程。一支交付流程成熟的團隊，將兩個使用者故事分別交給完整方法與既有流程處理；對熟悉程式碼中的小型變更，既有流程的結果較好。

另一支團隊評估地圖函式庫轉換後，認為不值得投入數個月及完整重新測試。文章指出，這套方法較常在新功能、測試覆蓋缺口、變更影響分析與大型現代化評估中發揮價值。

🎯 **讓流程規模符合任務，並保留人工責任**

工程團隊若要評估類似做法，可以先選一項真實工作，確認 AI 是否取得足夠脈絡、結果能否寫回既有工作系統，以及團隊能否驗證其產出。

AI-DLC 的開源工作流程提供從完整企業生命週期到輕量修復等不同配置。CentralSquare 的開發者仍須核准需求、計畫、程式碼、測試與審查回應，並可在修改程式碼前質疑假設；進入程式碼庫的內容，仍由開發者負責。

🔗 **來源**
- 標題：How CentralSquare builds and tests software with AI-driven development
- 作者／機構：Bill Screen／AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/how-centralsquare-builds-and-tests-software-with-ai-driven-development/

#AIDrivenDevelopment #AIDLC #AIAgents #MCP #SoftwareEngineering #DeveloperTools #AmazonBedrock #ClaudeCode #TestAutomation #DevOps
