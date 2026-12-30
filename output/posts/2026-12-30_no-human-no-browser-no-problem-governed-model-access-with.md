---
title: 'No human, no browser, no problem: governed model access with Amazon Bedrock
  AgentCore'
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/no-human-no-browser-no-problem-governed-model-access-with-amazon-bedrock-agentcore/
evidence_grade: B
insights:
  facts: 範例提供能力檢查，但未公布效能數據 AWS 表示，gateway 可提供代理編碼常用的 prompt caching、extended thinking、影像輸入與工具使用能力。範例附有腳本，可針對選定模型檢查這些能力；檢查依據是回應訊號，而非僅看
    HTTP 狀態碼。該步驟約需六次模型呼叫。 素材未提供延遲、成本比較或效能測試數據，也未列出各模型的檢查結果。
  analysis: 既有閘道團隊可沿用機器身分模式 如果團隊已有符合 API 與 token 驗證條件的中央 LLM 閘道，可以評估沿用現有閘道，而不必只為導入
    client credentials 流程而改用 AgentCore gateway。 若選擇 AWS 範例，團隊仍須管理 IdP client、scope、IAM
    權限與部署資源。範例使用狀態檔記錄資源，以便中斷後續跑或清理；清理時也會刪除包含 prompt 文字的 runtime log group。
  limitations: 功能可用性與正式環境表現仍須確認 文章要求確認選用模型在所在 Region 的 `bedrock-mantle` 端點上可用。素材並未提供各模型的實測結果，也不足以判斷此架構在特定工作負載下的延遲、費用或正式環境表現。
    此外，runtime 會固定建立時解析出的映像檔 digest；單獨推送新的 `:latest` 標籤不會更新既有 runtime。
  validation: 先驗證身分與工具呼叫，再評估部署 建議先在測試環境部署範例，確認預期 client 與 scope 的 token 可通過驗證，再執行包含工具使用的端對端請求。若要比較
    AgentCore gateway 與既有閘道，可固定模型與測試工作負載，觀察請求成功情況、延遲及費用，再依團隊需求決策；這些是建議的驗證方式，並非文章已完成的比較。
title_zh: AWS 讓無人代理受控存取模型
tldr: AgentCore 結合機器身分與 LLM 閘道，讓無人值守代理在集中控管下呼叫模型。
evidence:
- claim: 但在無人值守情境中，代理需要與啟動它的人分開的身分，連線流程也不能依賴瀏覽器互動登入。AWS 使用 OAuth 2.0 client credentials
    grant，也就是機器對機器（machine-to-machine，M2M）授權流程，處理這個問題：
  excerpt: The solution is to give the agent its own identity using the OAuth 2.0
    client credentials grant , a widely used machine-to-machine (M2M) flow.
model: gpt-6.1-terra
generated_at: '2026-12-30T22:56:41.075418'
score: 80
---

📌 **AWS 讓無人代理受控存取模型**

TL;DR：AgentCore 結合機器身分與 LLM 閘道，讓無人值守代理在集中控管下呼叫模型。

🎣 Coding agent 不再只在開發者的筆電上執行。當它在 CI 管線中自行修復問題時，沒有人能替它開啟瀏覽器登入；但企業仍需要知道是誰在呼叫模型，並控管用量與存取權限。

AWS 提出的做法是：讓代理使用自己的機器身分取得短效憑證，再透過中央閘道存取模型。

🤔 **無人值守代理不能依賴人類登入**

企業可能透過中央 LLM 閘道，使用身分識別供應商（identity provider，IdP）驗證呼叫者，集中觀察及控管成本、存取權限與稽核。

但在無人值守情境中，代理需要與啟動它的人分開的身分，連線流程也不能依賴瀏覽器互動登入。AWS 使用 OAuth 2.0 client credentials grant，也就是機器對機器（machine-to-machine，M2M）授權流程，處理這個問題：

1. 在 IdP 將每個代理或一類代理註冊為 OAuth client。
2. 代理使用 client ID 與 secret 換取短效 JSON Web Token（JWT）。
3. 閘道驗證 token 後，讓請求繼續送往模型服務。

🧩 **代理驗證身分，閘道負責模型權限**

AWS 的範例在 Amazon Bedrock AgentCore runtime 上，以無介面模式執行 Claude Code，請求流程如下：

