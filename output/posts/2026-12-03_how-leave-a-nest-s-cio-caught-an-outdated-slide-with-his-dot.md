---
title: How Leave a Nest’s CIO caught an outdated slide with his dot
source: OpenAI Blog
url: https://openai.com/business/customer-stories/leave-a-nest
model: gpt-6.1-terra
generated_at: '2026-12-03T19:08:16.875863'
pinned: true
---

📌 OpenAI 的 dot 如何揪出過時投影片

TL;DR：Leave a Nest 用 AI agent 彙整資訊、提示問題，並在人員指示下調整用量。

🎣 **投影片還沒講出去，AI 就先發現資訊過時**

一場工作坊的前一天，Leave a Nest 資訊長 George Yoshida 收到 AI agent「dot」的提醒：第 37 張投影片的說明已經過時。Yoshida 沒有要求它檢查簡報，dot 也沒有直接修改，而是指出差異並建議替代文字。

這個案例呈現的不是單純回答問題的 AI，而是能從工作資訊中找出待處理事項，再交由人判斷如何行動的代理。

🧩 **結合對話與行事曆，找出可能遺漏的事項**

Yoshida 將 dot 連接到 Slack、Gmail、Google Calendar 和 Salesforce。根據 OpenAI 的案例報導，dot 會利用他的對話與行事曆資訊，找出與工作相關的事項並建議下一步。

投影片的問題涉及 Slack 行動版開啟 HTML 檔案的條件：Yoshida 已確認小於 1 MB 的檔案可以開啟，並曾在 Slack 與同事討論，但投影片仍寫著檔案必須至少 1 MB。dot 提醒他這項差異，除了建議替換文字，也提出如果來不及修改簡報，可以在口頭說明時更正。

🎯 **一個 Slack 討論串完成申請、審查與調整**

dot 每天會自動在 Slack 發布員工的 ChatGPT 用量。達到個人用量上限的員工，可以直接在討論串回覆申請調整；Yoshida 審查後，再指示 dot 更改上限。

員工也能用自己的話描述 IT 問題，dot 透過 Slack 討論串釐清狀況。涉及設定變更時，Yoshida 會先審查建議，再要求 dot 執行。這讓 AI 協助處理流程，但變更決策仍由人員把關。

📊 **集團共有 44 個活躍 dots**

OpenAI 報導指出，dot 的使用從 Leave a Nest Knowledge 擴及集團內其他 ChatGPT Enterprise 使用者。截至 2026 年 11 月 10 日，集團共有 **44 個活躍 dots**。

另一個例子是，dot 提醒 Yoshida 留意一則他可能錯過的 Slack 貼文：有人擔心發生資料外洩。後來發現疑慮源自誤解；Yoshida 表示，dot 讓他得以在當天早上向對方釐清。

💡 **dot 負責整理資訊，Codex 負責建置**

Yoshida 對兩者的分工是：需要建置東西時使用 Codex；需要蒐集、整理資訊、提示可能遺漏的事項，或討論尚未成形的想法時，則使用 dot。

他也讓 dot 存取自己的兩臺工作用 Mac，並在晨間散步時與 dot 回顧工作、設定當日優先順序；若有適合 Codex 建置的事項，就直接下達指示。團隊將這種工作方式稱為「離開鍵盤」（Away from Keyboard，AFK）。

🎯 **讓代理先提出建議，再由人核准變更**

對工程團隊而言，這個案例值得參考的做法是區分「發現問題」與「執行變更」：讓代理跨工具整理資訊、指出不一致之處或釐清需求，涉及帳號用量與設定時，再由負責人審查並指示執行。

案例提供的是 Leave a Nest 的實際使用情境，並未提供 dot 的詳細實作方式或整體成效比較；若要評估導入，仍需進一步確認可用的整合方式與控制機制。

🔗 **來源**
- 標題：How Leave a Nest’s CIO caught an outdated slide with his dot
- 作者／機構：OpenAI
- 連結：https://openai.com/business/customer-stories/leave-a-nest

#OpenAI #AIAgents #Codex #ChatGPT #Slack #EnterpriseAI #WorkflowAutomation #HumanInTheLoop #InformationManagement #AwayFromKeyboard
