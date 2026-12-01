---
title: 'Import AI 483: Google’s self-healing datacenter; autonomous electrical engineering;
  AI and the scientific method'
source: Import AI
url: https://jack-clark.net/2026/11/30/import-ai-483-googles-self-healing-datacenter-autonomous-electrical-engineering-ai-and-the-scientific-method/
model: gpt-6.1-terra
generated_at: '2026-12-01T08:01:50.327287'
score: 84
---

📌 AI 機器人與自主科學的現況

TL;DR：模擬評測顯示，AI 在機器人與材料科學任務仍難以穩定完成全程。

🎣 AI 能在特定科學問題上給出答案，也能完成部分模擬機器人任務。但當任務需要串接多項能力、應對失敗，或根據新證據更新判斷時，表現如何？

本期 Import AI 整理了兩組評測，並介紹 Google 用於資料中心硬體診斷的系統。

🤔 **WorldLeague 評估 60 項模擬機器人任務**

新加坡國立大學研究人員建立 WorldLeague，用來測試 AI 系統在模擬環境中操作機器人的能力。60 項任務分為三類：

- **WorldSeek**：規劃路線前往目的地，或蒐集證據辨識物件。
- **WorldShape**：改變環境，例如排列物件或推理物體運動。
- **WorldShift**：追蹤環境狀態並做出回應，例如重設場景。

📊 **最高分模型成功率為 21.67%，不同模型各有所長**

| 系統 | 成功率 |
|---|---:|
| Claude Fable 5.2 | 21.67% |
| GPT-6.1-Sol | 15% |
| GPT-6-Astra | 13.33% |
| DeepSeek-44.1-Flash | 8.33% |

報導指出，模型在不同任務上的表現有差異：Fable 特別擅長導航，GPT 系列則在需要考量限制條件並進行最佳化的任務上表現較好。這些結果來自**模擬任務**，不能直接當成真實世界機器人表現。

🧩 **MatScope 測試材料推理、知識轉移與證據更新**

上海交通大學與新加坡南洋理工大學研究人員建立 MatScope，評估 AI 系統處理材料科學任務的能力。三組測試各自關注：

- **M1**：測試不借助工具、針對特定條件的推理。它涵蓋 200 項任務、10 種研究職能與 1,124 個預測目標，以鋁與高熵合金為代表材料系統。模型成功率介於 13.5% 至 19%，表現最佳的是 Fable 5.1 與 Astra。
- **M2**：針對模型在 M1 中未解決的問題，讓代理使用工具搜尋、閱讀與計算相關論文資料，測試知識轉移。改善幅度有限且不均：Astra 從 17.82% 升至 19.42%，Fable 從 15.19% 升至 19.41%。
- **MatEvoBench-20**：涵蓋 20 個研究情境，測試系統在科學問題的相依鏈中先做預測，再隨觀察結果累積更新尚未揭露的結果。從初始評估到最後一次隱藏結果評估，Astra 的數值評分從 32% 升至 37.5%，Fable 從 21.42% 升至 37.67%。

研究人員指出，模型在既有計算與物理解釋上的能力，尚未轉化為可靠的材料狀態辨別、相關知識轉移，以及隨實驗證據累積而穩定更新預測的能力。

💡 **Google 用圖基礎模型協助硬體故障診斷**

Google 公布的 HardwareDx 是一套 AI 驅動的硬體診斷系統，採用**圖基礎模型（graph foundation model）**方法，協助自動化資料中心維護。

系統接收與硬體故障相關的感測器特徵及 LLM 產生的文字特徵，再對故障進行分類，協助處理問題。現有摘要未提供其詳細架構或效能數據。

🎯 **評估時應拆開單點能力與連續任務表現**

對工程師而言，這些內容提示了兩個評估方向：測試機器人系統時，可分別觀察導航、環境操作與狀態追蹤；評估科學代理時，則可檢查它能否利用相關知識、處理失敗，並在新證據出現後更新預測。

單一任務做得好，不等於整段流程都可靠。WorldLeague 與 MatScope 的價值，在於把這些能力拆開檢視。

🔗 **來源**
- 標題：Import AI 483: Google’s self-healing datacenter; autonomous electrical engineering; AI and the scientific method
- 作者／機構：Jack Clark
- 連結：https://jack-clark.net/2026/11/30/import-ai-483-googles-self-healing-datacenter-autonomous-electrical-engineering-ai-and-the-scientific-method/

#AI #Robotics #WorldLeague #Simulation #MatScope #MaterialsScience #ScientificReasoning #LLM #HardwareDx #DatacenterAutomation
