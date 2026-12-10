---
title: Claude Enterprise supports Microsoft Purview sensitivity labels (MIP)
source: Claude Blog
url: https://claude.com/resources/articles/microsoft-purview-sensitivity-labels
model: gpt-6.1-terra
generated_at: '2026-12-10T07:04:44.843473'
pinned: true
---

📌 Anthropic 將敏感度標籤帶入 Claude

TL;DR：Claude Enterprise 支援敏感度標籤，協助企業管控與稽核檔案使用。

🎣 企業已替檔案與郵件分類，但這些分類能否延伸到 AI 工具？Anthropic 宣布，Claude Enterprise 現在支援 Microsoft Purview 敏感度標籤（Microsoft Information Protection，MIP），讓企業能沿用既有分類，管控 Claude 對部分內容的處理。

🧩 **一份標籤清單，同時管控連接器與 Office 增益集**

組織擁有者可以在組織設定中連接 Microsoft Entra 租戶，選擇要封鎖的敏感度標籤。這份清單同時適用於 Microsoft 365 連接器，以及 Claude for Excel、PowerPoint、Word 和 Outlook。

當 Claude 透過連接器開啟被封鎖的檔案或郵件時，收到的是通知而非內容；在 Office 增益集中，使用者則會看到 Claude 無法用於該文件或郵件的訊息。**封鎖標籤不會改變使用者原有的 Microsoft 365 存取權限。**

🧩 **上傳時可交由既有資安工具決定放行或拒絕**

推論鉤子（inference hooks）可將 Claude 連接至組織既有的資料安全工具。測試版檔案檢查功能允許這些工具依敏感度標籤或檔案內容，決定是否接受附加至聊天或專案的檔案；被拒絕的檔案不會儲存，也不會傳給 Claude。

規則由組織自行在資安工具中設定。傳送檔案內容是獨立設定，因此也能只檢查標籤，而不傳送檔案本身。既有推論鉤子客戶的檔案檢查預設為關閉。

📊 **Compliance API 可在上傳事件中提供標籤 ID**

對 Word、Excel、PowerPoint 和 PDF 檔案，Compliance API 的活動紀錄（Activity Feed）現在可在上傳事件的新欄位中，提供從檔案讀取的敏感度標籤 ID。

資安資訊與事件管理系統（SIEM）可從既有活動紀錄讀取這些 ID，無須新增端點，例如針對高度機密標籤設定警示。

💡 **安全中心與連接器設定也納入管理視野**

安全中心現已向 Claude Enterprise 客戶正式開放，會將組織設定與 Anthropic 的設定最佳實務比較。管理人員可查看各控制項狀態、記錄 Claude 無法檢查項目的確認結果，並下載 PDF 報告。透過角色型存取控制（role-based access control），組織也能建立只查看安全中心的自訂角色，不必授予擁有者權限。

此外，管理員可透過 Admin API 和 Compliance API 查看組織內各連接器的設定、建立者及最後更新者。此功能目前為 Claude Enterprise 測試版，不適用於符合 HIPAA 準備要求的組織。

⚠️ **標籤與檔案檢查並非涵蓋所有情況**

標籤封鎖依賴 Microsoft 回報的標籤，不涵蓋所有檔案或使用介面；上傳檔案檢查也有涵蓋範圍限制。Compliance API 同樣不會涵蓋所有標籤或上傳事件。

標籤封鎖已正式開放；檔案檢查、Compliance API 標籤 ID 和連接器可見性仍為測試版，可用性依組織而異。

🎯 **依資料流選擇管控點**

對資安與平臺團隊而言，可以先盤點既有敏感度標籤，再分別評估連接器封鎖、上傳時檢查與上傳後稽核。部署前應確認各功能實際涵蓋的檔案與介面，避免把標籤支援視為全面保護。

🔗 **來源**
- 標題：Claude Enterprise supports Microsoft Purview sensitivity labels (MIP)
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/microsoft-purview-sensitivity-labels

#Claude #Anthropic #MicrosoftPurview #MIP #DataSecurity #SensitivityLabels #ComplianceAPI #InferenceHooks #EnterpriseSecurity #AccessControl
