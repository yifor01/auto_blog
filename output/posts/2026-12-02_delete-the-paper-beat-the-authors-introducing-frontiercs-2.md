---
title: 'Delete the Paper, Beat the Authors: Introducing FrontierCS 2'
source: BAIR
url: http://bair.berkeley.edu/blog/2026/12/02/fcs2/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:47:56.973456'
score: 102
---

📌 刪掉論文貢獻，測試代理能否超越作者

TL;DR：FrontierCS 2 以論文原始碼評測 AI 代理的研發能力。

🎣 **重建程式碼還不夠，還要通過隱藏測試**

把一篇論文的關鍵實作從原始碼庫中刪除，再讓 AI 代理補回來：它能做得比論文作者更好嗎？

FrontierCS 2 用 48 個真實論文任務測試這個問題。最佳代理通過了其中 28 個，但每個任務的通過條件都相當嚴格。

🤔 **評測目標是實際研發工作，而非單次解題**

FrontierCS 2 涵蓋 13 個電腦科學領域，包括機器學習系統、高效能運算（HPC）、資料庫、密碼學與機器人技術。

每個任務都從已發表論文及作者釋出的程式碼開始。評測團隊移除實作論文貢獻的程式碼，保留其相依部分；被移除的程式碼則成為不公開的人類參考實作。代理必須在原始碼庫中完成替代實作，並以論文使用的工作負載接受評測。

🧩 **五小時開發，多次評分，一次隱藏測試**

單次執行的流程如下：

1. 代理取得移除關鍵實作後的程式碼庫，有五小時完成任務。
2. 代理可將修改提交給評測器，在開發用工作負載上取得分數。
3. 最終修補程式接受一次評測，測試集包含代理看不到的案例，例如不同的隨機種子、查詢或輸入圖。
4. 最終結果必須在所有隱藏工作負載上達到各項指標的通過門檻。

代理與評測器分處不同沙箱，評測器保管參考實作與隱藏測試集；代理不能透過網路下載原始程式碼。GPU 任務中，代理可以使用自己的開發用 GPU，但評分在獨立的驗證硬體上進行。

🧩 **速度提升必須同時守住品質門檻**

其中一個任務來自影片擴散模型的稀疏注意力（sparse attention）方法 SVG-EAR。評測團隊移除相關注意力類別與三個程序，代理只能修改原本包含這些實作的檔案。

通過條件不只是變快：在每段隱藏測試影片上，延遲必須不高於參考實作的 0.96 倍，PSNR 差距須在 0.25 dB 內，SSIM 差距在 0.01 內，LPIPS 差距在 0.005 內。

這種逐項檢查會改變評測結論。在 KV Compaction 任務中，Claude Opus 5.5 的綜合最終分數高於人類參考，但 24 篇文章中有 2 篇的準確率未達參考水準，因此仍未通過。

📊 **最佳代理通過 28 題，能力指數前三名接近**

排行榜涵蓋 20 個模型，每個模型搭配各自的執行框架，並在每個任務上執行一次。

| 模型 | 通過任務數 |
|---|---:|
| Claude Opus 5.5 | 28 / 48 |
| Gemini 4 Carbon | 26 / 48 |
| Gemini 4 Argon | 26 / 48 |
| Claude Sonnet 5.5 | 24 / 48 |

除了通過率，FrontierCS 2 也使用能力指數 FCI：它根據每次執行超越了哪些指標，以及最終分數距離參考實作有多遠進行估計。FCI 前三名分別是 Claude Opus 5.5 的 51.3、Gemini 4 Carbon 的 51.0，以及 Claude Sonnet 5.5 的 50.7。三者差距落在 bootstrap 區間內，不能僅憑這些分數斷言有明確領先者。

💡 **通過率之外，成本與實作方式也值得看**

素材中的成本分析估計，頂尖模型群每次執行約花費 17 至 40 美元；GPT-6.1 的 Terra 與 Sol 約以每次 3 美元通過四成任務。這些成本是估計值，且 Gemini 4 Carbon 使用 Gemini 4 Argon 的費率估算。

研究也列出代理產出的不同解法。在私人資訊檢索（private information retrieval）任務 QuarterPIR 中，Muse Wonder 1.0 以兩個校驗和取代原本每個資料庫群組各自回傳的同位元值，使每次查詢傳輸量從 1,760 位元組降至 1,280 位元組，同時維持隱私。

🎯 **評估研發代理時，別只看平均分數**

對工程師而言，FrontierCS 2 提供了一種評估思路：讓代理在既有程式碼庫內修改真實元件，再分別檢查效能、品質與未見過的工作負載。平均分數即使改善，也可能掩蓋個別案例退步。

解讀排行榜時也應留意：素材中的每個模型在每個任務只執行一次；通過率、能力指數與執行成本回答的是不同問題，適合一起參考。

🔗 **來源**
- 標題：Delete the Paper, Beat the Authors: Introducing FrontierCS 2
- 連結：http://bair.berkeley.edu/blog/2026/12/02/fcs2/

#FrontierCS #AIAgents #Benchmarking #SoftwareEngineering #MachineLearning #ResearchAndDevelopment #CodeGeneration #ModelEvaluation #PerformanceEngineering #ComputerScience
