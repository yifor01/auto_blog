---
title: How agents are reshaping software engineering
source: Google AI Blog
url: https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/
model: gpt-6.1-terra
generated_at: '2026-12-01T07:54:27.108290'
pinned: true
---

📌 Google 如何用多代理人協作寫程式

TL;DR：Google Antigravity 協調模型與代理人，處理跨儲存庫開發任務。

🎣 早期 AI 編程助手主要接手單次補全或短對話，工程師仍須把每個步驟串起來。Google Antigravity 負責人 Varun Mohan 描述的新工作方式，則是把較長的任務交給代理人，讓工程師聚焦在規劃與審查。

🧩 **同一任務中，模型分工會動態調整**

Google 近期在 Antigravity 推出 Gemini 4 Neon、Hydrogen、Carbon，以及 Orchestrator、/swarm 和 Remote Agents 等功能，支援透過桌面應用程式、命令列介面（CLI）與 IDE 擴充功能執行長時間的編程、測試及多代理人工作流程。

Mohan 表示，長任務的難度可能隨著新依賴浮現而改變，因此 Orchestrator 不會在任務開始時就將整個工作階段固定交給單一模型，而是在 Carbon 與 Hydrogen 之間動態切換。例如：

1. Carbon 分析架構並制定計畫。
2. Hydrogen 接手撰寫程式碼、更新套件與執行測試。
3. Hydrogen 遇到意外阻礙時，Carbon 可再次介入。

依照 Mohan 的說法，Neon 用於涵蓋廣泛程式碼庫的日常工作，Carbon 處理較繁重的推理與驗證，Hydrogen 則提供快速執行與四種可調整的思考層級。

📊 **Orchestrator 宣稱接近 Carbon 成功率，速度快 19%**

Google 表示，在 Terminal-Bench 4.0 上，Orchestrator 達到接近 Carbon 的成功率，同時完成任務的速度快 19%，使用的配額少 24%。這是來源提供的基準測試結果，不代表所有實際開發任務都會有相同改善。

🧩 **/swarm 平行分工，Remote Agents 支援非同步工作**

當任務超出單一工作階段的範圍，例如涉及數十個檔案的遷移，/swarm 可在隔離工作區中協調多個平行代理人，並搭配驗證代理人執行測試、檢視變更。Mohan 提到，可以讓 Carbon 負責架構與驗證，較快的模型則平行處理例行修改。

Swarm UI 提供即時訊息板、代理人名單與互動式軌跡圖，讓工程師檢視並引導代理人。Remote Agents 則在雲端虛擬機器中獨立運行，開發者可從行動裝置或桌面瀏覽器非同步查看進度。

🎯 **讓代理人能自我修正，先改善驗證迴路**

Mohan 認為，代理人的可靠性取決於它能取得什麼回饋。如果測試耗時過長或本機環境不穩定，代理人就難以有效修正自己的工作。他建議團隊投資於：

- 快速、結果可重現的測試。
- 清楚的編譯器與程式碼檢查訊號。
- 隔離的測試環境。
- 可重用的技能與持續更新的規格等儲存庫脈絡。

這些措施的目的，是讓代理人能在工程師檢閱差異前，自行執行測試並找出回歸問題。不過，Mohan 也指出，真實程式碼庫比基準測試複雜，可能涉及隱含契約、跨服務依賴，以及不夠明確的需求；工程師仍需審查結果並運用判斷。

🔗 **來源**
- 標題：How agents are reshaping software engineering
- 作者／機構：Lindsay Schneider／Google
- 連結：https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/

#Google #Antigravity #AIAgents #SoftwareEngineering #MultiAgent #Gemini #Orchestration #CodingAgents #SoftwareTesting #DeveloperTools
