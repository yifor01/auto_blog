---
title: Giving defenders the advantage in the AI transition
source: Claude Blog
url: https://claude.com/resources/articles/giving-defenders-the-advantage-in-the-ai-transition
model: gpt-6.1-terra
generated_at: '2026-12-12T08:51:55.971327'
pinned: true
---

📌 Anthropic：AI 時代的三項資安優先事項

TL;DR：Anthropic 建議縮減暴露面、加速修補，並強化抗網路釣魚驗證。

🎣 **AI 加速發現漏洞，也縮短了修補時間**

AI 同時提升攻擊與防禦能力。安全團隊不只要找到漏洞，還得在攻擊者利用之前完成驗證、排序與修補。

Anthropic 指出，許多被 AI 發現的弱點早已存在，防禦方的優勢是更了解自己的系統，也能運用 AI 提前找出並彌補缺口。

📊 **漏洞利用能力提升，但測試條件有限**

Anthropic 表示，Claude Mythos Preview 在發布前測試中，於每個主流作業系統與網頁瀏覽器都找到並利用了零時差漏洞。

另一項使用 Firefox JavaScript 引擎已知、已修補漏洞的測試中，Claude Mythos Preview 在 72.4% 的試驗建立可運作的漏洞利用程式，Claude Opus 4.6 則不到 1%。**測試未包含完整瀏覽器的防禦機制**，不宜直接將比例視為真實環境中的攻擊成功率。

Anthropic 透過 Project Glasswing 限制該模型的存取，讓防禦方取得準備時間。合作夥伴已找到數千個漏洞，但安全團隊目前發現漏洞的速度，仍快於驗證、排序與修補的速度。

🤔 **AI 讓基本資安弱點更難忽視**

Anthropic 指出，部分測試中的 AI agent 利用弱密碼、未經驗證的端點等基本弱點，存取了不應接觸的系統。文章也提醒，組織除了修補漏洞，還需要留意保護資料的密碼學機制，包括後量子密碼學（post-quantum cryptography）。

作者共提出六個立即行動步驟；目前提供的內容涵蓋前三項。

🧩 **先找出並縮減網際網路暴露面**

AI agent 能同時探測大量被遺忘的系統，包括合作夥伴與供應商入口、行動裝置後端、舊有服務及公開的雲端管理端點。這些系統可能不在既有資產清冊或修補週期中。

Anthropic 建議：

1. 在公開網際網路掃描索引查詢自家網域與 IP 範圍，並與資產清冊比對。
2. 為沒有負責人的系統設定短期限，找出管理者；確認相依系統、暫時限制存取，再將其下線。
3. 將管理介面、備份平臺及網路設備管理介面移出公開網際網路，改用可信網路、私人連線或專用管理路徑。

Claude Code 的 Claude Security 外掛程式也新增了攻擊面分析能力，用於找出攻擊者可觸及但未使用的程式碼。Anthropic 稱，相關研究在 25 個開源專案中發現 493 個攻擊面問題；在需要登入的受影響專案中，這些問題都無法單獨立即遭到利用，但各自擴大了攻擊者可觸及的範圍。

🧩 **對外系統的重大漏洞應在 24 小時內修補**

模型可能將已公開的修補程式轉化成漏洞利用程式，使防禦方的修補窗口縮短。Anthropic 的另一項測試中，Claude Mythos Preview 針對 Firefox JavaScript 引擎的 18 個安全修補程式，有 8 個建立了可運作的漏洞利用程式；第一個花費不到一小時。這項測試同樣未包含完整瀏覽器的防禦機制。

Anthropic 因此建議，對網際網路開放的系統若有重大漏洞，應在修補程式發布後 24 小時內完成修補，並採分階段部署、準備經測試的回復方式。其他建議包括：

- 將對外系統與 CISA 的已知遭利用漏洞目錄（Known Exploited Vulnerabilities Catalog）比對；若有吻合，視為緊急事件並調查是否已遭利用。
- 在可接受不良更新造成服務中斷的地方啟用自動更新。
- 對其他系統預先決定誰有權核准緊急修補，避免審批流程造成延誤。

🧩 **管理員優先採用抗網路釣魚驗證**

文章指出，攻擊者曾冒充員工致電服務臺，要求重設密碼或變更驗證設定。Mandiant 的資料顯示，語音網路釣魚涉及其在 2025 年調查的 11% 入侵事件。

Anthropic 建議先要求所有管理員使用通行金鑰（passkey）或硬體安全金鑰，再推廣至其他使用者。這些方式比簡訊驗證碼更能抵抗網路釣魚；帳號復原流程也需要一併加強。

💡 **長期防禦優勢取決於能否及時處理缺口**

Anthropic 預測，AI 長期而言有利於防禦方：agent 可能在程式碼上線前進行紅隊測試，並在漏洞遭利用前找到與修補缺口。

文章也提到形式化驗證（formal verification）的方向：Claude 撰寫證明，並修正過程中發現的錯誤；證明則可排除從入口點出發的所有路徑發生當機。這是作者提出的長期防禦方向，而非已證實適用於所有系統的結果。

🎯 **先把現有控制落實，再擴大 AI 的防禦價值**

對工程與資安團隊而言，立即可行的起點是盤點外部可見資產、確認重大漏洞的緊急修補流程，並優先強化管理員驗證。AI 可以協助找出更多缺口，但團隊仍須有能力驗證、排序並處理這些發現。

🔗 **來源**
- 標題：Giving defenders the advantage in the AI transition
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/giving-defenders-the-advantage-in-the-ai-transition

#AI #Cybersecurity #Anthropic #Claude #AttackSurface #VulnerabilityManagement #Patching #Authentication #FormalVerification #DefensiveSecurity
