---
title: I quit big tech to build with AI
source: Hacker News
url: https://drawsolve.com/blog/building-with-ai
model: gpt-6.1-terra
generated_at: '2026-12-05T00:17:10.041466'
score: 79
---

📌 AI 編碼搭配確定性物理求解

TL;DR：一名工程師以 LLM 建構物理引擎，並將數學求解交給確定性求解器。

🎣 花五個月建立的 AI 流程，可能因為新模型出現而需要大幅重構。作者表示，他將 89 個步驟縮減至 15 個，並刪除約 10 萬行程式碼。

🤔 **硬體工程師首次獨立開發軟體**

James_Stryker_D 有 23 年硬體領域經驗，長期從事機械與產品設計工程。他表示，自己在四月離開大型科技公司，首次獨立開發軟體，使用編碼代理（coding agents）打造一個基於第一原理的工程物理引擎。

🧩 **LLM 建立方程式，求解器負責數學**

作者將系統的工作分成兩部分：

1. LLM 建立用於描述問題的符號殘差方程式。
2. 獨立的確定性求解器處理數學運算與目標求解。

這個設計讓 LLM 負責形成問題，而非直接承擔所有數學求解工作。作者也提到，他願意回答如何劃分求解器與 LLM 的職責，但提供的內容沒有進一步說明實作細節。

📊 **新模型讓流程從 89 步縮減至 15 步**

作者表示，在第二週，較新的前沿模型讓他耗時五個月建立的 89 步無狀態流程（stateless pipeline）大部分變得不再必要。重構後，流程縮減至 15 步，並刪除約 10 萬行程式碼；他也表示，引擎在新領域的能力因此增強。

整個開發過程涵蓋超過 1,000 次工作階段、約 30 萬行程式碼，測試套件規模約為產品的 75%。不過，現有內容未提供效能指標或驗證結果。

🎯 **值得關注模型與求解器的職責邊界**

對工程師而言，這個案例呈現了一種分工方式：讓 LLM 形成符號方程式，再由獨立求解器處理數學。它也提醒開發者，模型能力改變時，既有的多步驟流程可能值得重新檢視；但此案例的具體實作品質與效果，仍需更多細節才能評估。

🔗 **來源**
- 標題：I quit big tech to build with AI
- 作者／機構：James_Stryker_D
- 連結：https://drawsolve.com/blog/building-with-ai

#AI #LLM #CodingAgents #PhysicsEngine #Engineering #SymbolicEquations #DeterministicSolver #SoftwareArchitecture #Testing #SoftwareDevelopment
