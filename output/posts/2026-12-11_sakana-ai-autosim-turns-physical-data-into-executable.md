---
title: Sakana AI AutoSim Turns Physical Data Into Executable Simulation Code
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/10/sakana-ai-autosim-agents-write-simulators-from-data/
model: gpt-6.1-terra
generated_at: '2026-12-11T08:50:36.789699'
score: 94
---

📌 Sakana AI 用數據生成物理模擬程式

TL;DR：AutoSim 搜尋可執行的模擬程式，讓工程師能稽核並修改模型。

🎣 **預測結果之外，還能看到模擬器怎麼寫**

從物理數據建立預測模型，不一定只能得到難以檢視的神經網路。Sakana AI 開源的 AutoSim 讓程式碼代理根據觀測數據撰寫模擬器，輸出可執行、稽核與修改的程式碼。

🧩 **連方程式與數值方法一起搜尋**

AutoSim 是一個程式化迴歸（programmatic regression）框架，搜尋的對象是完整模擬程式，而不只是單一方程式。代理可以一併修改：

- 物理方程式與邊界條件
- 數值方法
- 擬合參數

這種做法介於符號迴歸（symbolic regression）與神經網路替代模型（neural surrogate）之間：前者尋找精簡方程式，後者提供預測能力，但模型內部較難檢視。AutoSim 則保留了模擬程式中的方程式、參數與假設。

每次搜尋會建立候選程式樹，並儲存在本機 SQLite 知識庫。候選程式由外部評分，代理不能自行評分；搜尋期間使用 32 個預測步驟評分，之後最多評估至 256 步，選定版本再以獨立測試集測試。

📊 **20 個資料集中，9 個最終步誤差最低**

報導指出，基準涵蓋 20 個物理資料集，其中 5 個來自真實觀測，包括煙流與油滴。AutoSim 與 7 個基準方法比較，評估指標為 vRMSE：

- AutoSim 在 9 個資料集的最終步誤差最低；並列第一會計入各方法的次數。
- 在 12 個既有模擬資料集上，AutoSim 的最終步 vRMSE 中位數均優於 4 種神經網路方法，並在其中 7 個資料集整體最低。
- 專家稽核 3 個生成求解器後，能辨識其中的物理項與數值格式。

主要實驗透過 Codex 使用 Sakana 的 Fugu-ultra，生成 Julia 程式。使用 GPT-5.6-sol 與 Claude Opus 4.8 的敏感度測試，未發現代理間有顯著差異，Friedman p = 0.075。

⚠️ **執行搜尋需要代理帳號，也需要考量用量**

AutoSim 的 CLI 可從 npm 安裝，套件名稱為 `@sakana-ai/autosim`。本機評估器檢查不需要模型帳號，但執行搜尋需要已完成驗證的程式碼代理。

README 指出，每次迭代最多呼叫代理 3 次，約使用 70 萬至 180 萬個 token，其中大部分是快取輸入。部署前應把這項用量納入規劃。

🎯 **用可檢視的程式碼追查模型假設**

對建立科學模型的工程師而言，AutoSim 的實務價值在於不只取得預測結果，還能檢查並編輯產生結果的模擬程式。專案提供互動式檢視器，可比較模擬結果、殘差、指標與程式碼；其中 Code 分頁會將方程式各項對應到實作行。

🔗 **來源**
- 標題：Sakana AI AutoSim Turns Physical Data Into Executable Simulation Code
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/10/sakana-ai-autosim-agents-write-simulators-from-data/

#AutoSim #SakanaAI #PhysicsSimulation #CodingAgents #ScientificComputing #ProgrammaticRegression #SymbolicRegression #NeuralSurrogates #NumericalMethods #OpenSource
