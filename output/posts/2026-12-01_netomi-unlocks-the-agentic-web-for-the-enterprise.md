---
title: Netomi unlocks the agentic web for the enterprise
source: OpenAI Blog
url: https://openai.com/business/customer-stories/netomi-2026
model: gpt-6.1-terra
generated_at: '2026-12-01T07:53:17.719082'
pinned: true
---

📌 OpenAI 解析企業動態網頁體驗

TL;DR：Netomi 結合 OpenAI 模型與預先推理，依訪客訊號即時調整數位體驗。

🎣 企業的行銷、商務與客服各有目標，但對顧客來說，這些接觸點構成的是同一段關係。當訪客規模達到數百萬，企業如何兼顧個別需求與整體商業目標？

OpenAI 的客戶案例介紹 Netomi 的 Agentic Digital Experience（ADX）Studio：它不只讓聊天機器人回答問題，而是嘗試隨訪客探索網站或應用程式的過程，調整整體體驗。

🤔 **預先設計的顧客旅程，難以涵蓋所有情境**

傳統數位體驗工具需要團隊事先設計訪客路徑、產品呈現方式與個人化規則。顧客情境越多，團隊需要預想的決策也越多。

Netomi 希望利用推理能力，將顧客訊號與企業目標一起納入考量。不過，要在訪客探索時即時調整畫面，同時讓成本足以支撐數十億次造訪，是這項工作的技術挑戰；素材沒有提供實際延遲或成本數據。

🧩 **串流架構持續追蹤訪客與畫面的變化**

ADX Studio 的第一項設計是串流式 AI 架構（stream-based AI architecture）。相較於訊息與回應依序進行的輪次式互動，網站體驗涉及多個同時存在的元素：一個元素的位置或顯著程度改變，可能影響訪客對整個畫面的感受。

依照 OpenAI 的描述，系統運作流程包括：

1. 訪客探索頁面時，執行環境持續追蹤可見元素、排列方式與互動情形。
2. 系統接收顧客資料、當次瀏覽行為與外部條件等訊號，例如購買紀錄、停留時間及商品供應變化。
3. 執行環境套用事先準備的推理結果，並使用 OpenAI 模型進行更深入的推理。
4. 系統依顧客情境與企業目標，決定是否以及如何共同調整內容、優惠與版面。

當系統需要釐清訪客意圖時，也可以顯示嵌入頁面的對話元素「micro-elicits」，直接取得明確回饋。

🧩 **圖結構模型與預先推理，為即時決策準備品牌脈絡**

ADX Studio 的另外兩項設計，是圖結構數位世界模型（graph-structured digital world model）與預先推理（primed reasoning）。

數位世界模型將產品、內容素材、政策與可執行動作表示為不同節點，並記錄彼此關聯，例如哪些內容描述某個產品、顧客可以採取哪些動作，以及適用的政策。OpenAI 表示，模型可涵蓋數百萬個節點與數千萬條連結。

在訪客到來前，Netomi 使用 OpenAI 模型推理這些元素如何相互配合，並將結論儲存在模型中。訪客開始瀏覽後，系統套用先前結果，把即時推理集中在已發生變化的部分；背景層則追蹤條件變化，並在決策需要時檢查新資訊。

💡 **調整頁面時，同時權衡顧客訊號與企業目標**

在商品比較情境中，系統可組裝並排比較內容，提高訪客反覆查看的屬性之顯著程度，降低其多次略過的資訊權重。這些調整會使用企業核准的素材，並受品牌政策約束。

ADX Studio 也使用多目標最佳化（multi-objective optimization），衡量決策對不同業務職能的預期影響。例如，決定是否向顧客顯示促銷時，可以同時考量促銷帶來重複購買的潛力與退貨增加的風險。

除了頁面調整，ADX Studio 使用 GPT-Live 在品牌數位體驗中支援語音交流，並利用 OpenAI 的 Intelligent UI 呈現互動元素，讓顧客在頁面內評估選項並做出選擇。

🎯 **先模擬變更，再規劃實際測試**

對負責數位體驗的團隊而言，ADX Studio 提供幾種操作與檢視方式：

- **Cortex**：透過自然語言調查成效、要求變更，並探索建議的改善方式。
- **可觀測性與分析**：查看體驗如何調整，以及顧客如何回應。
- **Experience Simulator**：部署前比較不同歷史、目標與情境的合成受眾如何經歷調整，供團隊修正變更並規劃線上實驗。

這個案例的工程重點，是將品牌知識的預先整理與訪客造訪時的即時推理分開；不過，素材未提供實際部署成效、延遲或成本數據，無法據此評估其量化收益。

🔗 **來源**
- 標題：Netomi unlocks the agentic web for the enterprise
- 作者／機構：OpenAI
- 連結：https://openai.com/business/customer-stories/netomi-2026

#OpenAI #Netomi #AgenticAI #DigitalExperience #EnterpriseAI #Reasoning #Personalization #GraphModels #MultiObjectiveOptimization #IntelligentUI
