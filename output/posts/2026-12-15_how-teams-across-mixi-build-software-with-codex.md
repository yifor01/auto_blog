---
title: How teams across MIXI build software with Codex
source: OpenAI Blog
url: https://openai.com/business/customer-stories/mixi-codex
evidence_grade: B
insights:
  facts: MIXI 回報八成以上程式工作有 AI 協助 OpenAI 客戶案例引述 MIXI 表示，截至 2026 年 10 月，AI 協助了公司至少 80%
    的程式工作；素材未說明這項比例的計算方式或比較基準。 MIXI 也表示，其由 4 至 6 人組成的 Small Pods 團隊使用 Codex 產生程式碼並執行測試，結合快速決策後，可在幾個月內測試新服務；過去相同流程約需
    18 個月。素材未提供更精確的時間或控制條件。
  analysis: 工具效益與團隊決策方式需要一起看 對需要頻繁驗證構想的團隊而言，Codex 可能有助於縮短從想法到可測試成果的距離。不過，Small Pods
    案例同時提到快速決策，因此不能把時間差全部歸因於 Codex。
  limitations: 案例尚不足以證明測試覆蓋率或長期成效 素材沒有提供遊戲測試的覆蓋率、錯誤發現率或與人工測試的量化比較；也沒有提供機器人試驗的成效。AI
    能完成部分操作，不等於已證明能取代人工測試。
  validation: 建議先用相同任務比較，再決定擴大範圍 若團隊想評估類似做法，可先選定一組固定的遊戲測試任務，讓人工與 AI 在相同裝置、功能版本及測試條件下執行，比較完成時間、未完成步驟與發現的問題，並將安全及法務審查納入導入決策。
title_zh: OpenAI 揭露 MIXI 的 Codex 實務
tldr: MIXI 用 Codex 協助遊戲測試與軟體開發，擴大團隊的實作能力。
evidence:
- claim: OpenAI 客戶案例引述 MIXI 表示，截至 2026 年 10 月，AI 協助了公司至少 80% 的程式工作；素材未說明這項比例的計算方式或比較基準。
  excerpt: AI assists with at least 80% of MIXI’s coding work.* An employee with no
    programming experience built the software and assembled the hardware for the Romi
    trial in about a week.
model: gpt-6.1-terra
generated_at: '2026-12-15T13:35:30.618662'
pinned: true
---

📌 OpenAI 揭露 MIXI 的 Codex 實務

TL;DR：MIXI 用 Codex 協助遊戲測試與軟體開發，擴大團隊的實作能力。

🎣 遊戲測試不只要找出程式錯誤，也要發現玩家在哪裡不知道該怎麼繼續。MIXI 的做法是讓 Codex 操作實體裝置，觀察 AI 是否也會在這些地方卡住。

同一套工具也被用在非工程工作中：一名從未寫過程式的員工，為機器人試驗建立了軟體原型。這些案例顯示的不是單一開發流程，而是不同團隊如何把 AI 納入既有工作。

🧩 **Codex 連接實體手機，從操作過程觀察問題**

MIXI 的品質保證（QA）團隊需要測試持續新增功能的遊戲。過去，手動確認遊戲是否依設計運作，讓測試人員較少時間提出玩家體驗改善建議。

團隊使用 MCP 將 Codex 連接到實體 Android 與 iOS 裝置，讓它讀取畫面並操作遊戲。Codex 起初難以準確判斷點擊位置，現在已能執行預期動作；團隊正探索跨多個裝置與工作階段平行測試。

MIXI 表示，AI 卡住的地方，往往也是不常玩遊戲的人會卡住的地方。相較於只依測試步驟檢查，團隊希望藉此留意容易忽略的體驗問題。

🧩 **非工程員工一天完成機器人軟體原型**

MIXI 與外部夥伴在高齡者住宅進行試驗，測試室溫升高時，對話式 AI 機器人 Romi 的語音提醒是否能促使住戶開啟冷氣。

負責建立試驗系統的業務端員工沒有程式設計經驗。他們使用 Codex 與 RomiCore SDK，將 Romi 連接到溫濕度感測器；系統會記錄室溫並追蹤冷氣是否使用。員工也在 Codex 引導下設計系統、撰寫軟體、採購零件並組裝紅外線接收器。

軟體原型在一天內完成；包含採購零件在內，系統約一週後準備好測試。素材並未提供試驗結果，因此不能據此判斷語音提醒是否有效。

🤔 **擴大實作範圍，也把審查納入發布流程**

MIXI 在推廣 AI 使用前，訂定安全與機密資訊處理規則。隨著更多員工建立軟體，公司也將安全與法務審查納入發布流程。

各部門每月向 AI 推進委員會回報投資報酬與構想到上市所需時間；公司提高有成果團隊的使用額度，也保留預算嘗試價值尚不確定的構想。部門內的 AI 推廣人員則協助同事分享經驗，工作坊也會交流引導 AI 執行特定任務、可重複使用的指令集（skills）。

📊 **MIXI 回報八成以上程式工作有 AI 協助**

OpenAI 客戶案例引述 MIXI 表示，截至 2026 年 10 月，AI 協助了公司至少 80% 的程式工作；素材未說明這項比例的計算方式或比較基準。

MIXI 也表示，其由 4 至 6 人組成的 Small Pods 團隊使用 Codex 產生程式碼並執行測試，結合快速決策後，可在幾個月內測試新服務；過去相同流程約需 18 個月。素材未提供更精確的時間或控制條件。

💡 **工具效益與團隊決策方式需要一起看**

對需要頻繁驗證構想的團隊而言，Codex 可能有助於縮短從想法到可測試成果的距離。不過，Small Pods 案例同時提到快速決策，因此不能把時間差全部歸因於 Codex。

⚠️ **案例尚不足以證明測試覆蓋率或長期成效**

素材沒有提供遊戲測試的覆蓋率、錯誤發現率或與人工測試的量化比較；也沒有提供機器人試驗的成效。AI 能完成部分操作，不等於已證明能取代人工測試。

🎯 **建議先用相同任務比較，再決定擴大範圍**

若團隊想評估類似做法，可先選定一組固定的遊戲測試任務，讓人工與 AI 在相同裝置、功能版本及測試條件下執行，比較完成時間、未完成步驟與發現的問題，並將安全及法務審查納入導入決策。

🔗 **來源**
- 標題：How teams across MIXI build software with Codex
- 作者／機構：OpenAI
- 連結：https://openai.com/business/customer-stories/mixi-codex

#OpenAI #Codex #MIXI #AIAssistedCoding #GameTesting #QualityAssurance #MCP #Robotics #SoftwareDevelopment #Prototyping
