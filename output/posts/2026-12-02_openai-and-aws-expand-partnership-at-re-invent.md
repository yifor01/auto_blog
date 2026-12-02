---
title: OpenAI and AWS expand partnership at re:Invent
source: OpenAI Blog
url: https://openai.com/index/openai-aws-reinvent-2026
model: gpt-6.1-terra
generated_at: '2026-12-02T14:44:29.075097'
pinned: true
---

📌 OpenAI 與 AWS 擴大資安合作

TL;DR：OpenAI 與 AWS 整合資安模型、漏洞驗證和企業部署支援。

🎣 不是每個漏洞都需要立刻打斷開發工作。OpenAI 與 AWS 擴大合作，希望讓資安團隊能結合實際環境證據，判斷漏洞是否可被利用，再決定修補優先順序。

🧩 **從漏洞證據到修補，開發者仍掌握合併決定權**

雙方計畫連接 AWS Continuum for code vulnerabilities 與 OpenAI Daybreak，讓團隊不只看到漏洞，也能評估它在實際環境中的風險。

AWS Continuum 會參考客戶 AWS 環境中的網路路徑與存取權限，驗證漏洞是否可被利用。例如，相同漏洞若出現在可存取客戶紀錄的公開服務中，可能需要立即修補；若位於隔離的測試環境，則可能無法被觸及。

有 AWS Continuum 存取權的開發者，可以透過 Daybreak 將漏洞發現及其證據帶入 Codex。當 Continuum 提出修補方案後，開發者可依受影響的程式碼調整並測試，確認修補是否堵住漏洞，同時保留客戶依賴的行為。是否合併仍由開發者決定。

🤔 **Bedrock 提供資安模型與 Agent 開發選項**

符合資格的 AWS 客戶可透過 Daybreak Red 使用 GPT-6 Cyber，並透過 Daybreak Blue 使用 GPT-6 Sol 和 GPT-6 Luna，尋找應用程式中可被利用的弱點並測試防禦。OpenAI 表示，GPT-6.2 Cyber 也即將登上 Amazon Bedrock，在資安任務與 token 使用效率上有所提升。

開發者也能在 Bedrock 使用 Astra、其他前沿模型與 Codex。Amazon Bedrock Managed Agents for OpenAI 已進入公開預覽，目的是協助團隊建立能在較長任務中維持上下文的代理程式。

📊 **符合資格的客戶可申請額度，銀行已有應用案例**

OpenAI 提供最高總額 2,500 萬美元的 AWS 額度，供必要服務產業中符合資格的 AWS 客戶使用。每位符合資格的客戶可獲得 5 萬美元，用於 Bedrock 上符合條件的 Daybreak 模型；額度於 2027 年 3 月 31 日到期。

OpenAI 也指出，JPMorgan Chase 正在 Bedrock 上使用 OpenAI Cyber 模型進行紅隊演練（red teaming）與滲透測試（penetration testing），希望加快從發現潛在弱點到評估回應的速度。要進行哪些變更，仍由銀行團隊決定。

💡 **聯合工程團隊與自有資料中心部署**

針對企業將 AI 導入正式環境的需求，AWS、OpenAI 與 OpenAI Deployment Company 的前線部署工程師（forward deployed engineers，FDE）將與客戶合作，在客戶自己的 AWS 環境中處理業務問題，使用其資料、系統與控制機制。

雙方也將透過 AWS AI Factories，把 Amazon Bedrock 上的 OpenAI 模型帶入客戶自有資料中心。AWS 負責部署及營運專屬基礎設施，推論過程中的提示與回應則在客戶的安全邊界內處理。這讓有嚴格安全、法規或資料主權要求的組織，能在自有資料中心使用與 AWS Regions 相同的 Bedrock API。

🎯 **把漏洞判斷與人工決策留在工作流程中**

對工程團隊而言，這次合作的實用之處是將漏洞發現、環境證據、修補與測試串接起來。評估導入時，可先確認自身是否具備 Continuum 存取權及 Daybreak 額度資格，再依現有流程檢視證據與測試結果，決定修補的優先順序及是否合併。

🔗 **來源**
- 標題：OpenAI and AWS expand partnership at re:Invent
- 作者／機構：OpenAI
- 連結：https://openai.com/index/openai-aws-reinvent-2026

#OpenAI #AWS #AmazonBedrock #Cybersecurity #VulnerabilityManagement #PenetrationTesting #RedTeaming #Codex #AIAgents #EnterpriseAI
