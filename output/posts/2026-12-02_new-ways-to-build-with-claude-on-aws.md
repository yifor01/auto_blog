---
title: New ways to build with Claude on AWS
source: Claude Blog
url: https://claude.com/resources/articles/new-ways-to-build-with-claude-on-aws
model: gpt-6.1-terra
generated_at: '2026-12-02T14:42:05.396964'
pinned: true
---

📌 Anthropic 推出 Claude 機房部署與託管代理

TL;DR：Claude 新增 AWS 託管代理與機房部署選項，讓團隊依工作流程和資料存放需求選擇。

🎣 **代理要持續工作數小時，模型本身並不是全部**

執行環境、進度保存與資料存放位置，都是企業部署 AI 時必須處理的問題。Anthropic 在 re:Invent 宣布兩種新的 AWS 建置方式：一種由 AWS 託管長時間運作的代理服務，另一種則讓 Claude 模型在客戶自己的資料中心執行。

🧩 **Managed Agents 由 AWS 處理執行環境與進度保存**

Claude Managed Agents for Amazon Bedrock 目前處於**公開預覽**。AWS 負責營運服務及處理資料，並提供代理長時間運作所需的執行環境與進度保存機制。

團隊可沿用既有的 AWS 治理控制，包括透過 IAM 管理代理存取權限，以及使用 CloudTrail 記錄活動。Anthropic 將跨多個系統、長時間執行的複雜工作列為適用場景，例如：

- 協助將數十年前的系統移轉至現代語言，再由工程師審查變更。
- 在稽核前測試控制措施，並回報需要修正的項目。
- 在專案管理工具中，根據任務與檔案起草活動簡報，再交由使用者審查。

🧩 **AWS AI Factories 讓 Claude 推論留在客戶機房**

Claude via AWS AI Factories 首次將 Claude 模型帶進客戶自有資料中心，基礎設施由 AWS 部署與營運。Anthropic 表示，推論完全在客戶資料中心內執行，提示與輸出預設保留在機房內。

客戶可使用 Claude Opus、Claude Sonnet 與 Claude Haiku；Claude Fable 的可用性則因地理區域而異。這項選擇主要面向受法規或資料主權要求約束，需要將敏感資料留在自有資料中心的組織。

⚠️ **安全監測支援資料控制，但尚未涵蓋 Managed Agents**

Enterprise Frontier Safeguards（EFS）用於偵測複雜的 AI 濫用行為，並可與零資料保留（zero data retention，ZDR）相容。Anthropic 表示，EFS 的自動化安全監測會分析直接儲存在客戶控制基礎設施上的資料。

EFS 目前向符合資格的客戶提供公開測試，也將於 AWS AI Factories 提供。在 Amazon Bedrock 上，防護機制由 AWS 營運；客戶連接自己的 Amazon S3 儲存貯體後，提示與回應會留在 AWS 邊界內、由客戶控制的儲存空間中，偵測結果則交給客戶團隊。Anthropic 表示，Anthropic 與 AWS 均不保留客戶資料。

**目前 EFS 不涵蓋 Claude Managed Agents 的工作階段**，評估託管代理時需要留意這項範圍限制。

💡 **既有選項的差異在服務營運者與使用對象**

除了兩項新方式，Anthropic 也列出既有的 AWS 選項：

- **Claude on Amazon Bedrock**：開發者透過 AWS 服務使用 Claude，適合希望由 AWS 處理資料，或將推論保留在支援地理區域的客戶。
- **Claude Platform on AWS**：由 Anthropic 營運，提供完整 Claude Platform；新功能與測試版通常與原生平臺同日推出。
- **Claude Enterprise in AWS Marketplace**：以單一席次提供員工 Chat、Claude Cowork 與 Claude Code，並提供企業管理控制。
- **Claude Desktop on Amazon Bedrock**：員工使用 Claude 桌面應用程式，請求透過企業自有 AWS 帳戶中的 Amazon Bedrock 執行。

🎯 **先確認資料位置，再選擇代理與服務營運方式**

對工程團隊而言，選型時可先確認敏感資料是否必須留在自有機房，再區分需求是長時間運作的代理、開發者模型存取，還是員工日常使用。若考慮 Managed Agents，也應將目前 EFS 尚未涵蓋其工作階段納入評估。實際導入可聯絡 AWS 或 Anthropic 客戶團隊。

🔗 **來源**
- 標題：New ways to build with Claude on AWS
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/new-ways-to-build-with-claude-on-aws

#Anthropic #Claude #AWS #AmazonBedrock #AIAgents #AIInfrastructure #OnPremises #DataSovereignty #AISafety #EnterpriseAI
