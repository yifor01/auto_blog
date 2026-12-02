---
title: Make your agents experts with Databricks Marketplace skills
source: Databricks
url: https://www.databricks.com/blog/make-your-agents-experts-databricks-marketplace-skills
model: gpt-6.1-terra
generated_at: '2026-12-02T14:56:52.076934'
score: 73
---

📌 Databricks 市集加入代理技能

TL;DR：Databricks 將代理技能納入市集，讓團隊取得並治理供應商的專業指引。

🎣 AI 代理能寫程式、查詢資料，卻不一定知道供應商的資料表該如何關聯，或特定訓練框架該怎麼設定。

Databricks 現在讓供應商透過 Marketplace 分享這些知識，NVIDIA 是首個貢獻技能的供應商。

🧩 **技能按任務載入，並納入 Unity Catalog 治理**

Databricks 所稱的技能（skill），是一組教導代理完成特定任務的指引，例如分析資料集、遵循操作手冊，或設定訓練任務。每個技能是一個資料夾，內含 `SKILL.md` 檔案，也可附帶參考檔案，並遵循開放的 Agent Skills 規格。

代理只在任務需要時讀取對應技能，因此能使用多個技能，而不必一次將所有指引塞入上下文。

在 Databricks 上，每個 Unity Gateway Skill 都是 Unity Catalog 中可設定權限的資產，可使用與資料表相同的權限、標籤與稽核日誌。原本團隊可在組織內發布和分享技能；Marketplace 則把分享範圍延伸至供應商與 Databricks 客戶之間。目前這項市集資產類型標示為 Beta。

💡 **同一份 NVIDIA 指引可用於理解流程與準備執行**

NVIDIA 的技能將 GPU 開發、科學研究、模擬及模型生命週期的指引與參考資料提供給代理。例如：

- NeMo AutoModel 技能可指引訓練與微調（fine-tuning）設定。
- 推論工程技能涵蓋使用 NVIDIA Model Optimizer 進行訓練後量化（post-training quantization）等任務。

開發者可在 Genie One 選取技能，請代理說明工作流程、輸入與先決條件；也可在 Genie Code 使用相同指引來檢視程式碼、提出修改並準備執行。技能提供的是指引，由代理套用，再由設定好的工具執行工作。

🎯 **安裝後選擇代理工具，並留意存取治理**

客戶可將市集技能安裝到自己的 Unity Catalog，再搭配代理使用。在 Genie 與 Genie Code 中，啟用已安裝的技能即可；其他支援工具則可透過 Unity Gateway CLI，經 MCP 即時載入技能，或下載至本機。

Databricks 表示，供應商發布前會經過審查。安裝後，客戶可決定誰能使用技能，每次存取都會記錄在稽核日誌中；供應商也可隨時撤銷存取權。

對資料供應商而言，技能也能附在市集刊登內容中，作為給買方代理的文件，例如說明資料表如何關聯，協助代理撰寫查詢。

🔗 **來源**
- 標題：Make your agents experts with Databricks Marketplace skills
- 作者／機構：Databricks
- 連結：https://www.databricks.com/blog/make-your-agents-experts-databricks-marketplace-skills

#Databricks #AIAgents #AgentSkills #UnityCatalog #UnityGateway #DataGovernance #NVIDIA #MCP #MachineLearning #GPU