1. 代理向 AgentCore identity 取得新的 token，並向 AgentCore gateway 發出模型請求。
2. Gateway 使用指向 IdP 的自訂 JWT authorizer 驗證 token；範例只接受發給該代理 client、且帶有預期 scope 的 token。
3. 使用 `bedrock-mantle` connector 的 inference target 透過 gateway 自身的 IAM role 簽署請求，再轉送至 Amazon Bedrock。

這個分工讓模型服務權限留在 gateway 的 IAM role，而不是授予代理。Gateway 提供 Anthropic Messages API，因此 Claude Code 可將它設定為相容 Anthropic 的端點。

與一般企業中央 LLM 閘道相比，差異不在於新增一種授權協定，而是將既有的機器身分流程接到 AgentCore 的託管 gateway。AWS 指出，此模式不限於 AgentCore：既有閘道只要能驗證企業 IdP 發出的 token，並提供 Claude Code 支援的 API，也能使用相同流程。

🧩 **範例用 Cognito 驗證，並限制 secret 讀取路徑**

範例使用 Amazon Cognito 作為 IdP，以便在單一帳號中執行。若改用企業 IdP，文章指出可將 authorizer 指向該 IdP 的 OpenID Connect discovery URL。

Client secret 由 AgentCore identity 儲存在 AWS Secrets Manager。代理角色保留讀取該 secret 的權限，並透過 `aws:CalledVia` 條件限制請求須經由 AgentCore，以協助防止容器內執行的程式碼直接讀取 secret。

部署時還有兩個容易忽略的權限細節：

- Gateway role 需要 `bedrock-mantle:ListModels` 和 `bedrock-mantle:CreateInference`。`bedrock-mantle` 是獨立的 IAM 命名空間，不包含在 `bedrock:*` 中；缺少 `ListModels` 時，target 可能建立成功，卻在模型探索階段失敗。
- 呼叫 runtime 時，範例會傳入呼叫者的 IAM ARN 作為 `runtimeUserId`。呼叫者需要 `bedrock-agentcore:InvokeAgentRuntimeForUser` 與 `bedrock-agentcore:InvokeAgentRuntime` 權限。

📊 **範例提供能力檢查，但未公布效能數據**

AWS 表示，gateway 可提供代理編碼常用的 prompt caching、extended thinking、影像輸入與工具使用能力。範例附有腳本，可針對選定模型檢查這些能力；檢查依據是回應訊號，而非僅看 HTTP 狀態碼。該步驟約需六次模型呼叫。

素材未提供延遲、成本比較或效能測試數據，也未列出各模型的檢查結果。

💡 **既有閘道團隊可沿用機器身分模式**

如果團隊已有符合 API 與 token 驗證條件的中央 LLM 閘道，可以評估沿用現有閘道，而不必只為導入 client credentials 流程而改用 AgentCore gateway。

若選擇 AWS 範例，團隊仍須管理 IdP client、scope、IAM 權限與部署資源。範例使用狀態檔記錄資源，以便中斷後續跑或清理；清理時也會刪除包含 prompt 文字的 runtime log group。

⚠️ **功能可用性與正式環境表現仍須確認**

文章要求確認選用模型在所在 Region 的 `bedrock-mantle` 端點上可用。素材並未提供各模型的實測結果，也不足以判斷此架構在特定工作負載下的延遲、費用或正式環境表現。

此外，runtime 會固定建立時解析出的映像檔 digest；單獨推送新的 `:latest` 標籤不會更新既有 runtime。

🎯 **先驗證身分與工具呼叫，再評估部署**

建議先在測試環境部署範例，確認預期 client 與 scope 的 token 可通過驗證，再執行包含工具使用的端對端請求。若要比較 AgentCore gateway 與既有閘道，可固定模型與測試工作負載，觀察請求成功情況、延遲及費用，再依團隊需求決策；這些是建議的驗證方式，並非文章已完成的比較。

🔗 **來源**
- 標題：No human, no browser, no problem: governed model access with Amazon Bedrock AgentCore
- 作者／機構：Roger Thant／AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/no-human-no-browser-no-problem-governed-model-access-with-amazon-bedrock-agentcore/

#AWS #AmazonBedrock #AgentCore #CodingAgents #LLMGateway #OAuth2 #MachineIdentity #IAM #ModelAccess #AIEngineering
