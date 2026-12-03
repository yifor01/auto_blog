---
title: 'One attempt isn''t enough: Letting coding agents try again changes the leaderboard'
source: Databricks
url: https://www.databricks.com/blog/one-attempt-isnt-enough-letting-coding-agents-try-again-changes-leaderboard
model: gpt-6.1-terra
generated_at: '2026-12-03T19:14:22.703671'
score: 83
---

📌 Databricks：編碼代理重試後排名翻轉

TL;DR：Try Again 評估讓編碼代理修正失敗方案，揭露單次測試看不到的排名差異。

🎣 第一次解題最好的編碼代理，多試幾次後還是冠軍嗎？Databricks 的測試顯示，答案不一定：給代理重新檢查與修正的機會，可能改變模型排名。

## 🤔 單次評估看不到代理如何修正錯誤

常見的編碼基準測試會提供程式碼庫、環境、測試與提示，再根據代理的第一次嘗試評分。但實際開發時，使用者往往會要求代理修改結果，單次成敗無法呈現這段過程。

一種評估多輪互動的方式，是用另一個代理模擬使用者、產生回饋。不過，Databricks 指出，這會增加複雜度，也必須避免回饋洩漏標準解答，或為實驗帶入變異與偏誤。

## 🧩 只告知通過幾項檢查，讓代理自行重試

Databricks 提出的 **Try Again** 評估方式，不嘗試模擬詳細的人類評論，而是在方案未通過測試時，提供高層次的重試回饋：

1. 依照原有編碼基準測試執行代理。
2. 若方案未通過，告知代理通過了多少項檢查，但不說明哪些失敗或失敗原因。
3. 代理在相同工作區接續修改先前方案。
4. 成功或用完最多五次總嘗試後，結束評估。

Databricks 以**累積解題率**衡量結果，也就是在前 N 次嘗試內成功完成的任務比例。這提供了一種較輕量的方式，觀察代理在少量回饋下的自我修正能力。

## 📊 五次嘗試後，排名可能反轉或差距縮小

Databricks 在兩個基準上測試：SWE-bench-Live 的 97 個任務，以及來自內部編碼代理使用情境的 Databricks Bench V2，共 100 個任務。前者評估代理解決 GitHub issue 的能力；研究團隊篩選出標準修補程式在三次獨立執行中都通過的任務，以排除不穩定或無法評分的案例。

所有模型都使用高推理強度。主要結果包括：

- **SWE-bench-Live 的排名反轉**：Sonnet 5 首次嘗試領先 GPT-6 Sol 近 10 個百分點；多次嘗試後，GPT-6 Sol 反而領先 5 個百分點。
- **Databricks Bench V2 的差距縮小**：GPT-6 Astra 首次領先 Sonnet 5.5 與 GPT-6 Sol 達 9 至 11 個百分點，但三者到第五次嘗試時，都收斂至 95% 至 97% 的成功率。
- **累積完成任務數增加**：SWE-bench-Live 上受測的 GPT-6 配置，第五次嘗試前完成的任務數，比首次嘗試增加約 55% 至 67%；Databricks Bench V2 上的六個代理則增加 8% 至 23%。

這些增幅是相對於首次完成任務數的增加比例，不是成功率增加的百分點數。

## ⚠️ 重試能修正錯誤，也可能持續深化錯誤假設

Databricks 觀察到，代理重新檢查任務與自身方案時，有時能發現先前忽略的邊界案例或修正過度寬泛的假設；但重試不保證代理會找對問題。

在 SWE-bench-Live 的一個格式偵測任務中，代理五次都在改善 CSV 檔案的辨識方式，而失敗的檢查實際測試的是無效輸入處理，因此始終未通過。

研究團隊也指出，部分較新的前沿模型在 SWE-bench-Live 上有資料污染案例，因此改用未偵測到污染的最近模型版本。

## 🎯 選擇編碼代理時，除了首試也評估修正能力

如果產品中的使用者會與編碼代理反覆互動，單次成功率未必足以代表實際表現。Databricks 的結果顯示，工程團隊可以考慮在既有基準上加入重試，觀察累積解題率與排名如何變化。

Try Again 提供的是有限回饋，並不能完整重現人類指出問題的互動。需要評估更豐富的回饋時，使用者模擬仍有價值，但也要承擔額外的設計複雜度。

🔗 **來源**
- 標題：One attempt isn't enough: Letting coding agents try again changes the leaderboard
- 作者／機構：Krista Opsahl-Ong、Ivan Zhou、Erich Elsen／Databricks
- 連結：https://www.databricks.com/blog/one-attempt-isnt-enough-letting-coding-agents-try-again-changes-leaderboard

#CodingAgents #AgentEvaluation #CodingBenchmarks #TryAgain #SWEbench #Databricks #LLM #ModelEvaluation #SoftwareEngineering #IterativeCoding
