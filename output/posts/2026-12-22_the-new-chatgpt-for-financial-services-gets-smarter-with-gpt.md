---
title: The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra
source: OpenAI Blog
url: https://openai.com/index/chatgpt-financial-services-updates
evidence_grade: B
insights:
  facts: 資料層擴充：共識預估與私募公司畫像 內建資料集新增兩項關鍵來源： - LSEG I/B/E/S：提供共識預估，讓分析師比較實際財報與市場預期，挖掘差異成因。
    - Grata Intelligence：提供私募公司檔案、持股結構與營收估算，協助企業發展團隊發掘並比較潛在併購標的。 現有合作夥伴仍包含 Daloopa、PitchBook、LSEG
    News、Quartr、Crunchbase、Nasdaq、FMP、Fiscal.ai。此外，ChatGPT 外掛目錄超過 1 萬個，OpenAI 正與 S&P
    Global、MSCI、Moody's 合作，讓團隊以 ChatGPT 帳號存取既有訂閱的資料。
  analysis: 編輯分析 OpenAI 此次更新的核心邏輯是「模型推理 + 領域搜尋索引 + 工作流工具 + 專屬資料」四位一體。對比通用版 ChatGPT，金融版的差異在於：搜尋索引針對財報、法說會、投資人簡報預處理；模型經過金融任務微調（含工具呼叫）；工具直接嵌入銀行家既有工作流（郵件、Office、資料室）。若團隊已有
    Bloomberg Terminal、FactSet、CapIQ 訂閱，ChatGPT for Financial Services 更像是「推理層與介面層」的疊加，而非資料源替代品。成本降
    70% 的主張若屬實，對高頻次、文件密集型分析任務（如盡職調查、財報季快速覆核）誘因極大，但需自行驗證單位成本定義（token? API call? 人工時數?）。
  limitations: 適用邊界 - 內部評測 56 題投行任務的具體類型、難度分布、評分細則未公開，無法判斷 50.9% 代表何種實務水準（如：是否包含估值模型建構、條款架構設計等高階任務）。
    - 外部基準分數未揭露，僅知「五個等級全勝」，無法與同業產品（如 BloombergGPT、自建 RAG）量化比較。 - 「成本降 70%」缺乏分母定義，且未說明是否包含資料授權費、合規審計成本。
    - 私募公司資料 來源為 Grata Intelligence，覆蓋範圍、更新頻率、估算誤差區間未提及。 - 企業級功能（MCP、資訊牆、角色權限）實際部署複雜度、SSO/SCIM
    整合細節、稽核日誌完整度均無資料。
  validation: 驗證建議 1. 最小可行比較：挑選 3-5 近期完成的真實案例（如：某產業可比公司分析、某筆債務重組條款比對），分別用現有流程與 ChatGPT
    for Financial Services 重跑，測量：完成時間、關鍵發現遺漏率、引用準確率、需人工修正比例。 2. 控制變因：固定輸入文件集、固定分析師、固定評分標準（Checklist
    式），避免模型隨機性干擾。 3. 決策指標：若「關鍵發現遺漏率」< 現有流程 20% 且「完成時間」縮短 > 30%，且合規審查通過，再考慮擴大試點。 4.
    資料授權盤點：先確認既有訂閱（LSEG、PitchBook、S&P 等）是否已涵蓋新功能所需資料，避免重複付費。
title_zh: OpenAI 推金融版 ChatGPT 更新，GPT-6.3 Astra 推理分數超 Claude 4 點
tldr: OpenAI 釋出針對金融服務優化的 GPT-6.3 Astra，內部投行任務得分 50.9%，並新增公司篩選、郵件比對等工具。
evidence:
- claim: TL;DR：OpenAI 釋出針對金融服務優化的 GPT-6.3 Astra，內部投行任務得分 50.9%，並新增公司篩選、郵件比對等工具。
  excerpt: GPT‑6.3 Astra scored 50.9% on average, compared with 46.8% for Claude Fable
    5.2, at approximately 70% lower cost per task.
- claim: 🎣 投行測試：GPT-6.3 Astra 以 50.9% 勝過 Claude Fable 5.2 的 46.8%
  excerpt: GPT‑6.3 Astra scored 50.9% on average, compared with 46.8% for Claude Fable
    5.2, at approximately 70% lower cost per task.
- claim: OpenAI 於部落格宣佈，專為金融服務打造的 ChatGPT 迎來重大更新，核心模型升級為 GPT-6.3 Astra。官方透露的內部評測顯示，在
    56 項投資銀行任務上，Astra 平均得分 50.9%，對比基準模型 Claude Fable 5.2 的 46.8%，且單任務成本約降低 70%。這組數據直接指向金融推理與判斷能力的提升——而非單純的知識檢索。
  excerpt: GPT‑6.3 Astra scored 50.9% on average, compared with 46.8% for Claude Fable
    5.2, at approximately 70% lower cost per task.
