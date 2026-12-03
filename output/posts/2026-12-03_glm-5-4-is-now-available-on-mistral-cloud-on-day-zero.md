---
title: GLM-5.4 is now available on Mistral Cloud, on day zero.
source: Mistral AI
url: https://mistral.ai/news/glm-5-4/
model: gpt-6.1-terra
generated_at: '2026-12-03T19:13:28.199417'
score: 87
---

📌 Mistral Cloud 首日上架 GLM-5.4

TL;DR：GLM-5.4 登上 Mistral Cloud，工程師可透過同一 API 使用長上下文與影像輸入。

🎣 **模型選擇不必綁定單一供應商**

Mistral Cloud 宣布首日上架 Z.ai 的 GLM-5.4，將第三方開放權重模型納入既有 API。已透過 Mistral Cloud 使用 GLM-5.3 的客戶，可以透過同一個 API 存取新模型。

🧩 **重複使用模型層，增加推理深度**

GLM-5.4 是 Z.ai 首個採用 Loop Transformer 架構的模型。根據 Mistral 的公告，這個架構將 GLM-5 基礎模型中的 28 個層重複使用兩次，以增加推理深度，同時不增加參數。

模型支援最高 1M tokens 的上下文視窗與最高 128K tokens 的輸出，並提供 thinking mode（思考模式）、function calling（函式呼叫）、context caching（上下文快取）與 structured output（結構化輸出）。

模型也接受影像輸入，例如讓代理從 UI 截圖或架構圖開始處理程式開發任務。

💡 **從長程式碼工作階段到多步驟代理**

Mistral 列出的應用場景包括：

- **程式開發代理**：在長時間工作階段中處理大型程式碼庫，同時參照多個檔案。
- **多步驟代理**：規劃任務、呼叫工具並檢查自己的工作。
- **視覺化程式開發**：以 UI 截圖或架構圖作為輸入。

公告描述了架構與功能，但未提供效能評測數據，因此無法據此比較 GLM-5.4 與其他模型的實際表現。

📊 **透過 EU 端點使用，輸入價格每百萬 tokens 1.4 美元**

| 項目 | Mistral Cloud 公告內容 |
|---|---|
| 模型 ID | `zai-glm-5-4` |
| 可用區域 | EU 區域端點 |
| 輸入 | 每百萬 tokens 1.4 美元 |
| 快取輸入 | 每百萬 tokens 0.14 美元 |
| 輸出 | 每百萬 tokens 4.4 美元 |
| 容量選項 | 隨選、承諾用量或專用容量 |

Mistral 表示，上述 API 定價與 GLM-5.3 相同；其服務也提供零資料保留、EU 端點與優先吞吐量等控制選項。

🎯 **用既有 API 評估新模型與影像工作流程**

已在 Mistral Cloud 上使用 GLM-5.3 的團隊，可以從同一 API 評估 GLM-5.4；需要處理多檔案程式碼或從截圖展開任務的團隊，則可針對長上下文與影像輸入進行測試。規劃部署時，也應依輸入、快取輸入與輸出用量評估成本。

🔗 **來源**
- 標題：GLM-5.4 is now available on Mistral Cloud, on day zero.
- 作者／機構：Mistral
- 連結：https://mistral.ai/news/glm-5-4/

#GLM54 #MistralCloud #Zai #LoopTransformer #CodingAgents #AIAgents #LongContext #ImageInput #FunctionCalling #SovereignAI
