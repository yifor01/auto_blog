---
title: Scaling a coordinated response to critical vulnerabilities
source: OpenAI Blog
url: https://openai.com/index/vulnerability-response-with-ai
model: gpt-6.1-terra
generated_at: '2026-12-09T02:44:45.404177'
pinned: true
---

📌 OpenAI 用 AI 協調重大漏洞應變

TL;DR：OpenAI 用 Codex 協助追查跨產品漏洞，支援防護與修補協調。

🎣 AI 加速發現老舊軟體中的漏洞，卻也讓防守方承受更大的應變壓力。收到漏洞報告後，真正耗時的工作才開始：哪些產品受影響？不同設定是否改變風險？修補程式發布前又能做什麼？

OpenAI 以 NemesIIS 漏洞為例，說明如何結合 AI 分析、受控環境驗證，以及跨組織協作來回答這些問題。

🧩 **同一段共用軟體，不代表產品風險相同**

Searchlight Cyber 研究員 Adam Kues 使用 Codex 與 OpenAI 的 Daybreak 模型，發現 Windows 上 .NET 的嚴重漏洞 NemesIIS。該漏洞涉及 Microsoft Exchange Server 與 SharePoint Server 共用軟體中的一連串邏輯缺陷。

由於兩項產品使用共用軟體的方式不同，確認其中一項產品受影響，並不足以判斷另一項的風險。OpenAI 使用 Codex 分析兩項產品的二進位檔，並在自有系統的受控研究環境中獨立驗證結果。

📊 **測試中的兩種伺服器，攻擊條件不同**

- **Exchange Server**：在受測伺服器上，攻擊者無須登入即可執行遠端程式碼，也就是未經驗證的遠端程式碼執行（unauthenticated remote code execution，RCE）。
- **SharePoint Server**：在受測伺服器上，執行遠端程式碼需要具備新增或編輯網站內容權限的帳號。

對同時管理兩種系統的資安團隊而言，這項差異會影響伺服器的處理優先順序與防護方式。上述結果適用於文章所描述的受測伺服器，不宜直接推論所有版本與設定都有相同條件。

🤔 **漏洞揭露前，協作範圍延伸到暫時防護**

OpenAI 與 Searchlight Cyber 共同向 Microsoft 通報研究結果，並通知美國網路安全暨基礎設施安全局（CISA）。在 Microsoft 開發修補程式期間，OpenAI 也使用 Codex 在實驗室設計並測試暫時防護措施。

這類工作對需要時間測試、部署安全性更新的組織尤其重要。文章也提到另一個 PHP 漏洞案例：維護者主導修補，OpenAI 協助協調應變、測試修正，並發布工具協助組織辨識可能受影響的版本。

🎯 **先盤點 .NET Framework，再依官方指引更新**

Microsoft 已發布安全性更新，並指出漏洞影響範圍不只 Exchange 和 SharePoint。OpenAI 建議組織盡快盤點 Windows 環境中安裝受影響版本 .NET Framework 的位置、套用適用的安全性更新，並檢視 Microsoft 的指引。

這個案例也提醒工程團隊：針對共用軟體的漏洞，應分別確認各產品的使用方式與實際暴露情況，不能只憑單一產品的驗證結果判定整體風險。

🔗 **來源**
- 標題：Scaling a coordinated response to critical vulnerabilities
- 作者／機構：OpenAI
- 連結：https://openai.com/index/vulnerability-response-with-ai

#OpenAI #Codex #Daybreak #Cybersecurity #VulnerabilityManagement #CoordinatedDisclosure #DotNET #NemesIIS #RemoteCodeExecution #SecurityPatching
