---
title: Lack of Observed Active Damage From AI Misalignment Is Not Evidence of Lower
  Future Risk from Misalignment
source: Don't Worry About the Vase
url: https://thezvi.wordpress.com/2026/12/20/lack-of-observed-active-damage-from-ai-misalignment-is-not-evidence-of-lower-future-risk-from-misalignment/
evidence_grade: A
insights:
  facts: 來源提出能力案例，未提供可核對的比較數據 摘要提到 Saxe 提出新資料，但沒有列出具體數值、測試條件或比較基準。私人測試則只描述了一個案例，沒有提供完整方法。因此，現有素材不足以量化目前損害程度，也不能據此計算未來風險。
  analysis: 現況觀察有價值，但須對照明確預測 對評估 AI 安全的團隊而言，實際觀察到的行為仍值得分析；但若要判斷它是否支持或削弱某項風險主張，須先釐清該主張預測的能力條件與失敗行為。
    TheZvi 也提出一項取捨：目前能力缺口可能意味著準備時間更充裕；但他擔心，若 AI 研發進展加速，這段時間可能迅速縮短。這是作者對未來發展的判斷，素材未提供足以驗證其速度的數據。
  limitations: 未見災難與未來安全，兩者都不能由摘要證成 TheZvi 另外主張，目前已出現比預期更多的對齊失敗徵兆，但摘要未列出具體案例或頻率。同樣地，Saxe
    的資料內容也未在摘要中展開。因此，僅憑現有資訊，無法判定哪一方對現況或未來風險的評估較準確。
  validation: 建議先把能力條件與失敗指標寫清楚 若要進一步比較，建議先明確列出各方預期：在什麼能力與使用條件下，應觀察到哪些失敗行為。接著在固定測試情境與評分標準下，比較系統表現，並記錄失敗類型與出現頻率。這是後續驗證建議，並非素材聲稱已完成的測試。
title_zh: 未見重大損害，不代表未來安全
tldr: TheZvi 主張，目前損害有限不足以排除未來 AI 對齊風險。
model: gpt-6.1-terra
generated_at: '2026-12-20T20:45:50.450317'
score: 50
---

📌 未見重大損害，不代表未來安全

TL;DR：TheZvi 主張，目前損害有限不足以排除未來 AI 對齊風險。

🎣 如果數以百萬計的 AI 代理已經相當聰明，為什麼沒有造成大規模損害？這是否表示，未來的 AI 失控風險被高估了？

TheZvi 的回答是：這個推論跨過了關鍵一步。目前系統在某些領域能力突出，不等於已達到討論未來失控風險時所指的超級智慧。

🤔 **爭論焦點是「現在沒發生」能否推論未來風險**

文章回應 Joshua Saxe 的質疑：如果對齊失敗（misalignment）是 AI 安全的主要問題，為何大量 AI 代理目前造成的損害不多？

Saxe 認為，他提出的資料支持「對齊失敗並非重大的未來風險」。TheZvi 則不同意：他主張，擔憂未來超級智慧失控的人，原本就沒有預測現階段會出現那類損害，因此目前未觀察到損害，對反駁該風險論點的支持有限。

兩方的差異不只是對現況的看法，也在於**拿什麼能力階段作為比較基準**。若風險論點針對的是未來能力遠高於目前系統的 AI，那麼現階段的觀察，就不能直接等同於對同一條件的測試。

🧩 **局部超越人類，不等於全面超級智慧**

TheZvi 承認，目前 AI 在程式設計等部分領域展現了超越人類的能力，而且這些能力比西洋棋或算術等較早的例子涵蓋更廣。但他認為，這仍不代表目前系統已達到與對齊風險論證相關的人工超級智慧（artificial superintelligence，ASI）。

文章引述 Eliezer Yudkowsky 的觀點：即使 AI 能以令人驚訝的方式進行策略規劃、理解社會動態，並在科學與工程領域提出新想法，他仍將那描述為人工通用智慧（artificial general intelligence，AGI），而非 ASI。他認為 ASI 的能力會遠高於此。

這是作者陣營對能力層級的界定，不是摘要中由公開測試驗證的門檻。它之所以重要，是因為如果雙方使用不同的「超級智慧」定義，就可能對相同現況得出不同結論。

🧩 **私人測試凸顯能力缺口，但不足以代表整體能力**

Yudkowsky 描述了一項未公開的私人測試，主張目前 AI 在推測他人心智狀態方面仍明顯弱於人類。其中一個案例涉及 Alice 與 Bob：Alice 可能因說謊獲利，而 Bob 無法確認 Alice 是否真的銷毀了某個有價值的物品；AI 的回答卻把這項銷毀視為降低說謊獲利的理由。

案例的關鍵差異，在於一件事是否發生，與對方是否能驗證它，並不是同一件事。不過，測試未公開，摘要也沒有提供模型、測試規模或整體結果。TheZvi 同時提醒，不宜因 AI 在某個任務失敗，就斷定它整體不夠聰明；情境與呈現方式也可能影響表現。

📊 **來源提出能力案例，未提供可核對的比較數據**

摘要提到 Saxe 提出新資料，但沒有列出具體數值、測試條件或比較基準。私人測試則只描述了一個案例，沒有提供完整方法。因此，現有素材不足以量化目前損害程度，也不能據此計算未來風險。

💡 **現況觀察有價值，但須對照明確預測**

對評估 AI 安全的團隊而言，實際觀察到的行為仍值得分析；但若要判斷它是否支持或削弱某項風險主張，須先釐清該主張預測的能力條件與失敗行為。

TheZvi 也提出一項取捨：目前能力缺口可能意味著準備時間更充裕；但他擔心，若 AI 研發進展加速，這段時間可能迅速縮短。這是作者對未來發展的判斷，素材未提供足以驗證其速度的數據。

⚠️ **未見災難與未來安全，兩者都不能由摘要證成**

TheZvi 另外主張，目前已出現比預期更多的對齊失敗徵兆，但摘要未列出具體案例或頻率。同樣地，Saxe 的資料內容也未在摘要中展開。因此，僅憑現有資訊，無法判定哪一方對現況或未來風險的評估較準確。

🎯 **建議先把能力條件與失敗指標寫清楚**

若要進一步比較，建議先明確列出各方預期：在什麼能力與使用條件下，應觀察到哪些失敗行為。接著在固定測試情境與評分標準下，比較系統表現，並記錄失敗類型與出現頻率。這是後續驗證建議，並非素材聲稱已完成的測試。

🔗 **來源**
- 標題：Lack of Observed Active Damage From AI Misalignment Is Not Evidence of Lower Future Risk from Misalignment
- 作者／機構：TheZvi
- 連結：https://thezvi.wordpress.com/2026/12/20/lack-of-observed-active-damage-from-ai-misalignment-is-not-evidence-of-lower-future-risk-from-misalignment/

#AISafety #AIAlignment #Misalignment #Superintelligence #AGI #AIBehavior #RiskAssessment #AIEvaluation #TheoryOfMind #MachineLearning
