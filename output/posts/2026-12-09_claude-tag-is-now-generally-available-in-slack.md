---
title: Claude Tag is now generally available in Slack
source: Claude Blog
url: https://claude.com/resources/articles/claude-tag-generally-available-in-slack
model: gpt-6.1-terra
generated_at: '2026-12-09T02:51:55.277090'
score: 81
---

📌 Anthropic 開放 Slack 團隊協作

TL;DR：Claude Tag 正式開放，讓團隊在 Slack 對話中協作處理任務。

🎣 **不必每次都重新交代背景**

在 Slack 討論串中標記 @Claude，就能把工作交給它。將 Claude 加入頻道後，它可以理解頻道對話與討論串，並隨新訊息調整回應，讓團隊一起引導它，或讓它接續其他人尚未完成的工作。

Anthropic 宣布 Claude Tag 已正式開放（generally available）。目前每週有超過 100 個國家、20,000 多個組織使用這項功能。

🧩 **Claude 可依頻道脈絡決定是否加入**

Claude 會根據頻道近期訊息、記憶，以及團隊給它的指示，決定何時介入。它也會為每個頻道保留筆記，成員可以修正內容，協助它逐漸掌握團隊的工作方式。

Claude 可以在未被標記時加入討論；若團隊不希望它主動介入，可將頻道設為「Only when @-mentioned」，限制它只在被標記時回應。團隊也能直接透過對話給予具體指示，讓 Claude 承擔組織所需的行為與角色。

💡 **從錯誤回報到資料查詢，都可留在討論串內**

連接外部工具後，Claude Tag 可支援不同工作流程：

- **軟體開發**：連接 GitHub 後，工程團隊可以回報錯誤，取得拉取請求草稿（draft pull request）。
- **資料分析**：連接 Snowflake 等資料倉儲後，頻道成員可用自然語言提問，取得查詢語句與圖表。
- **事件處理**：團隊可設定 Claude 監看告警，使用已連接的工具進行調查，協助處理值班告警、錯誤回報與支援請求。

Anthropic 表示，約五分之四的事件調查是在沒有人標記 Claude 的情況下開始；Claude 接手告警時，通常會在一分鐘內回覆。

在 Anthropic 自身的一次事件中，約 44 個新服務測試停止執行。Claude 將問題追溯到當天早上啟用的功能旗標（feature flag），並在團隊還原後確認錯誤率回到基準水準。這是產品公告中的個案，不能直接視為所有團隊都會得到相同結果。

🔒 **管理員控制連接器、存取範圍與稽核**

Claude 預設沒有外部系統的存取權限。管理員可選擇每個連接器開放給哪些頻道；使用者也可連接自己的帳號，供個人請求使用。

頻道中的 Claude 可設定使用自己的服務帳號，其操作會顯示在工具的稽核紀錄中；使用成員個人連接器的操作則記錄在該成員名下。Anthropic 代管的頻道工作階段在沙箱（sandbox）中執行，管理員新增的憑證不會放入其中。

預設情況下，Claude 可以搜尋它未加入的公開頻道，但搜尋不包含私人頻道；工作區擁有者（Owner）可限制搜尋權限。頻道內的權限檢查器也可標記或阻止 Claude 即將執行的操作。

⚠️ **費用與可用性需在導入前確認**

Claude Tag 適用於 Team 與 Enterprise 方案，由 Owner 配對工作區並設定支出上限；Team 方案需先購買用量額度。加入 Slack 不收取每席費用，但頻道與群組私訊中的工作依用量計費，在適用時受支出上限約束。連接帳號的一對一私訊則計入該使用者的席次費用，不受前述上限約束。

此外，以下限制值得先確認：

- 訪客頻道與 Slack Connect 頻道預設不啟用，需由管理員開啟。
- Enterprise 管理員可使用委派管理，以及仍在測試階段的 Claude Tag API，管理 Claude Tag 與其存取權限。
- 使用零資料保留、客戶自管加密金鑰，或 Claude Code 與 Cowork 的 HIPAA 設定之組織無法使用；Claude Tag 也不支援資料落地。
- Claude Tag 不在業務夥伴協議（BAA）涵蓋範圍內，僅適用於不涉及受保護健康資訊的工作。

🎯 **從告警分流頻道小規模開始**

若團隊想評估 Claude Tag，Anthropic 建議先選一個繁忙的分流或值班頻道，加入 Claude，並在下一次請求時標記它。開始前應先確認頻道存取、連接器權限、支出上限與稽核設定，再觀察它如何利用既有對話協助調查。

🔗 **來源**
- 標題：Claude Tag is now generally available in Slack
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/claude-tag-generally-available-in-slack

#Claude #Anthropic #Slack #AIAssistant #TeamCollaboration #IncidentResponse #OnCall #Connectors #AccessControl #AuditLogging
