---
title: 7 Free Courses to Learn AI Engineering Over the Holiday Break
source: KDnuggets
url: https://www.kdnuggets.com/7-free-courses-to-learn-ai-engineering-over-the-holiday-break
evidence_grade: B
insights:
  facts: 時數與資源需求因課程而異 來源列出的預估時間從 10–15 小時的 Agent 課程，到 100 小時的 LLM Zoomcamp；A Smol
    Course 則以每章 3–4 小時計算。這些是課程預估時數，不是學習成效的比較；來源素材未提供各課程的完成率或成效數據。
  analysis: 選課時先區分應用開發與模型訓練 如果目標是建立 LLM 應用，可優先檢視涵蓋檢索、評估與監控的 LLM Zoomcamp；如果想研究 Agent
    的情境與執行環境，可比較 Context 與 Harness 兩門課。若要實作模型微調，A Smol Course 提供較直接的切入點，但也要求較多模型訓練基礎。
  limitations: 免費教材不等於零成本，也不保證成果 部分練習可能需要付費 API 額度、Agent 訂閱或 GPU 資源。現有素材也不足以判斷各課程的教學品質、適合的部署規模，或完成後能達到的能力；標題所稱七門課中，第五門的內容未出現在提供的摘錄裡。
  validation: 建議用同一個目標比較課程 選擇兩門與工作目標相關的課程，先比較先備條件、預估時數與可能費用，再以相同可投入時間檢視教材和實作內容。可用「是否涵蓋目前需要的技能」及「是否負擔得起所需資源」作為選課指標，而非只看課程是否免費。
title_zh: 六門免費課掌握 AI 工程
tldr: 課程涵蓋 Agent、RAG 與模型微調，可依前提和資源選擇學習路線。
evidence:
- claim: 課程要求 Python、Git、Docker 和命令列基礎，預估需 100 小時；一般筆電即可參與，不需要 GPU。教材免費，但實作預估需要 1–5
    美元的 API 額度。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-22T23:10:55.624725'
score: 71
---

📌 六門免費課掌握 AI 工程

TL;DR：課程涵蓋 Agent、RAG 與模型微調，可依前提和資源選擇學習路線。

🎣 學習 AI 工程，不一定要從訓練更大的模型開始。有些課程著重 Agent 周邊的工具、指令與回饋機制，另一些則帶你動手微調模型。

KDnuggets 整理了七門免費課程，但目前提供的文章內容僅包含其中六門；各課程的免費教材也不代表所有實作都不需額外資源。

🧩 **從 Agent 原型到應用開發**

**5-Day AI Agents: Intensive Vibe Coding Course With Google** 由 Google 機器學習研究人員與工程師開發，在 Kaggle 免費開放自學。課程涵蓋以自然語言建立 AI Agent、整合工具與 API、多 Agent 系統、記憶與情境管理，以及安全、測試和部署。

課程提供錄影、程式實作與期末專案，適合具備基礎 Python 和 AI 知識的初學至中階學習者，預估需 10–15 小時。

**LLM Zoomcamp** 則以 LLM 應用開發為主，涵蓋 Agent 式檢索增強生成（agentic RAG）、函式呼叫（function calling）、嵌入表示（embedding）、向量搜尋、混合搜尋、重排序（reranking），以及應用評估與監控。

課程要求 Python、Git、Docker 和命令列基礎，預估需 100 小時；一般筆電即可參與，不需要 GPU。教材免費，但實作預估需要 1–5 美元的 API 額度。

🧩 **情境與執行環境，是模型之外的工程重點**

**The Context Course** 著重情境工程（context engineering）：為 Agent 提供執行任務所需的知識、工具與指令。內容包括可重用的 Agent 技能、模型情境協定（Model Context Protocol）、外掛、子 Agent，以及從頭建立 Agent 執行框架（agent harness）。課程也將這些概念用於模型預訓練、微調與本機推論最佳化等專案。

課程需要基礎 Python、命令列知識，以及可使用的 AI 程式編寫 Agent；預估需 12–18 小時。教材免費，Agent 訂閱可能產生額外費用。

**Learn Harness Engineering** 則聚焦 Agent 周邊的基礎設施，包括執行環境、持續性記憶、任務邊界、執行時回饋、自動化測試、可觀測性與錯誤復原。課程提供 14 堂課、8 個實作專案與可重用範本，預估需 20–30 小時，並要求基礎程式設計、Git 與 AI 程式編寫 Agent 使用經驗。訂閱或 API 用量可能另計費。

兩門課都處理模型周邊的工程問題：前者側重提供給 Agent 的情境，後者涵蓋執行環境與回饋機制。素材沒有提供兩者的成效比較數據。

🧩 **想動手訓練模型，可從微調課程切入**

**A Smol Course** 聚焦語言模型的微調（fine-tuning）與對齊（alignment），使用 SmolLM3 與 SmolVLM2 教學。主題包括監督式微調、指令微調、模型評估、直接偏好最佳化（Direct Preference Optimization）、強化學習與合成資料生成。

課程提供程式練習和模型訓練筆記本，每章預估需 3–4 小時。學習者需具備 Python、PyTorch、機器學習及 Transformer 基礎；教材免費，選擇租用雲端 GPU 則可能產生費用。

**Vision Language Model Bootcamp** 著重視覺語言模型（vision-language model，VLM）應用實作，適合想接觸影像與文字模型應用的讀者。目前素材未提供這門課的時數、先備條件或實作資源需求。

📊 **時數與資源需求因課程而異**

來源列出的預估時間從 10–15 小時的 Agent 課程，到 100 小時的 LLM Zoomcamp；A Smol Course 則以每章 3–4 小時計算。這些是課程預估時數，不是學習成效的比較；來源素材未提供各課程的完成率或成效數據。

💡 **選課時先區分應用開發與模型訓練**

如果目標是建立 LLM 應用，可優先檢視涵蓋檢索、評估與監控的 LLM Zoomcamp；如果想研究 Agent 的情境與執行環境，可比較 Context 與 Harness 兩門課。若要實作模型微調，A Smol Course 提供較直接的切入點，但也要求較多模型訓練基礎。

⚠️ **免費教材不等於零成本，也不保證成果**

部分練習可能需要付費 API 額度、Agent 訂閱或 GPU 資源。現有素材也不足以判斷各課程的教學品質、適合的部署規模，或完成後能達到的能力；標題所稱七門課中，第五門的內容未出現在提供的摘錄裡。

🎯 **建議用同一個目標比較課程**

選擇兩門與工作目標相關的課程，先比較先備條件、預估時數與可能費用，再以相同可投入時間檢視教材和實作內容。可用「是否涵蓋目前需要的技能」及「是否負擔得起所需資源」作為選課指標，而非只看課程是否免費。

🔗 **來源**
- 標題：7 Free Courses to Learn AI Engineering Over the Holiday Break
- 作者／機構：Abid Ali Awan／KDnuggets
- 連結：https://www.kdnuggets.com/7-free-courses-to-learn-ai-engineering-over-the-holiday-break

#AIEngineering #AIAgents #AgenticRAG #ContextEngineering #HarnessEngineering #LLM #FineTuning #VisionLanguageModels #AgentEvaluation #MachineLearning
