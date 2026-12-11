---
title: 'ASTRA-bench: Evaluating Tool-Use Agent Reasoning and Action Planning with
  Personal User Context'
source: Apple ML
url: https://machinelearning.apple.com/research/astra-bench
model: gpt-6.1-terra
generated_at: '2026-12-11T08:49:19.960551'
score: 100
---

📌 Apple 評測個人情境與工具推理

TL;DR：ASTRA-bench 結合個人情境與工具評測，協助診斷 AI 助理的規劃能力。

🎣 AI 助理不只要回答單一問題，還可能需要理解隨時間變化的個人資訊，再運用工具完成複雜任務。但多數評測仍以無情境、單輪任務為主，難以涵蓋這類挑戰。

🧩 **把個人生活脈絡與互動工具放進同一項評測**

Apple ML 發表的 ASTRA-bench，評估 AI 助理如何結合個人使用者情境，進行工具使用、推理與行動規劃。

評測結合三個要素：隨時間演變的個人情境、可互動的工具箱，以及複雜的使用者意圖。研究希望藉此檢視 AI 助理能否依據個人脈絡推理，並協調可靠的多步驟計畫。

🤔 **2,413 個情境來自四位主角的長期生活事件**

研究以事件驅動的資料產生流程，建立 2,413 個情境，情境以四位主角的長期生活事件為基礎，並依三個複雜度面向標註：

- 指涉複雜度（referential complexity）
- 功能複雜度（functional complexity）
- 資訊複雜度（informational complexity）

📊 **高複雜度下，工具參數生成成為主要瓶頸**

研究評估了包括 Claude-4.5-Opus 與 DeepSeek-V3.2 在內的模型。摘要指出，模型在高複雜度條件下的表現顯著下降，其中**參數生成（argument generation）**是主要瓶頸。

這項結果顯示，使用工具不只是選擇工具，還涉及如何根據個人情境產生合適的參數。摘要未提供具體分數或各模型比較數據。

⚠️ **情境數量不少，主角範圍仍有限**

ASTRA-bench 涵蓋 2,413 個情境，但這些情境來自四位主角。解讀評測結果時，需要留意其個人生活脈絡的涵蓋範圍。

🎯 **用完整執行環境診斷多步驟助理**

研究釋出 ASTRA-bench，包含完整執行環境與評測腳本。對開發情境感知 AI 助理的團隊而言，它可作為診斷測試平臺，特別是檢視模型在複雜個人情境中的工具參數生成與規劃表現。

🔗 **來源**
- 標題：ASTRA-bench: Evaluating Tool-Use Agent Reasoning and Action Planning with Personal User Context
- 作者／機構：Zidi Xiu 等人／Apple ML
- 連結：https://machinelearning.apple.com/research/astra-bench

#ASTRABench #AIAgents #ToolUse #Reasoning #ActionPlanning #PersonalContext #AgentEvaluation #Benchmark #ContextAwareAI #AppleML
