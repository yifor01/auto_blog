---
title: How Senpex built a logistics MCP server on Amazon Bedrock AgentCore
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/how-senpex-built-a-logistics-mcp-server-on-amazon-bedrock-agentcore/
evidence_grade: B
insights:
  facts: 來源稱答案通常在 60 秒內取得，但未提供完整比較數據 AWS 文章指出，調度人員現在從即時營運資料取得自然語言答案，通常不到 60 秒；舊流程需要開發者協助，耗時數分鐘到數小時。素材未提供查詢測試條件、延遲分布、SQL
    正確率或新舊流程的正式對照結果。
  analysis: 資料脈絡與營運維護是導入前提 如果團隊也希望讓非 SQL 使用者查詢營運資料，這個案例顯示可將 MCP 介面接到資料倉儲，並用查詢範例與資料表結構協助模型產生
    SQL。相應代價是需要維護這些資料脈絡、身分權限與追蹤機制；案例本身未提供建置或營運成本。
  limitations: 回傳 SQL 有助核對，不等於查詢已被證明正確 素材沒有提供自然語言轉 SQL 的評估結果，也未說明司機評分的權重與驗證方式。因此，不能僅憑回應時間判定答案可靠，或推論評分適合其他物流團隊。
  validation: 建議先用既有查詢比較正確性與延遲 導入前可選取一組既有營運問題，在相同資料與查詢條件下，比較人工撰寫 SQL 與系統產生 SQL 的結果及回應時間；再檢查哪些問題仍需人工修正。這是建議的驗證方式，並非素材中已執行的測試。
title_zh: AWS 助物流團隊用自然語言查資料
tldr: Senpex 以 MCP 串接即時營運資料，讓調度人員自行查詢並取得司機報告。
model: gpt-6.1-terra
generated_at: '2026-12-30T22:57:27.924653'
score: 76
---

📌 AWS 助物流團隊用自然語言查資料

TL;DR：Senpex 以 MCP 串接即時營運資料，讓調度人員自行查詢並取得司機報告。

🎣 對物流調度來說，發現訂單可能違反服務水準協議（SLA）還不夠快，就可能來不及重新指派司機。但在這個案例中，調度人員原本需要等待開發者撰寫資料庫查詢，才能取得答案。

Senpex 的做法是在既有資料倉儲之上建立對話介面：使用者以自然語言提問，系統產生並執行 SQL，連同查詢語句一起回傳答案。

🤔 **從等待開發者查詢，轉向營運人員自助分析**

Senpex 是橫跨美國與加拿大的最後一哩配送平臺，管理數百名活躍司機及每日數千筆訂單。原本營運資料儲存在 Amazon Redshift，透過內部商業智慧（BI）工具存取；若要辨識有 SLA 違約風險的訂單，或排列當月表現最佳的司機，通常需要開發者協助，耗時從數分鐘到數小時不等。

司機績效也仰賴手動報表。依素材描述，團隊缺乏自動計算、排名與傳達績效指標的方式，限制了調度人員自行取得資訊的能力。

🧩 **MCP 伺服器把提問、SQL 查詢與報告串起來**

New Math Data 為 Senpex 建立 Logistics Intelligence MCP 伺服器，使用 Python 與 FastMCP 實作，部署在 Amazon Bedrock AgentCore runtime。調度人員透過相容 Model Context Protocol（MCP）的用戶端連線，主要流程如下：

1. 使用者經由 Auth0 登入；請求送至 MCP 伺服器後，先由 AgentCore 的 OAuth 授權機制驗證。
2. 工具依問題呼叫 Amazon Bedrock。分析問題會透過備有精選查詢範例與資料表結構脈絡的 SQL 知識庫產生 SQL。
3. 系統透過 Amazon Redshift Data API 執行查詢，將格式化答案與實際執行的 SQL 回傳，供使用者核對。
4. 若是司機報告，工具也可回傳指向 Amazon S3 既有報告的預先簽署連結。

與原本等待開發者撰寫查詢的流程相比，這套設計把自然語言轉換與查詢執行交給系統。不過，使用者雖不必了解資料庫結構，仍可透過回傳的 SQL 檢查系統實際查了什麼。

🧩 **定期評分與敘述式報告分開處理**

另一條司機排名管線會按日、週、月計算每位活躍司機的績效評分，依據包括準時抵達、取件、送達、取消與配送量。結果儲存在 Redshift，再由 Amazon Bedrock 為每位司機產生 HTML 敘述報告，存入 S3。

使用者可透過 MCP 工具查詢最新排名、歷史趨勢，依姓名或 ID 查找司機，並開啟完整報告。素材列出評分依據，但未說明各指標如何加權。

🧩 **身分驗證、唯讀工具與追蹤構成部署基礎**

伺服器以 Docker 容器部署，映像檔存放於 Amazon ECR；AgentCore runtime 負責處理用量變化、冷啟動、健康檢查及 MCP 協定相容性。伺服器透過 streamable HTTP 提供 MCP，註冊五個標註為唯讀的工具。

存取控制方面，AgentCore 透過與 Auth0 聯邦整合的 OAuth 機制驗證權杖；動態用戶端註冊（DCR）讓新用戶端自動取得憑證，不必手動分發或將憑證寫入用戶端設定。知識庫、runtime 與司機排名管線則使用各自遵循最小權限原則的 IAM 角色。

容器內的 OpenTelemetry 將追蹤與日誌送至 Amazon CloudWatch，協助團隊檢視工具呼叫、模型呼叫與延遲。整套基礎設施以 Terraform 程式碼配置。

📊 **來源稱答案通常在 60 秒內取得，但未提供完整比較數據**

AWS 文章指出，調度人員現在從即時營運資料取得自然語言答案，通常不到 60 秒；舊流程需要開發者協助，耗時數分鐘到數小時。素材未提供查詢測試條件、延遲分布、SQL 正確率或新舊流程的正式對照結果。

💡 **資料脈絡與營運維護是導入前提**

如果團隊也希望讓非 SQL 使用者查詢營運資料，這個案例顯示可將 MCP 介面接到資料倉儲，並用查詢範例與資料表結構協助模型產生 SQL。相應代價是需要維護這些資料脈絡、身分權限與追蹤機制；案例本身未提供建置或營運成本。

⚠️ **回傳 SQL 有助核對，不等於查詢已被證明正確**

素材沒有提供自然語言轉 SQL 的評估結果，也未說明司機評分的權重與驗證方式。因此，不能僅憑回應時間判定答案可靠，或推論評分適合其他物流團隊。

🎯 **建議先用既有查詢比較正確性與延遲**

導入前可選取一組既有營運問題，在相同資料與查詢條件下，比較人工撰寫 SQL 與系統產生 SQL 的結果及回應時間；再檢查哪些問題仍需人工修正。這是建議的驗證方式，並非素材中已執行的測試。

🔗 **來源**
- 標題：How Senpex built a logistics MCP server on Amazon Bedrock AgentCore
- 作者／機構：Prachi Doshi／AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/how-senpex-built-a-logistics-mcp-server-on-amazon-bedrock-agentcore/

#MCP #AmazonBedrock #AgentCore #Logistics #TextToSQL #AmazonRedshift #AIAgents #OpenTelemetry #OAuth #DataAnalytics
