---
title: Intuit and OpenAI build NightFalcon to secure complex workflows
source: OpenAI Blog
url: https://openai.com/business/customer-stories/intuit
model: gpt-6.1-terra
generated_at: '2026-12-03T19:06:05.275048'
pinned: true
---

📌 OpenAI 與 Intuit 打造跨服務安全審查

TL;DR：NightFalcon 結合業務脈絡與 AI，協助工程師追查跨服務漏洞。

🎣 **功能測試通過，不代表業務流程安全**

一個報銷流程可能分別由不同服務負責登記、核准與付款。如果核準後的金額能被其他人修改，卻不必重新核准，付款服務仍可能照著原有的核準狀態支付較高金額。

這類問題牽涉多個服務與程式碼儲存庫，光看單一程式碼片段不一定能掌握。Intuit 與 OpenAI 合作打造的 NightFalcon，目標就是把潛在漏洞連回受影響的業務流程，協助工程師驗證並修正。

🧩 **從程式碼圖譜追查業務規則**

NightFalcon 結合 Intuit 的應用程式知識，以及透過 Daybreak Red 和 Daybreak Blue 提供的 OpenAI 模型能力。雙方在 Intuit 的初始實作上，改進了代理指令、脈絡工程（context engineering）與協作編排（orchestration）。

其審查流程包括：

1. **建立程式碼圖譜（code graph）：**整理應用程式中的服務、資料與工作流程如何相連。
2. **加入業務規則：**團隊可提供政策與授權規則，協助判斷誰能執行哪些操作，以及應由哪個服務檢查權限。
3. **追查潛在漏洞：**代理沿著應用程式的工作流程調查，尋找業務邏輯缺陷。
4. **對高嚴重程度發現進行對抗式審查：**由其他代理挑戰證據，可能駁回發現、縮小問題範圍，或提出需由工程師釐清的問題。
5. **產出報告：**彙整受影響的程式碼、佐證、重現步驟與建議修正方式，交由安全與工程團隊驗證處理。

📊 **Intuit 回報 87% 的發現已確認並修復**

Intuit 表示，在其使用 NightFalcon 的結果中，**87% 的發現被確認為漏洞且已修復**，其餘則被評估為無害。最常見的發現包括：

- 授權缺口：約佔十分之三。
- 過度授權：接近十分之二。
- 缺少身分驗證：約佔七分之一。

這些問題都需要結合業務脈絡判斷，例如誰應該能修改紀錄，以及哪個服務負責檢查權限。

⚠️ **代理審查不能取代工程師驗證**

NightFalcon 會讓其他代理挑戰高嚴重程度發現的證據，但審查後仍可能留下需要工程師釐清的問題。報告提供的證據與重現步驟，是為了協助團隊判斷問題是否真實、能否觸及及利用，並決定修正優先順序。

🎯 **把安全規則連回完整工作流程**

對安全與工程團隊而言，這項實作的價值在於將「誰可以做什麼」和「哪個服務負責檢查」納入跨服務審查，而不只檢視單一元件。團隊也可從多筆發現中找出反覆出現的弱點與共同根因，安排影響範圍更廣的修正。

Intuit 已將 NightFalcon 開源，供其他安全團隊在發布前及應用程式持續演進時，延伸其複雜工作流程審查方法。素材未提供安裝或使用範例。

🔗 **來源**
- 標題：Intuit and OpenAI build NightFalcon to secure complex workflows
- 作者／機構：OpenAI
- 連結：https://openai.com/business/customer-stories/intuit

#NightFalcon #OpenAI #Intuit #Cybersecurity #SecurityReview #AIAgents #Authorization #BusinessLogic #CodeGraph #VulnerabilityDetection
