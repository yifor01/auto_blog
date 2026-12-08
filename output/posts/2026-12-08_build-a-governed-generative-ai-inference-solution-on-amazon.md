---
title: Build a governed generative AI inference solution on Amazon Bedrock
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/build-a-governed-generative-ai-inference-solution-on-amazon-bedrock/
model: gpt-6.1-terra
generated_at: '2026-12-08T06:00:35.780258'
score: 83
---

📌 AWS 範例：統一治理 Bedrock 推論

TL;DR：AWS 範例整合身分與權限，協助多客戶端共用 Bedrock 治理機制。

🎣 開發工具、桌面助理與內部應用程式可能都在呼叫同一組模型，卻各自管理登入、模型政策與用量。當客戶端愈來愈多，管理員該如何掌握誰能呼叫什麼，以及各自的使用成本？

AWS 提供的範例，嘗試以共用身分驗證核心整合這些控制；不過，並非所有控制都具有相同的強制執行邊界。

🧩 **共用登入與 IAM 政策，客戶端直接呼叫 Bedrock**

範例透過 OpenID Connect（OIDC）身分提供者登入，再由 AWS Security Token Service（AWS STS）核發暫時憑證，並以 AWS Identity and Access Management（IAM）限制可用的模型與 AWS Region。推論請求直接從客戶端送往 Amazon Bedrock，範例元件不會位於呼叫路徑中間。

使用範例安裝的 AWS profile 取得憑證的客戶端，可共用登入、IAM 政策與選用的配額檢查。Claude Desktop 則透過其 credential helper 設定套用相同控制。

IAM 政策預設只允許 Anthropic 模型；部署時也可允許 OpenAI 模型，包括開放權重模型 gpt-oss。摘要指出，文章另提供允許其他模型的做法。

💡 **憑證流程可檢查配額，但不是每項控制都在伺服器端**

以程式開發代理為例，取得憑證的流程如下：

1. 代理的 AWS SDK 執行 `credential-process`。
2. 程式回傳快取憑證，或透過 token 更新、瀏覽器登入搭配 PKCE 取得 ID token。
3. 選用的配額檢查可阻止憑證核發。
4. 程式呼叫 AWS STS 的 `AssumeRoleWithWebIdentity`，取得暫時憑證。

範例的 `gip init` 預設啟用配額與遙測模組，計量與防護模組則預設關閉。修改過的客戶端可能繞過已部署的配額與遙測模組，因此不能把它們視為不依賴客戶端的強制控制。伺服器端計量可讀取 Amazon CloudWatch Logs 中僅含中繼資料的模型呼叫日誌；配額檢查則使用 Amazon API Gateway、Amazon DynamoDB 與 AWS Lambda。

⚠️ **模型政策、客戶端設定與測試範圍需要分開看**

- Claude Code 可由設定指定預設模型並限制選擇；Claude Desktop 設定則控制哪些模型顯示在應用程式中。兩者仍受 IAM 政策限制。
- 其他程式開發代理只有透過已安裝的 AWS profile 取得憑證時，才涵蓋於此範例的控制範圍。
- OpenAI 設定方面，摘要指出作者只測試了 Codex CLI；部署 ChatGPT 桌面應用程式、Codex IDE 擴充功能或其他客戶端前，應先針對 OpenAI 模型測試。
- 計量與防護模組會變更各允許 Region 中的帳戶層級設定。文章建議正式環境啟用防護模組，使用 Amazon Bedrock Guardrails 協助執行內容防護。

🎯 **先確認客戶端的憑證路徑與控制邊界**

如果團隊同時使用多種代理、桌面助理與 AWS SDK 應用程式，這個範例可作為整合既有身分與 IAM 政策的參考。規劃時應確認各客戶端是否確實使用指定 AWS profile，並區分 IAM 強制執行的權限與可能被修改過的客戶端繞過的模組。

此程式碼僅供非正式環境使用。部署前，AWS 建議與組織的資安及法務團隊確認安全、法規與合規要求。

🔗 **來源**
- 標題：Build a governed generative AI inference solution on Amazon Bedrock
- 作者／機構：Jorge Segura Muñoz／AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/build-a-governed-generative-ai-inference-solution-on-amazon-bedrock/

#AmazonBedrock #GenerativeAI #AIGovernance #IAM #OIDC #AWSSTS #CodingAgents #ModelAccess #QuotaManagement #CloudSecurity
