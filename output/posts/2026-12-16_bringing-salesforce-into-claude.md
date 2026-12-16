---
title: Bringing Salesforce into Claude
source: Claude Blog
url: https://claude.com/resources/articles/salesforce-in-claude
evidence_grade: B
insights:
  validation: 權限與核准是導入前提 管理員需為組織連接 Salesforce，並選擇哪些群組可使用外掛；銷售人員則以自己的 Salesforce 憑證登入。Claude
    只能讀取該使用者有權限存取的資料，且預設會在寫入前請銷售人員核准每項建議變更。 Salesforce MCP 可透過 marketplace 直接安裝；若要安裝外掛，管理員可透過
    AgentExchange 申請存取，再為整個組織連接 Salesforce。 建議先比較會議準備與紀錄更新 導入前可選定一類會議，分別以既有手動流程與外掛處理同類資料，控制資料來源與審核標準，再比較準備時間、資訊遺漏及建議更新需要修改的情況。這是驗證建議，並非已執行的測試。
  facts: 來源提供使用規模，未提供效能比較 Anthropic 表示，GitLab、Siemens 與 Legora 已在組織內部署此功能，另有 14,000
    名 Salesforce 銷售人員在工作中使用。素材未提供受控比較、錯誤率或整體節省時間的量化結果。
  analysis: 跨系統整理可減少手動彙整，但仍需人工審核 如果銷售團隊經常在多個系統間準備會議或更新 CRM，這套流程可作為減少手動整理的選項。不過，預設核准機制也表示，團隊仍需安排人員檢視建議變更。
  limitations: 連接器與技能的內部方法尚未揭露 素材沒有說明技能的實作細節、資料彙整方法，或機會評分的技術機制；因此無法據此判斷其準確度，也無法與其他工具做效能比較。
title_zh: Anthropic 串接 Claude 與 Salesforce
tldr: Salesforce 外掛串接銷售資料，協助團隊整理資訊並更新 CRM。
model: gpt-6.1-terra
generated_at: '2026-12-16T08:33:24.245853'
score: 81
---

📌 Anthropic 串接 Claude 與 Salesforce

TL;DR：Salesforce 外掛串接銷售資料，協助團隊整理資訊並更新 CRM。

🎣 準備一場客戶會議，銷售人員可能得先從 CRM、郵件、通話紀錄與 Slack 拼湊資訊。Anthropic 希望讓 Claude 代勞這些整理工作，並在使用者核准後更新 Salesforce。

🤔 **從手動彙整資料，改為由 Claude 協助處理**

Anthropic 宣布，與 Salesforce 共同建立的 Salesforce in Claude 外掛，已在 Team 與 Enterprise 方案正式開放使用。外掛包含 37 項技能（skills），涵蓋客戶研究、會議準備、銷售管線檢視與 CRM 更新等工作。

與原本由銷售人員手動彙整分散資訊的做法相比，外掛讓 Claude 能整理資料、產生建議，並操作 Salesforce 紀錄。Salesforce 仍是正式紀錄的保存系統。

🧩 **兩個連接器分工，首次使用會建立專屬 Artifact**

外掛包含兩個連接器（connectors）：

- **Salesforce 連接器**：讓 Claude 依權限讀取資料並執行操作，例如摘要客戶歷程、更新銷售機會、記錄通話或建立後續任務。
- **Slack 連接器**：處理交易頻道摘要與客戶團隊討論串，供技能讀寫。

銷售人員首次使用時，設定技能會辨識其工具與連接器，並建立依職務與負責客戶組合量身設定的 Claude Artifact。

以會議準備為例，Claude 可整理 Salesforce、Slack 與電子郵件中的相關資訊，包括進行中的銷售機會、團隊討論和先前通話留下的問題。會議後，Claude 也能根據逐字稿或筆記草擬跟進郵件、Slack 摘要及銷售機會更新，交由銷售人員檢視。

🎯 **權限與核准是導入前提**

管理員需為組織連接 Salesforce，並選擇哪些群組可使用外掛；銷售人員則以自己的 Salesforce 憑證登入。Claude 只能讀取該使用者有權限存取的資料，且**預設會在寫入前請銷售人員核准每項建議變更**。

Salesforce MCP 可透過 marketplace 直接安裝；若要安裝外掛，管理員可透過 AgentExchange 申請存取，再為整個組織連接 Salesforce。

📊 **來源提供使用規模，未提供效能比較**

Anthropic 表示，GitLab、Siemens 與 Legora 已在組織內部署此功能，另有 14,000 名 Salesforce 銷售人員在工作中使用。素材未提供受控比較、錯誤率或整體節省時間的量化結果。

💡 **跨系統整理可減少手動彙整，但仍需人工審核**

如果銷售團隊經常在多個系統間準備會議或更新 CRM，這套流程可作為減少手動整理的選項。不過，預設核准機制也表示，團隊仍需安排人員檢視建議變更。

⚠️ **連接器與技能的內部方法尚未揭露**

素材沒有說明技能的實作細節、資料彙整方法，或機會評分的技術機制；因此無法據此判斷其準確度，也無法與其他工具做效能比較。

🎯 **建議先比較會議準備與紀錄更新**

導入前可選定一類會議，分別以既有手動流程與外掛處理同類資料，控制資料來源與審核標準，再比較準備時間、資訊遺漏及建議更新需要修改的情況。這是驗證建議，並非已執行的測試。

🔗 **來源**
- 標題：Bringing Salesforce into Claude
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/salesforce-in-claude

#Anthropic #Claude #Salesforce #Slack #CRM #SalesAutomation #MCP #AIConnectors #SalesOperations #AIAssistant
