---
title: OpenAI’s Skydive offers high-speed voice-controlled computer use
source: TechCrunch AI
url: https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/
evidence_grade: B
insights:
  facts: 最快模式宣稱每分鐘可點擊 300 次 以下數字均來自 OpenAI 的說法，素材未提供完整測試方法或獨立驗證結果： - Skydive 比 OpenAI
    既有的 Voice 快 17 倍；報導未說明比較指標與測試條件。 - 在「最快」模式下，Skydive 每分鐘可點擊 300 次，約為 ChatGPT 中
    Terra 模型的 26 倍。點擊速度不等同於任務完成速度或成功率。 - Skydive 提供給 Pro 使用者，但會消耗大量 token。報導指出，每月
    100 美元方案約可每週使用 5 小時便耗盡全部額度；每月 500 美元方案約為每週 25 小時。
  analysis: 低延遲互動有潛力，但使用成本需要納入考量 如果團隊需要透過語音快速操作電腦，或有無障礙操作需求，Skydive 的互動模式值得評估。不過，依報導的額度資訊，使用時間可能是規劃工作流程時的重要代價。
  limitations: 操作速度尚不足以證明整體任務效益 素材沒有提供端到端任務完成時間、成功率、安全機制的準確率，也沒有完整的比較條件。因此，尚不能據此判定
    Skydive 在一般任務中比鍵盤滑鼠更快，或評估其安全機制的實際可靠度。
  validation: 建議用相同任務比較速度、結果與額度消耗 若要評估導入，可選擇一項固定的電腦操作任務，比較 Skydive 與既有操作方式；控制任務內容與起始狀態，記錄完成時間、結果是否正確，以及
    Skydive 的額度消耗。這是建議的驗證方式，並非報導中已完成的測試。
title_zh: OpenAI Skydive 語音操控電腦
tldr: Skydive 結合語音與電腦操作，讓工程師能評估低延遲互動的新可能。
evidence:
- claim: '- Skydive 比 OpenAI 既有的 Voice 快 17 倍；報導未說明比較指標與測試條件。'
  excerpt: OpenAI says this new feature works 17x faster than its existing Voice offering.
- claim: '- 在「最快」模式下，Skydive 每分鐘可點擊 300 次，約為 ChatGPT 中 Terra 模型的 26 倍。點擊速度不等同於任務完成速度或成功率。'
  excerpt: “If any one of them is slow, the entire system slows down.” Hanson Wang,
    a member of OpenAI’s research team, said when operating in the “fastest” mode,
    Skydive can click 300 times per minute, which is about 26x faster than the company’s
    Terra model in ChatGPT.
- claim: '- Skydive 提供給 Pro 使用者，但會消耗大量 token。報導指出，每月 100 美元方案約可每週使用 5 小時便耗盡全部額度；每月
    500 美元方案約為每週 25 小時。'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-15T13:40:32.255525'
score: 88
---

📌 OpenAI Skydive 語音操控電腦

TL;DR：Skydive 結合語音與電腦操作，讓工程師能評估低延遲互動的新可能。

語音控制電腦並不是新概念，但如果使用者連續下達指令，AI 能否一邊操作、一邊完成安全檢查，而不讓人等太久？

OpenAI 推出的 Skydive 試圖解決這個問題。不過，操作速度宣稱與實際任務表現之間，仍需要更多證據。

🤔 **把語音與電腦操作結合在桌面應用程式**

Skydive 是桌面版 ChatGPT 的一項功能，使用者可透過語音向 OpenAI 模型下指令，控制電腦完成數位任務。

OpenAI 原本已有 AI 電腦操作與語音互動產品；Skydive 的重點，是以低延遲方式結合兩者，並讓安全系統跟上即時互動。在現場示範中，工程師以語音指示模型玩數字遊戲、撰寫電子郵件，並繪製產品說明的視覺圖解。

這種互動方式也有無障礙應用。OpenAI 分享的影片顯示，Danny Kurtzman 使用 Skydive 透過語音操作影片編輯軟體。

🧩 **即時操作需要模型、網路與用戶端共同配合**

OpenAI 產品與工程團隊成員 Ryan Hileman 表示，模型、網路和用戶端都必須高速運作；任何一環變慢，都會拖慢整體系統。

安全機制也因此調整。報導指出，其他執行環境逐次檢查提示的方式，不適用於 Skydive 的即時互動，因此團隊開發了兩階段安全機制：

1. **探測器（probe）**檢查模型內部啟動值，標記可能的不當行為。
2. **第二個推理系統**對被標記的情況進一步審查。

OpenAI 安全工程師 Tomer 表示，團隊讓探測器在即時運作的同時提高準確度，也盡量加快第二階段，以減少使用者執行付款等操作時的等待。報導未提供探測器準確率、審查延遲或具體架構。

📊 **最快模式宣稱每分鐘可點擊 300 次**

以下數字均來自 OpenAI 的說法，素材未提供完整測試方法或獨立驗證結果：

- Skydive 比 OpenAI 既有的 Voice 快 **17 倍**；報導未說明比較指標與測試條件。
- 在「最快」模式下，Skydive 每分鐘可點擊 **300 次**，約為 ChatGPT 中 Terra 模型的 **26 倍**。點擊速度不等同於任務完成速度或成功率。
- Skydive 提供給 Pro 使用者，但會消耗大量 token。報導指出，每月 100 美元方案約可每週使用 5 小時便耗盡全部額度；每月 500 美元方案約為每週 25 小時。

💡 **低延遲互動有潛力，但使用成本需要納入考量**

如果團隊需要透過語音快速操作電腦，或有無障礙操作需求，Skydive 的互動模式值得評估。不過，依報導的額度資訊，使用時間可能是規劃工作流程時的重要代價。

⚠️ **操作速度尚不足以證明整體任務效益**

素材沒有提供端到端任務完成時間、成功率、安全機制的準確率，也沒有完整的比較條件。因此，尚不能據此判定 Skydive 在一般任務中比鍵盤滑鼠更快，或評估其安全機制的實際可靠度。

🎯 **建議用相同任務比較速度、結果與額度消耗**

若要評估導入，可選擇一項固定的電腦操作任務，比較 Skydive 與既有操作方式；控制任務內容與起始狀態，記錄完成時間、結果是否正確，以及 Skydive 的額度消耗。這是建議的驗證方式，並非報導中已完成的測試。

🔗 **來源**
- 標題：OpenAI’s Skydive offers high-speed voice-controlled computer use
- 作者／機構：Tim Fernholz／TechCrunch AI
- 連結：https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/

#OpenAI #Skydive #ChatGPT #ComputerUse #VoiceControl #AI #LowLatency #AISafety #Accessibility #HumanComputerInteraction
