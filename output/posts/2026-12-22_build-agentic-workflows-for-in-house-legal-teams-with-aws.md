---
title: Build agentic workflows for in-house legal teams with AWS Quick and Harvey
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/build-agentic-workflows-for-in-house-legal-teams-with-aws-quick-and-harvey/
evidence_grade: B
insights:
  facts: 來源事實 - 文章為 AWS Machine Learning Blog 發布，合著者含 Harvey 人員 Emily Brodman、Austin
    Thomas。 - AWS Quick 為代理式 AI 工作區，支援研究、商業洞察、工作流自動化、無程式碼應用建置。 - Harvey 為法律 AI 平臺，提供
    Vault（專案文件庫）、Knowledge Sources（專業法律資料庫）、引用追蹤。 - MCP 為開放標準，連接 AI 應用與外部工具/資料；Harvey
    以託管 MCP Server 暴露能力。 - 連接器狀態：AWS Quick 產業目錄為預覽版，Harvey MCP Server 為早期存取，需向 Harvey
    申請開啟。 - 可用區域：us-east-1、us-west-2。
  analysis: 編輯分析 此整合的核心價值在於「編排與領域知識分離」：Quick 負責通用代理編排與無程式碼技能封裝，Harvey 專注法律推理與引用品質。對已投入
    Harvey 生態的法務團隊，可低成本將既有 Vault/知識庫接入代理工作流，避免自建 RAG 管線。Skill 機制將「資深律師的審查習慣」程式化，有助於團隊標準化輸出品質。若團隊尚未使用
    Harvey，則需同時評估 Harvey 平臺本身的訂閱成本與資料遷移代價。
  limitations: 適用邊界 - 服務處於預覽/早期存取階段，API、工具集、SLA 可能變更，不建議直接用於核心生產流程且無回滾方案。 - 僅支援兩個
    AWS 區域，跨國部署需確認資料駐留合規。 - 文章未提供延遲、成本、檢索準確率（Recall@K）、引用幻覺率等量化指標，「In our tests」僅提及載入
    Skill 步驟，無效能基準可參考。 - 權限模型雙軌制：Quick 文件分享設定獨立於 Harvey，若未嚴格管控易造成權限外洩。
  validation: 驗證建議 1. 最小可行比較：在非機密測試資料集上，對比「Quick + Harvey Skill」與「直接在 Harvey Web App
    操作」的任務完成時間、引用正確率、律師修改輪次。 2. 控制變因：固定提示詞模板、固定 Vault 文件集、固定評測問題集（含跨境稅務、條款審閱、一般法律諮詢三類）。
    3. 決策指標：若代理流程能將單案處理時間降低 ≥30% 且引用錯誤率 <2%，再考慮擴大試點；同時驗證 Quick 文件權限隔離是否符合資安審核。
title_zh: AWS Quick 整合 Harvey Legal AI：以 MCP 打通企業法務代理式工作流
tldr: AWS Quick 內建 Harvey 連接器，透過 MCP 協定讓法務團隊在單一工作區完成文件檢索、法律研究與條款起草，目前處於預覽階段。
evidence:
- claim: 3. 決策指標：若代理流程能將單案處理時間降低 ≥30% 且引用錯誤率 <2%，再考慮擴大試點；同時驗證 Quick 文件權限隔離是否符合資安審核。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-22T23:28:30.638295'
score: 63
---

📌 AWS Quick 整合 Harvey Legal AI：以 MCP 打通企業法務代理式工作流

TL;DR：AWS Quick 內建 Harvey 連接器，透過 MCP 協定讓法務團隊在單一工作區完成文件檢索、法律研究與條款起草，目前處於預覽階段。

企業內部法務團隊每天處理大量業務諮詢：銷售問合約能否提前終止、財務問管轄法、產品要保密條款。每個答案背後都要跨文件庫、法律資料庫、郵件與試算表來回切換，上下文在工具間流失。AWS 推出的解法是：以 Quick 作為代理工作區，Harvey 提供法律分析能力，兩者靠 Model Context Protocol (MCP) 串起，並把可重複流程封裝成 Skill 供團隊複用。

🤔 **法務工作的碎片化痛點**

素材指出，法務回覆業務提問通常涉及四個動作：找文件、讀條文、查法規、寫回覆。這四個動作分散在文件存儲、法律研究工具、電子郵件與試算表中，每切換一次工具就丟失一次上下文。團隊需要一個統一工作區，讓 AI 代理能連續完成「檢索文件 → 問法律 AI → 查研究來源 → 結合自有資料 → 產出帶引用的回覆」全流程。

🧩 **四層架構：工作區、技能、法律平臺、共享介面**

文章將法律代理工作流拆為四層：
1. **AWS Quick**：代理工作區，負責拆解任務、呼叫工具、呈現中間結果供審閱。
2. **Skills**：可重複的流程指令集。例如「研究備忘錄 Skill」可規定必須先選正確研究來源、保留所有引用、標記需律師確認的點。
3. **Harvey**：法律 AI 平臺。Vault 存放專案文件（如供應商合約集）並支援跨文件問答與引用；Knowledge Sources 提供專業法律資料庫（如英國稅法）作為回答依據。
4. **MCP**：開放標準協定。Harvey 架設託管 MCP Server 暴露工具，Quick 作為 MCP Client 透過 HTTPS + OAuth 呼叫。

