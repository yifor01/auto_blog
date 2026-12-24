---
title: Bring third-party guardrails to your AI agents in Amazon Bedrock AgentCore
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/bring-third-party-guardrails-to-your-ai-agents-in-amazon-bedrock-agentcore/
evidence_grade: B
insights:
  facts: 五家供應商已支援，素材未提供效能數據 AWS 表示，推出時支援 Check Point AI Guardrails、Netskope AI Guardrails、Rubrik
    Agent Cloud、SentinelOne Prompt Security 與 Zscaler AI Guard，並預告計畫支援 CrowdStrike。
    AgentCore 會將策略指標發佈至 Amazon CloudWatch。在強制執行模式下，若啟用閘道追蹤，策略追蹤資訊會包含授權決策、決定結果的策略，以及總防護延遲與各供應商延遲。素材未提供延遲數值或偵測成效比較。
  analysis: 既有防護設定可集中套用，也引入服務依賴 如果團隊已使用支援的供應商，且多個代理的受控請求都經過 AgentCore 閘道，集中註冊與引用既有設定檔，可減少各代理重複整合的工作。
    代價是受控流程依賴供應商服務：供應商無法連線、逾時、拒絕憑證或回傳錯誤時，策略會做出拒絕決策。各供應商提供的檢查、分類與設定選項也不相同，設計策略前仍需查閱對應文件。
  limitations: 集中決策不代表涵蓋所有代理流量 未經過指定閘道，或不符合策略動作與資料路徑的請求，不在上述控制範圍內。素材也沒有提供各供應商偵測準確度、誤判率或延遲比較，因此無法據此判斷哪一家最適合特定工作負載。
  validation: 先記錄決策，再評估是否強制執行 建議先使用僅記錄模式，讓 AgentCore 評估請求但不阻擋，觀察 CloudWatch 中原本會被允許或拒絕的數量。比較設定時，可固定代理、閘道與測試請求，只調整供應商檢查或設定檔；再依拒絕結果與延遲等指標，評估是否切換至強制執行模式。
title_zh: AgentCore 集中管理第三方防護
tldr: AgentCore 整合第三方防護，讓工程師集中管理代理的安全檢查與策略決策。
model: gpt-6.1-terra
generated_at: '2026-12-24T22:11:48.003537'
score: 71
---

📌 AgentCore 集中管理第三方防護

TL;DR：AgentCore 整合第三方防護，讓工程師集中管理代理的安全檢查與策略決策。

🎣 **同一套安全規則，不必由每個代理各自串接**

安全團隊可能已有偵測提示注入與敏感資料的工具，但若每個 AI 代理都自行呼叫供應商，API、憑證與結果格式的整合工作就會重複。

AWS 宣布，Amazon Bedrock AgentCore 的策略功能已正式支援第三方防護，讓團隊能在共用的閘道套用既有供應商的檢查。

🧩 **供應商負責偵測，AgentCore 負責策略決策**

團隊先在與 AgentCore 閘道（gateway）關聯的策略引擎中註冊供應商，並透過 AgentCore Identity 設定 API 憑證。策略可以呼叫個別偵測器並設定門檻，也可以引用安全團隊已在供應商端管理的設定檔（profile）。

符合策略的請求會經過以下流程：

1. 請求進入 AgentCore 閘道，並交由關聯的策略引擎處理。
2. AgentCore 將選定的內容送往設定好的防護供應商。
3. 供應商執行偵測並回傳結果。
4. AgentCore 依據 Cedar 策略評估結果，允許、拒絕請求，或抑制、遮蔽輸出。

偵測結果可以是機率性的，但策略執行是確定性的。這與每個代理自行整合供應商的做法不同：供應商串接與策略評估集中在 AgentCore，不必在每個代理內重複加入供應商程式碼。

🤔 **保護範圍取決於閘道與策略設定**

這項功能可用於提示、模型回應與工具互動的安全檢查，但控制措施只套用於**經過閘道，且符合策略所指定動作與資料路徑**的請求。

使用前需要註冊支援的供應商、使用既有授權，並設定 API 憑證；閘道執行角色也必須有權限存取憑證。每個閘道只能關聯一個策略引擎。

AgentCore 策略預設拒絕存取，因此禁止（forbid）策略只能進一步限制已由允許（permit）策略授權的存取。AWS 的範例先建立允許規則，再以禁止規則套用供應商設定檔；正式環境則應將允許規則限縮到可呼叫代理的主體。

📊 **五家供應商已支援，素材未提供效能數據**

AWS 表示，推出時支援 Check Point AI Guardrails、Netskope AI Guardrails、Rubrik Agent Cloud、SentinelOne Prompt Security 與 Zscaler AI Guard，並預告計畫支援 CrowdStrike。

AgentCore 會將策略指標發佈至 Amazon CloudWatch。在強制執行模式下，若啟用閘道追蹤，策略追蹤資訊會包含授權決策、決定結果的策略，以及總防護延遲與各供應商延遲。素材未提供延遲數值或偵測成效比較。

💡 **既有防護設定可集中套用，也引入服務依賴**

如果團隊已使用支援的供應商，且多個代理的受控請求都經過 AgentCore 閘道，集中註冊與引用既有設定檔，可減少各代理重複整合的工作。

代價是受控流程依賴供應商服務：供應商無法連線、逾時、拒絕憑證或回傳錯誤時，策略會做出拒絕決策。各供應商提供的檢查、分類與設定選項也不相同，設計策略前仍需查閱對應文件。

⚠️ **集中決策不代表涵蓋所有代理流量**

未經過指定閘道，或不符合策略動作與資料路徑的請求，不在上述控制範圍內。素材也沒有提供各供應商偵測準確度、誤判率或延遲比較，因此無法據此判斷哪一家最適合特定工作負載。

🎯 **先記錄決策，再評估是否強制執行**

建議先使用僅記錄模式，讓 AgentCore 評估請求但不阻擋，觀察 CloudWatch 中原本會被允許或拒絕的數量。比較設定時，可固定代理、閘道與測試請求，只調整供應商檢查或設定檔；再依拒絕結果與延遲等指標，評估是否切換至強制執行模式。

🔗 **來源**
- 標題：Bring third-party guardrails to your AI agents in Amazon Bedrock AgentCore
- 作者／機構：Dhanil Parwani／AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/bring-third-party-guardrails-to-your-ai-agents-in-amazon-bedrock-agentcore/

#AmazonBedrock #AgentCore #AIAgents #Guardrails #AISecurity #PromptInjection #PolicyEnforcement #Cedar #CloudWatch #AWS
