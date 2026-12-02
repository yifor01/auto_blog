---
title: Run Claude on premises via AWS AI Factories
source: Claude Blog
url: https://claude.com/resources/articles/run-claude-on-premises-via-AWS-AI-factories
model: gpt-6.1-terra
generated_at: '2026-12-02T14:41:31.779806'
pinned: true
---

📌 Anthropic：Claude 進駐企業資料中心

TL;DR：Claude 可透過 AWS AI Factories 在企業機房推論，輸入與輸出留在本地。

🎣 對受監管產業來說，AI 模型的能力並非唯一考量：資料能否留在自己的機房，同樣可能決定應用能不能上線。

Anthropic 宣布 Claude via AWS AI Factories 已推出，讓企業在自有資料中心使用由 AWS 建置與營運的專屬部署。

🧩 **企業提供機房資源，AWS 負責部署與營運**

客戶提供資料中心空間、電力與冷卻設備，AWS 則建置並營運部署。根據 Anthropic 的說明，AWS 會以與 AWS Region 相同的安全及營運標準管理這套部署。

Claude 透過 AI Factory 內的 Amazon Bedrock 提供服務，推論完全在客戶資料中心的 AI 基礎設施上執行，提示內容與輸出都留在本地環境。AI Factory 上線後，也能連接企業既有的 AWS 服務、工具與資料管線。

💡 **模型與 API 沿用 Bedrock，部分供應依地區而定**

企業可使用 Claude Opus、Claude Sonnet 與 Claude Haiku 建立 AI 代理（agents）及應用程式；Claude Fable 的供應則因地區而異。Anthropic 表示，新模型在 AWS Regions 推出時，也會在 AI Factory 中提供，並具備相同的 Bedrock 功能與 API。

安全方面，Anthropic 的 Enterprise Frontier Safeguards 將可使用，目前處於公開測試階段。客戶也可與 AWS 共同協商營運人員的國籍與安全許可要求。

⚠️ **適合資料必須留在本地的工作負載**

這項服務針對需要專屬運算資源，或受資料主權與法規要求約束的企業。Anthropic 提及的潛在場景包括保護敏感智慧財產的晶片製造商、使用專有交易策略的公司，以及需要主權基礎設施的國家機構。

服務目前僅在核準地區提供；素材未說明各地區的具體供應清單。

🎯 **先確認資料與維運要求，再評估導入**

對工程團隊而言，可先確認工作負載是否要求推論資料留在自有資料中心，再與 Anthropic 客戶團隊討論所在地區的供應情況，以及 AWS 營運人員的相關要求。若既有系統已使用 Bedrock，則可進一步評估相同 API 與功能如何銜接現有應用。

🔗 **來源**
- 標題：Run Claude on premises via AWS AI Factories
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/run-claude-on-premises-via-AWS-AI-factories

#Anthropic #Claude #AWS #AmazonBedrock #AWSAIFactories #OnPremises #DataSovereignty #AIInference #EnterpriseAI #AISecurity
