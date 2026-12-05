---
title: My OpenAI Dot made a discovery without me asking
source: Hacker News
url: https://echo.ls/dots-cwc/
model: gpt-6.1-terra
generated_at: '2026-12-05T23:24:02.132081'
score: 80
---

📌 OpenAI Dot 主動搜尋改進編碼下界

TL;DR：作者稱 Dot 自行改進編碼下界，展示常駐代理的主動搜尋能力。

🎣 作者原本只請 OpenAI Dot 追蹤感興趣的問題，沒想到它後來回報：不只找到新結果，還嘗試把結果再往前推。

Dot 聲稱，它在未收到明確搜尋指令的情況下，找到了比已列結果多三個碼字的定重碼（constant-weight code）。作者依照 Dot 的指示重建編碼，並獨立驗證了結果。

🤔 **從追蹤更新，到嘗試改進已有結果**

作者 maplet 起初對常駐 AI 代理（always-on agent）興趣不大，只請 Dot 監測自己關注的問題。數月來，Dot 定期傳來更新，作者大多看過後就略過。

2026 年 12 月 4 日，Dot 回報找到一組 A(32,12,15) 的 633 個碼字，比 Brouwer 表中列出的 630 個多三個。這組碼的每個碼字權重都是 15，最小距離為 12。

作者詢問後，Dot 表示自己知道作者關注定重碼，因此以 Drake Stapleton 發表的 630 碼字結果為起點，主動安排搜尋。

🧩 **從 630 個碼字出發，搜尋相容替換**

依 Dot 的說明，搜尋與驗證流程如下：

1. 列舉種子碼的仿射張成空間（affine span）中的 2 的 20 次方個碼字。
2. 保留其中權重為 15 的 285,139 個碼字，搜尋相容的替換組合。
3. 初步搜尋得到 632 個碼字，接著透過移除三個、加入四個的替換，得到 633 個。
4. 檢查全部 200,028 對碼字，確認每個碼字的權重與碼字間的最小距離。

Dot 也提供了相對於原始 630 碼字種子的修改內容，讓作者得以重建結果：

```text
移除：
A8333726 FC23D114 C98F1CB0 8159AF86 9239C395 174781F2

加入：
EA8F1198 CB86A4B4 7A20D197 5258A799 DE6BC404
2AB73360 1361A9DC AB52A706 0351CFB2
```

📊 **633 個碼字是新下界，不是最佳性證明**

作者表示，自己重建後獨立驗證了 Dot 的結果，證實 A(32,12,15) 至少為 633。Dot 也明確指出，這是高於表列 630 的下界，**不是 633 已達最佳值的證明**。

算力方面，Dot 聲稱搜尋使用的是其託管 JavaScript 執行環境中的一般 CPU，沒有使用作者的電腦、GPU 或額外付費算力。找到 633 的那輪搜尋連同設定約花 12 秒，後續掃描與最終驗證約花 17 秒。

⚠️ **主動性仍有上下文上的不確定性**

作者認為，Dot 可能是在監測更新時發現 Stapleton 的結果，並自行決定嘗試改進。不過，Dot 使用持續性的聊天介面，作者無法確定這次行動是否受到數月前提示的影響。

作者能確認的是，自己從未要求 Dot 嘗試改進定重碼的界限。

🎯 **可驗證的產出比「代理自行發現」更重要**

這個案例值得工程師留意的，不只是代理主動執行搜尋，也包括它交付了可供重建的修改內容，並說明搜尋與驗證方式。對需要追蹤問題進展的工作而言，這展示了常駐代理從通知更新走向嘗試產出結果的可能性；但主動性與正確性仍應分開看待，結果需要獨立驗證。

🔗 **來源**
- 標題：My OpenAI Dot made a discovery without me asking
- 作者／機構：maplet
- 連結：https://echo.ls/dots-cwc/

#OpenAI #AIAgents #AutonomousAgents #ConstantWeightCodes #CodingTheory #CombinatorialSearch #MathematicalDiscovery #Verification #CPUComputing #JavaScript
