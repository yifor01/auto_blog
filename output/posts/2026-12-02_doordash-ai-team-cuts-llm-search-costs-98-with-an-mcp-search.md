---
title: DoorDash AI Team Cuts LLM Search Costs 98% With an MCP Search Gateway
source: MarkTechPost
url: https://www.marktechpost.com/2026/11/30/doordash-decoupled-search-grounding-mcp-gateway/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:53:24.165449'
score: 88
---

📌 DoorDash 以搜尋閘道降成本逾 98%

TL;DR：DoorDash 將搜尋與 LLM 推理分離，降低搜尋成本並改善輸出格式遵循。

🎣 讓 LLM 自行搜尋網頁看似方便，但當模型只是資料管線中的一個節點，搜尋結果如何進入生成流程，也會影響下游程式能否解析答案。

DoorDash 分享的做法是把網頁搜尋移出模型供應商的 API，交給共用閘道處理。在其正式環境的查詢意圖理解工作負載中，這套做法的準確度與原生搜尋相當或略佳。

🧩 **一個 MCP 介面串接多個搜尋後端**

DoorDash 將這套設計稱為 Decoupled Search Grounding（DSG），把 LLM 推理與網頁擷取分開：

1. Agent 和推理模型使用同一個相容 Model Context Protocol（MCP）的介面。
2. 共用閘道透過可插拔的後端登錄機制，連接 Serper、Bright Data、Firecrawl、Exa 和 Tavily 等搜尋供應商。
3. 模型取得搜尋證據後再產生答案。

原生搜尋也能登錄為其中一個供應商。新的 HTTP 供應商則可透過 YAML adapter 接入，不需修改應用程式碼。每筆請求會記錄供應商、快取結果、擷取深度、延遲與成本。

💡 **搜尋證據走工具回應，有助於維持答案格式**

DoorDash 的許多 LLM 呼叫需要將結果交給 JSON parser，或用於 enum、Boolean 等處理流程。報導指出，啟用原生搜尋時，模型常忽略「只回答答案」的指示。

在 HotpotQA 上，Claude Sonnet 4 的原生搜尋回答有 **78.1%** 違反這項指示。一個範例中，原生搜尋回傳了以「Based on the search results」開頭的 245 字元回答；DSG 則回傳「Yes.」，只有後者符合該範例的解析需求。

報導指出，DSG 讓證據以工具回應的形式進入，而不是混在生成串流中，因此減少了這類格式偏移。

📊 **正式工作負載的搜尋成本與延遲下降**

DoorDash 測試了五個模型：GPT-4o、GPT-4o-mini、Gemini 2.5 Flash、Gemini 2.5 Pro 和 Claude Sonnet 4；公開基準包括 HotpotQA、SimpleQA 和 FreshQA。

正式環境測試則使用 DoorDash 的查詢意圖理解（Query Intent Understanding，QIU）系統，將模糊的搜尋查詢對應到購物意圖。該測試以 Gemini Flash 作為推理模型，並與 Gemini 整合的 Google 搜尋 grounding 比較。

- 依 MarkTechPost 根據 DoorDash 表格的計算，兩組成本結果都顯示約 **98.6%** 的降幅。
- 共用快取預熱後，命中率從 **6.2%** 提升至 **99.4%**。
- 平均延遲從 **4,570 毫秒**降至 **1,465 毫秒**，下降約 **68%**。
- 每 1,000 次查詢的搜尋成本從 **0.7385 美元**降至 **0.0045 美元**。

這裡的成本僅涵蓋搜尋供應商費用，**不包含模型推理成本**。

📊 **擷取結果從 2 筆增至 6 筆，準確度提升**

DSG 也將擷取深度設為可調整的設定。在 SimpleQA 的三個模型測試中，擷取結果從 2 筆增加至 6 筆時，準確度從 **78.7%** 提升至 **84.9%**；增加至 10 筆則再提升 0.6 個百分點，達到 **85.5%**。

這組結果顯示，更多搜尋結果不一定帶來等比例的準確度增益。

🎯 **將搜尋成本與輸出格式納入管線設計**

對需要網頁資訊的 LLM 管線而言，DSG 提供了一個值得評估的方向：將搜尋服務獨立出來，統一記錄成本與延遲，並依任務調整擷取深度。如果下游依賴固定格式，也可特別測試搜尋整合方式是否影響答案的可解析性。

🔗 **來源**
- 標題：DoorDash AI Team Cuts LLM Search Costs 98% With an MCP Search Gateway
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/11/30/doordash-decoupled-search-grounding-mcp-gateway/

#DoorDash #LLM #MCP #SearchGrounding #WebSearch #AIAgents #Caching #CostOptimization #StructuredOutput #InformationRetrieval