- claim: '- Company Screeners：投資人可快速建立符合條件的公司清單（如：年營收成長 >10% 且營業利潤率為正的上市軟體公司），並要求
    ChatGPT 解釋成長驅動因子且附引用來源。'
  excerpt: A hedge fund analyst can identify publicly traded software companies with
    annual revenue growth above 10% and positive operating margins, then ask ChatGPT
    what’s driving that growth, with citations to the underlying financial disclosures.
- claim: '- 內部投行任務：56 題，GPT-6.3 Astra 50.9% vs Claude Fable 5.2 46.8%，成本降 ~70%（OpenAI
    自稱，未揭露任務細節與評分標準）。'
  excerpt: GPT‑6.3 Astra scored 50.9% on average, compared with 46.8% for Claude Fable
    5.2, at approximately 70% lower cost per task.
- claim: OpenAI 此次更新的核心邏輯是「模型推理 + 領域搜尋索引 + 工作流工具 + 專屬資料」四位一體。對比通用版 ChatGPT，金融版的差異在於：搜尋索引針對財報、法說會、投資人簡報預處理；模型經過金融任務微調（含工具呼叫）；工具直接嵌入銀行家既有工作流（郵件、Office、資料室）。若團隊已有
    Bloomberg Terminal、FactSet、CapIQ 訂閱，ChatGPT for Financial Services 更像是「推理層與介面層」的疊加，而非資料源替代品。
  excerpt: GPT‑6.3 Astra scored 50.9% on average, compared with 46.8% for Claude Fable
    5.2, at approximately 70% lower cost per task.
- claim: '- 內部評測 56 題投行任務的具體類型、難度分布、評分細則未公開，無法判斷 50.9% 代表何種實務水準（如：是否包含估值模型建構、條款架構設計等高階任務）。'
  excerpt: GPT‑6.3 Astra scored 50.9% on average, compared with 46.8% for Claude Fable
    5.2, at approximately 70% lower cost per task.
- claim: '- 「成本降 70%」缺乏分母定義，且未說明是否包含資料授權費、合規審計成本。'
  excerpt: GPT‑6.3 Astra scored 50.9% on average, compared with 46.8% for Claude Fable
    5.2, at approximately 70% lower cost per task.
- claim: 3. 決策指標：若「關鍵發現遺漏率」< 現有流程 20% 且「完成時間」縮短 > 30%，且合規審查通過，再考慮擴大試點。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-22T22:21:49.839678'
pinned: true
---

📌 OpenAI 推金融版 ChatGPT 更新，GPT-6.3 Astra 推理分數超 Claude 4 點

TL;DR：OpenAI 釋出針對金融服務優化的 GPT-6.3 Astra，內部投行任務得分 50.9%，並新增公司篩選、郵件比對等工具。

🎣 **投行測試：GPT-6.3 Astra 以 50.9% 勝過 Claude Fable 5.2 的 46.8%**

OpenAI 於部落格宣佈，專為金融服務打造的 ChatGPT 迎來重大更新，核心模型升級為 GPT-6.3 Astra。官方透露的內部評測顯示，在 56 項投資銀行任務上，Astra 平均得分 50.9%，對比基準模型 Claude Fable 5.2 的 46.8%，且單任務成本約降低 70%。這組數據直接指向金融推理與判斷能力的提升——而非單純的知識檢索。

🧩 **GPT-6.3 Astra：從「找資料」轉向「連結判斷」**

素材指出，金融分析常需穿透表面數字。例如企業回報雙位數營收成長，實則多來自近期併購；分析師需區分有機成長與併購貢獻。Astra 的訓練目標在於「跨文件連結資訊、理解業績驅動因子」。OpenAI 強調評測時已提供所有所需資訊，專測模型的推理與判斷能力，而非檢索能力。

同時，Astra 經過訓練可更有效呼叫金融搜尋工具。新建立的金融搜尋索引建立於 ChatGPT 網頁搜尋同一基礎設施，模型在使用者搜尋前會花更多時間處理與摘要財報、法說會逐字稿、投資人簡報，連埋藏在冗長文件腳註中的關鍵揭露（如債務重組細節）也能被找出。於 FrontierFinance 與 Vals AI Finance Agent v2.1 兩項外部基準上，搭配新索引的 Astra 在所有五個推理努力等級均優於舊索引版本。

🛠️ **新工具鏈：從篩選標的到郵件比對條款**

更新不止於模型，OpenAI 一次推出多項整合工作流的功能：

- **Company Screeners**：投資人可快速建立符合條件的公司清單（如：年營收成長 >10% 且營業利潤率為正的上市軟體公司），並要求 ChatGPT 解釋成長驅動因子且附引用來源。
- **Email with ChatGPT**：投資銀行家轉寄原始與修訂版條款表，即可在信箱收到逐項對照表，自動標示利率、費用、授信額度變動。
- **Office 增益集更新**：Excel、Word、 PowerPoint 增益集現支援共享 ChatGPT 歷史、技能、外掛、帳戶記憶與智慧提示詞。分析師可在 ChatGPT 研究公司，接著在 Excel 測算營收放緩對估值的影響，或在 PowerPoint 套用公司範本產出客戶簡報。
- **Earnings Calls & Live Events**：股票研究員可從財報逐字稿跳轉至對應錄音時間點，重播管理層關於訂單延遲的說明，確認是否已敲定新出貨日期。

