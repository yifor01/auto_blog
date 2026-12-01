---
title: Claude projects are now in beta on Team and Enterprise plans
source: Claude Blog
url: https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise
model: gpt-6.1-terra
generated_at: '2026-12-01T07:55:05.245089'
pinned: true
---

📌 Anthropic 將 Claude 專案帶入團隊方案

TL;DR：Claude 專案支援平行執行多個工作執行緒，方便團隊管理跨對話任務。

🎣 一個工作往往需要研究、修改文件與調整程式碼，卻不一定適合塞進同一段對話。Anthropic 為 Team 與 Enterprise 方案帶來重新設計的 Claude 專案測試版，讓使用者從一個主對話提出需求，再追蹤拆分後的工作。

🧩 **主對話負責協調，多個執行緒平行工作**

新版專案以 **協調者（coordinator）** 作為主對話。使用者在其中描述工作、提出新需求或修正，Claude 會建立獨立的執行緒（thread），並平行執行。

使用者可以在主對話查看進度與需要介入的事項，也可以開啟個別執行緒，直接引導細節。每個新執行緒都會取得專案指示；雲端執行緒還會參考專案記憶，並在使用者關閉筆電後繼續工作。

新版專案可在網頁、桌面與行動應用程式使用，讓使用者從電腦或手機引導執行緒。每個新專案可從 Chat 和 Code 分頁開啟，但**不會與其他成員共享**。

💡 **從跨儲存庫修改到遷移，都能拆成執行緒**

Anthropic 提供的使用情境包括：

- **跨儲存庫修改**：要求 Claude 將各個服務更新至新的 lint 設定，為每個儲存庫執行獨立執行緒，並各自建立 pull request。
- **程式遷移**：要求 Claude 將應用程式從已棄用的函式庫遷出，工作會依專案指示拆分；新發現的錯誤也能放進同一個主對話。
- **整理支援工單**：上傳工單匯出資料，請 Claude 找出最常見的整合錯誤，後續執行緒可接續使用整理結果。

⚠️ **舊專案可選擇升級，但不是所有組織都適用**

既有專案改稱「經典專案」（classic project），仍可照常使用、建立，並與新版專案顯示在同一個清單中。升級是選擇性的，且只能由原建立者操作；共享專案及部分其他專案無法升級，使用自訂資料保留設定的組織在推出時也無法升級。

升級會封存原專案，之後可以還原，但**新版專案中完成的工作不會移回原專案**。

此外，部分組織無法使用新版專案，包括採用 HIPAA-ready 設定、零資料保留、客戶管理加密金鑰、部分自訂資料保留設定，或透過第三方供應商存取的組織。

🎯 **啟用前先確認管理設定與用量**

Project coordinator 設定推出後，組織擁有者可在 **Organization settings > Projects** 啟用。符合條件的 Team 組織自 12 月 9 日起預設陸續啟用，除非擁有者選擇保持停用；Enterprise 則維持停用，直到擁有者開啟。

專案消耗方案額度的速度快於單一對話，並依建立位置計費：Chat 分頁按 Cowork 計費，Code 分頁按 Claude Code 計費；兩種方案的價格不變。Enterprise 使用者也可在一定限制下，為自己建立的新專案加上測試版專案標籤，例如成本代碼。

啟用後，可在網頁、桌面或行動應用程式的側邊欄開啟 **Projects**，選擇 **New project**。對工程師而言，適合先挑選原本需要多段對話的工作，利用主對話追蹤進度，同時留意額度消耗與組織的資料設定。

🔗 **來源**
- 標題：Claude projects are now in beta on Team and Enterprise plans
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise

#Anthropic #Claude #AI #LLM #AIAgents #ParallelExecution #SoftwareEngineering #CodeMigration #DeveloperTools #EnterpriseAI
