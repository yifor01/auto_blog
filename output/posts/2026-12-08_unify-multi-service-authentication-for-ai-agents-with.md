---
title: Unify multi-service authentication for AI agents with AgentCore Gateway
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/unify-multi-service-authentication-for-ai-agents-with-agentcore-gateway/
model: gpt-6.1-terra
generated_at: '2026-12-08T05:57:31.635173'
score: 86
---

📌 AWS 用單一閘道整合代理認證

TL;DR：AgentCore Gateway 統一管理後端認證，讓 AI 代理透過一個 MCP 端點呼叫服務。

🎣 AI 代理的一個任務，可能同時需要操作 GitHub、觸發建置，以及呼叫內部服務。問題不只是串接三個 API：每個服務的憑證都有自己的授權方式與到期時間。

Amazon Bedrock AgentCore Gateway 的做法是讓代理面對單一端點，由閘道處理各後端的認證。但接入前，工程師仍須決定每個服務需要哪一種身分與授權方式。

🧩 **代理登入閘道，後端憑證由閘道處理**

AgentCore Gateway 提供單一 Model Context Protocol（MCP）端點，讓代理探索及呼叫工具。文章範例的請求流程如下：

1. 代理登入 Amazon Cognito 使用者集區，取得存取權杖並存入 MCP 設定檔 `mcp.json`。
2. 每次 MCP 呼叫都帶上 Bearer token；閘道先以 JSON Web Token（JWT）授權機制驗證，缺少或無效時拒絕請求。
3. 驗證通過後，閘道判斷工具對應的後端，從 AgentCore Identity 取得適當的憑證，再轉送已認證的請求。

AgentCore Identity 負責儲存後端憑證並在到期前更新。代理仍需持有**登入閘道的權杖**，但不必直接處理各後端的憑證。範例為求簡單使用帳號密碼登入；文章建議正式環境使用公司的身分識別提供者。

🔑 **不同後端，選擇不同授權模型**

閘道支援三種認證模型，範例依服務需要選擇：

- **使用者 OAuth 授權碼流程（3LO）**：GitHub 操作以開發者身分執行，例如建立 pull request。使用者需在瀏覽器同意授權，期間代理會暫停等待；後續由 AgentCore Identity 儲存及更新權杖。
- **機器對機器 OAuth 用戶端憑證流程（2LO）**：CI/CD 服務只需確認呼叫者是核准的用戶端，不需要辨識個別開發者，因此建置以代理的服務身分執行，無須使用者同意。
- **AWS Identity and Access Management（IAM）角色簽署**：內部服務由閘道使用自己的服務角色，以 Signature Version 4（SigV4）簽署請求，不需外部授權伺服器或權杖交換。

3LO 使用授權碼交換取得的重新整理權杖來更新憑證；2LO 則在到期前重新執行用戶端憑證流程。若 3LO 的重新整理權杖不可用，下次呼叫會呈現新的授權網址。

⚠️ **權限檢查不會因集中認證而消失**

選擇認證方式時，也要確認後端如何限制權限：

- CI/CD 範例的 `cicd-api/build` scope 由資源伺服器執行權限檢查，不是由閘道負責。
- IAM 服務角色的政策應限縮到代理需要存取的目標；接收端也必須透過資源政策或 IAM 授權接受該角色，否則請求會遭 HTTP 403 拒絕。

3LO 還有一項設定前提：註冊目標之前，先確認閘道的 `supportedVersions` 包含 MCP 版本 `2025-11-25`。該版本加入 URL-mode elicitation，能將授權網址呈現給用戶端；缺少時，使用者收不到連結，同意流程也無法完成。

文章提醒，若已註冊目標後才變更版本，必須重建閘道並重新註冊現有目標。此外，`update-gateway` 會取代閘道設定，更新前應先用 `get-gateway` 取得現有設定，並在更新時一併提供原有值。

🎯 **先盤點身分需求，再集中管理憑證**

導入時可先逐一確認：後端需要代表個別使用者、只需要服務身分，還是可透過 AWS 角色存取。接著再設定對應的授權方式與最小必要權限，而不是把所有服務套進同一套流程。

文章指出，單一閘道的預設配額為 100 個目標，且可調整；閘道是受管端點，擴充時需關注的是目標服務及其背後的授權與權杖伺服器。

🔗 **來源**
- 標題：Unify multi-service authentication for AI agents with AgentCore Gateway
- 作者／機構：Balu Nair
- 連結：https://aws.amazon.com/blogs/machine-learning/unify-multi-service-authentication-for-ai-agents-with-agentcore-gateway/

#AIAgents #AWS #AgentCore #MCP #Authentication #OAuth #IAM #CredentialManagement #APISecurity #SigV4
