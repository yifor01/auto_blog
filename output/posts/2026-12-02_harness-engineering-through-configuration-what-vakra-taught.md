---
title: 'Harness Engineering Through Configuration: What VAKRA Taught CUGA'
source: HuggingFace Blog
url: https://huggingface.co/blog/ibm-research/cuga-lessons-from-vakra
model: gpt-6.1-terra
generated_at: '2026-12-02T14:50:48.959667'
score: 96
---

📌 CUGA 靠配置提升多跳成功率

TL;DR：CUGA 不換模型，靠 Agent 配置改善工具選擇與多跳任務。

🎣 **模型不變，多跳成功率從 19% 升至 52.8%**

AI Agent 表現不佳，問題不一定出在模型。CUGA 的作者在 VAKRA 基準測試中，固定使用 GPT-OSS-120B，改進工具選擇、執行流程和答案輸出後，多跳任務成功率從初次測試的 19% 提升至測試集的 52.8%。

這些改進被設計成可重用的配置選項，而非寫死在 VAKRA 專用的修補程式中。

🤔 **Agent 的表現，也取決於模型之外的控制流程**

CUGA 是用於企業自動化的開源 Agent。除了模型本身，Agent 還依賴一套 harness，控制模型能看到什麼、如何呼叫工具，以及如何產生最終答案。

作者以 VAKRA 評估企業 Agent 的四種能力：商業智慧（business intelligence，BI）API、工具選擇、多跳任務，以及跨多個來源且受政策約束的多跳任務。初次測試中，作者檢視到的失敗案例都指向 harness 問題，而不是模型本身。

🧩 **三個配置點，分別處理選工具、執行與輸出**

**1. 工具候選清單：先縮小範圍，再選擇工具**

面對大量名稱與結構相似的 API，一次把所有工具放進提示詞，模型可能選錯工具或自行編造參數。CUGA 新增可配置的候選工具篩選器（shortlister），支援三種內建策略：

- `llm`：由模型選擇工具，也是預設值。
- `embedding`：以嵌入向量相似度搜尋，不需呼叫模型。
- `hybrid`：先以相似度搜尋縮小清單，再由模型選擇。

部署時也可接入自訂策略。

**2. 原生函式呼叫：每一步先看結果再繼續**

CUGA 預設的 code-first 模式會先產生一段 Python 程式碼，依序呼叫工具。這適合步驟彼此獨立的任務；但在多跳任務中，下一步需要前一步的輸出，預先寫好的呼叫鏈可能使用錯誤值。

作者舉例：查詢一所大學所在國家某年度的女大學生比例時，第一個工具回傳國家紀錄，Agent 卻把整筆紀錄而非國家名稱傳給第二個工具，導致查詢失敗。

新增的原生函式呼叫（native function calling）模式則採用：

1. 呼叫一個工具。
2. 檢查回傳結果。
3. 根據結果選擇下一次呼叫。

**3. 最終答案流程：控制格式與清理**

部分執行雖找到正確資料，卻以錯誤格式回答，或產生資料不支持的答案。新的最終答案流程透過嚴格輸出格式、確定性的文字清理與重試機制，讓流程即使提前失敗，也能產生可供評分的答案。

以下是素材提供的配置範例：

```toml
[advanced_features]
cuga_lite_execution_mode = "function_calling"
cuga_lite_step_discipline = "one_tool_per_step"

[shortlister]
strategy = "embedding"
top_k = 128

[final_answer]
instructions = "Answer with the value only."
function = "my_package.clean_answer"
```

其中 `function` 是自訂答案清理函式的範例；`top_k` 表示相似度搜尋保留的工具數量。

📊 **同模型比較下，四項能力都超過參考 Agent**

下表為素材列出的 VAKRA 測試集結果；CUGA 與 LangGraph ReAct 參考 Agent 均使用 GPT-OSS-120B。

| 能力 | CUGA 初次執行 | 參考 Agent | 改進後 CUGA |
|---|---:|---:|---:|
| BI API | 約 20% | 41.9% | 47.2% |
| 工具選擇 | 12% | 50.4% | 67.9% |
| 多跳任務 | 19% | 27.9% | 52.8% |
| 跨來源、受政策約束的多跳任務 | 約 16% | 18.7% | 33.4% |

初次執行的 BI API 與受政策約束多跳任務分數為估計值。相較參考 Agent，改進後 CUGA 在多跳任務的差距最大，高出 24.9 個百分點。

作者估計，整體提升約有 45% 來自函式呼叫、30% 來自工具篩選器、20% 來自最終答案流程，其餘 5% 來自較小的改動。

⚠️ **跨來源政策任務仍未解決**

受政策約束、跨多來源的多跳任務最接近作者描述的企業工作流程，但 CUGA 的成功率仍只有 33.4%。此外，這些結果來自單一基準測試與單一模型，不能直接推定配置在其他基準或模型上會有相同效果。

🎯 **依任務依賴關係選擇執行模式**

對工程團隊而言，這篇文章提供了一個排查方向：先區分工具選錯、步驟之間的資料傳遞錯誤，或最終答案格式錯誤，再調整相應配置。

步驟獨立時可考慮 code-first；下一步依賴前一步結果時，則可考慮逐步函式呼叫。工具目錄較大時，也可評估先縮小候選清單，而不是直接讓模型從完整目錄中選擇。

🔗 **來源**
- 標題：Harness Engineering Through Configuration: What VAKRA Taught CUGA
- 作者／機構：Segev Shlomov、Ankita Naik、Harold Ship、Anupama Murthi、Hamid Adebayo、Erez Bilgory、Asaf Adi、Merve Unuvar；Hugging Face
- 連結：https://huggingface.co/blog/ibm-research/cuga-lessons-from-vakra

#AIAgents #HarnessEngineering #CUGA #VAKRA #ToolSelection #FunctionCalling #MultiHop #EnterpriseAutomation #OpenSource #LLM
