---
title: How Mozilla used GPT-6 Cyber to find 146 Firefox bugs
source: OpenAI Blog
url: https://openai.com/business/customer-stories/mozilla-firefox-security
model: gpt-6.1-terra
generated_at: '2026-12-12T08:51:21.464568'
pinned: true
---

📌 OpenAI：三週找出 146 個 Firefox 問題

TL;DR：Mozilla 用 GPT-6 Cyber 搜尋漏洞，結合自動驗證與工程師審查。

Firefox 經過數十年安全強化，還能在現有程式碼中找到多少問題？

OpenAI 報導，Mozilla 圍繞 GPT-6 Cyber 建立代理式工作流程，在約三週的測試中發現 146 個 bug，其中 17 個被評為高嚴重性。

🧩 **代理搜尋漏洞，既有工具負責測試**

Mozilla 的流程建立在安全研究人員原本使用的測試工具之上，以 Python 輕量封裝 Codex SDK 進行協調。它結合特定程式碼掃描、提交變更掃描，以及已知漏洞相關模式的搜尋。

目標選擇參考 Mozilla 的技術文件與威脅模型，也考量檔案層級的風險，例如記憶體安全性、是否接觸網頁內容。後續流程如下：

1. 每個目標交給各自在虛擬機器中運作的代理，代理可存取 Firefox 原始碼與 Mozilla 的模糊測試（fuzzing）工具。
2. 代理提出潛在漏洞假說並加以測試；發現必須通過確定性檢查，例如產生能讓 Firefox 當機的測試案例。
3. 第二個代理檢查結果是否有效，包括第一個代理是否修改程式碼才造成當機，並依 Mozilla 的威脅模型評估嚴重性。
4. 流程產生可重現的測試案例與建議修補程式，交由工程師審查。

📊 **已知漏洞的變體掃描也找出新問題**

除了搜尋新漏洞，Mozilla 也讓代理根據已知安全問題的模式，在程式碼庫中進行變體掃描（variant scanning）。

在一次掃描中，團隊從 2023 年修復的高嚴重性問題衍生出 198 個目標，找到 14 個新 bug，其中三個為高嚴重性。報導指出，變體掃描佔團隊掃描計畫在 9 月所發現 bug 的多數。

另據 Mozilla 於 10 月的說法，其**整體安全計畫**在 2026 年發現及修復的 bug 數量，皆約為 2025 年的八倍。這是整體計畫的數字，不能直接歸因於單一工作流程。

💡 **修補仍由工程師判斷與覆核**

通過驗證的發現會進入 Mozilla 的工程審查流程。瀏覽器工程師會檢視證據，確認建議修補是否處理根本問題，而不只是消除示範中的當機，並視需要修改程式碼。合併前，另一位工程師還會審查程式碼慣例與回歸測試。

Mozilla 也彙整錯誤追蹤、團隊討論與程式碼審查中的意見，找出生成修補程式和報告的反覆問題，再將指引加入代理指令。團隊目前聚焦於改善建議修補，並擴大提交變更掃描。

🎯 **讓可重現證據銜接既有審查流程**

對安全工程團隊而言，這個案例的重點不只是讓代理搜尋漏洞，而是要求發現通過確定性檢查、再由另一個代理驗證，最後交給工程師審查與修補。可重現測試案例與既有工具的整合，讓代理產出更容易進入原本的工程流程。

🔗 **來源**
- 標題：How Mozilla used GPT-6 Cyber to find 146 Firefox bugs
- 作者／機構：OpenAI
- 連結：https://openai.com/business/customer-stories/mozilla-firefox-security

#OpenAI #Mozilla #Firefox #GPT6Cyber #Cybersecurity #AIAgents #Fuzzing #VulnerabilityDetection #VariantScanning #CodeReview