📊 **資料層擴充：共識預估與私募公司畫像**

內建資料集新增兩項關鍵來源：
- **LSEG I/B/E/S**：提供共識預估，讓分析師比較實際財報與市場預期，挖掘差異成因。
- **Grata Intelligence**：提供私募公司檔案、持股結構與營收估算，協助企業發展團隊發掘並比較潛在併購標的。

現有合作夥伴仍包含 Daloopa、PitchBook、LSEG News、Quartr、Crunchbase、Nasdaq、FMP、Fiscal.ai。此外，ChatGPT 外掛目錄超過 1 萬個，OpenAI 正與 S&P Global、MSCI、Moody's 合作，讓團隊以 ChatGPT 帳號存取既有訂閱的資料。Datasite 整合擴充後，授權交易團隊可透過 MCP 連線在 ChatGPT 內開啟盡職調查文件，權限與安全性保留於 Datasite 端。

🔒 **企業級管控：角色權限、資訊牆與模板治理**

管理員可控制員工可存取的應用與資料源、依角色限制可執行動作、發布 Excel/ PowerPoint 核准模板。亦支援獨立工作空間以維持團隊間的資訊牆，符合金融業合規需求。

📊 **來源事實**
- 內部投行任務：56 題，GPT-6.3 Astra 50.9% vs Claude Fable 5.2 46.8%，成本降 ~70%（OpenAI 自稱，未揭露任務細節與評分標準）。
- 外部基準：FrontierFinance、Vals AI Finance Agent v2.1，五個推理努力等級全勝舊索引版本（未給出具體分數）。
- 合作機構：BBVA、Evercore、Millennium、Cantor Fitzgerald、a16z 參與產品共創與測試。
- 資料夥伴：新增 LSEG I/B/E/S、Grata Intelligence；既有 Daloopa、PitchBook 等；外掛目錄 10,000+；S&P Global、MSCI、Moody's、Datasite 為整合對象。
- 企業功能：角色權限、核准模板、獨立工作空間（資訊牆）。

💡 **編輯分析**
OpenAI 此次更新的核心邏輯是「模型推理 + 領域搜尋索引 + 工作流工具 + 專屬資料」四位一體。對比通用版 ChatGPT，金融版的差異在於：搜尋索引針對財報、法說會、投資人簡報預處理；模型經過金融任務微調（含工具呼叫）；工具直接嵌入銀行家既有工作流（郵件、Office、資料室）。若團隊已有 Bloomberg Terminal、FactSet、CapIQ 訂閱，ChatGPT for Financial Services 更像是「推理層與介面層」的疊加，而非資料源替代品。成本降 70% 的主張若屬實，對高頻次、文件密集型分析任務（如盡職調查、財報季快速覆核）誘因極大，但需自行驗證單位成本定義（token? API call? 人工時數?）。

⚠️ **適用邊界**
- 內部評測 56 題投行任務的具體類型、難度分布、評分細則未公開，無法判斷 50.9% 代表何種實務水準（如：是否包含估值模型建構、條款架構設計等高階任務）。
- 外部基準分數未揭露，僅知「五個等級全勝」，無法與同業產品（如 BloombergGPT、自建 RAG）量化比較。
- 「成本降 70%」缺乏分母定義，且未說明是否包含資料授權費、合規審計成本。
- 私募公司資料 來源為 Grata Intelligence，覆蓋範圍、更新頻率、估算誤差區間未提及。
- 企業級功能（MCP、資訊牆、角色權限）實際部署複雜度、SSO/SCIM 整合細節、稽核日誌完整度均無資料。

🎯 **驗證建議**
1. **最小可行比較**：挑選 3-5 近期完成的真實案例（如：某產業可比公司分析、某筆債務重組條款比對），分別用現有流程與 ChatGPT for Financial Services 重跑，測量：完成時間、關鍵發現遺漏率、引用準確率、需人工修正比例。
2. **控制變因**：固定輸入文件集、固定分析師、固定評分標準（Checklist 式），避免模型隨機性干擾。
3. **決策指標**：若「關鍵發現遺漏率」< 現有流程 20% 且「完成時間」縮短 > 30%，且合規審查通過，再考慮擴大試點。
4. **資料授權盤點**：先確認既有訂閱（LSEG、PitchBook、S&P 等）是否已涵蓋新功能所需資料，避免重複付費。

🔗 **來源**
- 標題：The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra
- 作者／機構：OpenAI
- 連結：https://openai.com/index/chatgpt-financial-services-updates

#OpenAI #ChatGPT #FinancialServices #GPT63Astra #FinTech #LLM #InvestmentBanking #AIAssistant #EnterpriseAI #GenerativeAI