🧩 **內建連接器暴露五大核心工具**

Harvey Legal AI 連接器現已收錄於 AWS Quick 產業目錄（預覽版），Harvey MCP Server 為早期存取狀態。連接器以登入使用者身分運作，僅能存取該使用者在 Harvey 中可見的 Vault 與 Knowledge Source。上線初期提供五個工具：
- `list_vaults` / `list_knowledge_sources`：列出可用資料源
- `ask_vault` / `ask_knowledge_source`：向特定資料源提問並取得帶引用回答
- `draft_document`：依指示起草法律文件

🛠️ **兩個範例工作流：跨境稅務備忘錄與條款批次審閱**

文章示範兩個場景：
1. **跨境稅務備忘錄**：美商擬在倫敦聘雙銷售、無英國實體。CFO 問是否構成 UK Permanent Establishment（常設機構）。在 Quick 輸入提示詞，要求引用 Harvey 英國稅法知識來源、起草限制簽約權限的僱傭條款、產出一頁給 CFO 的備忘錄。Quick 依 Skill 指示依序呼叫工具，並呈現工具活動供確認。
2. **條款批次審閱**：跨一組協議審閱特定條款類型，流程同樣可存為 Skill 供團隊複用。

🔧 **啟用步驟與權限模型：預覽階段的操作細節**

部署前置條件：Harvey 工作區已開啟 MCP 存取、具備 AWS Quick 權限、在支援區域（美東維吉尼亞北部、美西俄勒岡）。啟用流程：Quick 連接器目錄選 Harvey Legal AI → 彈出 Harvey 登入視窗（支援 SSO 或一次性碼） → 連線成功後於連接器頁面看到五個工具權限，可逐項決定 Quick 如何使用 → 以「Try it」或提問「列出我有權存取的 Harvey 研究知識來源」驗證。

資料流向：Quick 以 MCP Client 身分透過 HTTPS/OAuth 呼叫 Harvey MCP Server，Server 將請求路由至法律問答、Vault 或 Knowledge Source。文件留在 Harvey，Quick 僅接收回應與引用元資料（文件名、頁碼、片段、Harvey 來源連結）。每輪問答同步存入使用者的 Harvey History，遵循工作區保留設定。產出的 Quick 文件遵循 Quick 分享設定，而非 Harvey 權限，分享前需確認開啟對象。

📊 **來源事實**
- 文章為 AWS Machine Learning Blog 發布，合著者含 Harvey 人員 Emily Brodman、Austin Thomas。
- AWS Quick 為代理式 AI 工作區，支援研究、商業洞察、工作流自動化、無程式碼應用建置。
- Harvey 為法律 AI 平臺，提供 Vault（專案文件庫）、Knowledge Sources（專業法律資料庫）、引用追蹤。
- MCP 為開放標準，連接 AI 應用與外部工具/資料；Harvey 以託管 MCP Server 暴露能力。
- 連接器狀態：AWS Quick 產業目錄為預覽版，Harvey MCP Server 為早期存取，需向 Harvey 申請開啟。
- 可用區域：us-east-1、us-west-2。
- 權限模型：連接器以使用者身分運作，權限同步 Harvey 現有存取控制；Quick 文件權限獨立於 Harvey。

💡 **編輯分析**
此整合的核心價值在於「編排與領域知識分離」：Quick 負責通用代理編排與無程式碼技能封裝，Harvey 專注法律推理與引用品質。對已投入 Harvey 生態的法務團隊，可低成本將既有 Vault/知識庫接入代理工作流，避免自建 RAG 管線。Skill 機制將「資深律師的審查習慣」程式化，有助於團隊標準化輸出品質。若團隊尚未使用 Harvey，則需同時評估 Harvey 平臺本身的訂閱成本與資料遷移代價。

⚠️ **適用邊界**
- 服務處於預覽/早期存取階段，API、工具集、SLA 可能變更，不建議直接用於核心生產流程且無回滾方案。
- 僅支援兩個 AWS 區域，跨國部署需確認資料駐留合規。
- 文章未提供延遲、成本、檢索準確率（Recall@K）、引用幻覺率等量化指標，「In our tests」僅提及載入 Skill 步驟，無效能基準可參考。
- 權限模型雙軌制：Quick 文件分享設定獨立於 Harvey，若未嚴格管控易造成權限外洩。

🎯 **驗證建議**
1. **最小可行比較**：在非機密測試資料集上，對比「Quick + Harvey Skill」與「直接在 Harvey Web App 操作」的任務完成時間、引用正確率、律師修改輪次。
2. **控制變因**：固定提示詞模板、固定 Vault 文件集、固定評測問題集（含跨境稅務、條款審閱、一般法律諮詢三類）。
3. **決策指標**：若代理流程能將單案處理時間降低 ≥30% 且引用錯誤率 <2%，再考慮擴大試點；同時驗證 Quick 文件權限隔離是否符合資安審核。

🔗 **來源**
- 標題：Build agentic workflows for in-house legal teams with AWS Quick and Harvey
- 作者／機構：Emily Brodman @ AWS / Harvey
- 連結：https://aws.amazon.com/blogs/machine-learning/build-agentic-workflows-for-in-house-legal-teams-with-aws-quick-and-harvey/

#AWS #Harvey #LegalTech #AgenticAI #MCP #ModelContextProtocol #AWSQuick #InHouseLegal #GenerativeAI #LegalAI
