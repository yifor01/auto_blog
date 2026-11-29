---
title: OpenAI Somewhat Embeds Good Evaluators
source: Don't Worry About the Vase
url: https://thezvi.wordpress.com/2026/11/28/openai-somewhat-embeds-good-evaluators/
model: gpt-6.1-terra
generated_at: '2026-11-29T23:14:03.552856'
score: 64
---

📌 OpenAI 外部安全評估：權限仍有落差

TL;DR：OpenAI 啟動外部安全評估，但作者指出權限未達先前承諾。

🎣 **四家獨立機構進入 OpenAI，是否代表評估者能像員工一樣取得資訊？**

部落格作者 TheZvi 認為，這些合作具備調查價值，但現階段的權限與公開限制，仍不足以兌現 Sam Altman 先前對「員工級存取權限」的承諾。

🤔 **從員工級權限承諾，到第一階段評估**

Anthropic 承諾讓獨立評估者進駐並取得員工級存取權限後，Sam Altman 也承諾 OpenAI 會採取相同做法。11 月 16 日，OpenAI 與四家獨立評估機構簽署第一階段合作協議。

OpenAI 表示，評估者會依各項評估需求，取得研究人員使用的部分內部資源，包括模型檢查點（model checkpoints）、原始碼、訓練與評估資料、監控系統、技術文件，以及與相關研究人員和工程師討論的機會。

這次初步評估聚焦模型訓練與內部使用期間的對齊及安全防護。作者肯定合作本身，同時指出，**按評估需求提供部分資源，不等同於員工級存取權限**。

🧩 **四家機構各自檢查不同的安全問題**

- **Apollo Research**：以六人團隊進駐四個月，評估模型是否可能暗中違背開發者意圖，以及安全防護能否偵測這類行為。調查涵蓋訓練是否促成此類行為、安全測試是否能引出此類行為、內部使用中是否曾出現，以及相關推理是否可被偵測。
- **Goodfire**：派遣可解釋性（interpretability）研究人員，使用其平臺分析模型內部，重點是訓練過程監控、除錯與對齊。評估主要供 OpenAI 內部研究人員參考，Goodfire 也將隨合作進展公開心得與發現。
- **METR**：第一階段聚焦 OpenAI 規模最大的強化學習（reinforcement learning）訓練過程，搜尋現有測試與監控可能遺漏的未對齊行為。雙方也初步同意進行另一項範圍預期更廣的監控評估，但仍須就範圍達成共識。
- **Transluce**：檢查 OpenAI 訓練後對齊評估的品質與涵蓋範圍，取得選定模型、評估結果、相關行為資料及安全案例文件，以進行獨立測試。雙方也有意在 2027 年初進行後續評估，提供更廣的存取權限。

⚠️ **存取範圍與公開限制，決定外部評估能回答多少問題**

Apollo 預計發布兩份報告，說明方法、結論與限制，包括無法評估的問題。OpenAI 可要求遮蓋機密資訊，但不能僅因發現不利而要求遮蓋。至於來自員工討論的資訊，除非 OpenAI 正式確認，或 Apollo 能獨立證實，否則不能公開。

其他合作也有明確邊界：METR 第一階段的範圍，比其原先提出的廣泛未對齊行為調查更窄；作者指出，Transluce 的初次合作為期六週，權限遠低於員工水準，也不能向大眾公開僅供內部使用的模型之評估結果。

作者認為，這些合作若能作為擴大後續評估範圍與權限的起點，是正面進展；但目前不能視為已達成較早的承諾。

🎯 **評估獨立性時，也要檢查權限與揭露條件**

對 AI 安全工程師而言，判讀外部評估不能只看是否有獨立機構參與。更需要確認評估涵蓋哪些模型與訓練階段、能取得哪些資料，以及結果能公開到什麼程度。這些條件會影響評估者能檢驗的主張，也會影響外界對結論的判讀。

🔗 **來源**
- 標題：OpenAI Somewhat Embeds Good Evaluators
- 作者／機構：TheZvi
- 連結：https://thezvi.wordpress.com/2026/11/28/openai-somewhat-embeds-good-evaluators/

#OpenAI #AISafety #ModelEvaluation #AIAlignment #IndependentEvaluation #Interpretability #ReinforcementLearning #ModelMonitoring #RedTeaming #AISafeguards
