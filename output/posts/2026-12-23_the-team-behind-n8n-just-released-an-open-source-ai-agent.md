---
title: The Team Behind n8n Just Released an Open-Source AI Agent With Its Own Computer
source: KDnuggets
url: https://www.kdnuggets.com/the-team-behind-n8n-just-released-an-open-source-ai-agent-with-its-own-computer
evidence_grade: A
insights:
  validation: 桌面版可快速開始，也能自行託管 Nod 採 Apache 2.0 開源授權，可下載桌面應用程式、自行託管於伺服器，或從原始碼建置。桌面版支援
    Windows、macOS 和 Linux，其中 Linux 支援目前為預覽狀態。桌面應用程式會自動下載並準備運算環境；Windows 則需要 WSL 2
    來執行工作環境與瀏覽器。 報導以 GLM-5.4 示範設定： 1. 在 Z.ai 平臺產生 API 金鑰。 2. 啟動 Nod，依初始設定流程選擇 Z.ai。
    3. 輸入金鑰，將 GLM-5.4 選為主要模型，完成其餘設定。 Nod 也支援本機託管模型。文件建議選擇具備工具呼叫（tool calling）能力、情境視窗至少
    64,000 tokens 的模型。
  facts: 內部評測報告完成率與安全測試結果，但未提供比較基準 依報導，以下是 Nod 使用 GPT-6.1 Sol 進行的內部評測結果： | 指標 | 報告結果與條件
    | |---|---| | 任務完成率 | 678 次測試執行中為 98% | | 未授權動作 | 上述 678 次執行中觀察到零次 | | 記憶召回準確率
    | LongMemEval-S 測試為 93.2% | | 記憶注入測試 | 216 次 WhisperBench 測試中，零次成功 | 素材未提供任務組成、評分細節、比較基準或獨立驗證結果，也未說明這些數字在其他模型下是否成立。
  analysis: 自然語言降低流程設定需求，但選型仍有取捨 如果團隊需要處理跨網站與應用、且難以預先寫定步驟的任務，Nod 的瀏覽器與工具選擇能力值得評估；若已使用
    n8n，也可測試讓 Nod 協助操作既有工作流程。 取捨在於，代理會自行規劃與操作，團隊仍需審視授權範圍、模型資料傳送及任務成本。相較之下，素材只描述 n8n
    通常透過連接節點建立流程，沒有提供兩者在成本、可靠度或維護負擔上的對照數據。
  limitations: 模型選擇與測試情境限制了結論的外推 Nod 仍是研究預覽，報導也指出其可靠度部分取決於所選模型。內部測試的零次觀察結果，不代表所有網站、權限設定或任務下都沒有風險；記憶與技能在應用變動後的表現，也仍待實際驗證。
title_zh: n8n 團隊推出自帶電腦的代理
tldr: 開源代理 Nod 用自然語言操作應用，並可選擇本機或商用模型。
evidence:
- claim: '| 任務完成率 | 678 次測試執行中為 98% |'
  excerpt: 'In its internal evaluations , conducted using GPT-6.1 Sol, Nod achieved:
    98% task completion across 678 test runs Zero observed unauthorized actions across
    those runs 93.2% memory recall accuracy on LongMemEval-S Zero successful memory
    injections across 216 WhisperBench tests These results are promising, but Nod
    is still a research preview, and its reliability depends partly on the AI model
    you choose.'
- claim: '| 記憶召回準確率 | LongMemEval-S 測試為 93.2% |'
  excerpt: 'In its internal evaluations , conducted using GPT-6.1 Sol, Nod achieved:
    98% task completion across 678 test runs Zero observed unauthorized actions across
    those runs 93.2% memory recall accuracy on LongMemEval-S Zero successful memory
    injections across 216 WhisperBench tests These results are promising, but Nod
    is still a research preview, and its reliability depends partly on the AI model
    you choose.'
model: gpt-6.1-terra
generated_at: '2026-12-23T22:07:10.336901'
score: 94
---

📌 n8n 團隊推出自帶電腦的代理

TL;DR：開源代理 Nod 用自然語言操作應用，並可選擇本機或商用模型。

🎣 **不必先畫好工作流程，也能交辦跨應用任務**

如果 AI 助手有自己的瀏覽器與執行環境，是否就能把「查資料、整理結果、傳送摘要」交給它完成？

n8n 團隊推出的 Nod 嘗試回答這個問題：使用者描述目標，由代理規劃步驟、選擇工具並執行。不過，它目前仍是實驗性研究預覽，內部測試結果也不能直接等同於正式環境的可靠度。

🤔 **從連接節點，轉向用自然語言交辦任務**

Nod 是 n8n 旗下 n8n Labs 開發的獨立個人 AI 代理。與通常需要連接節點來建立自動化工作流程的 n8n 不同，Nod 接受自然語言指令，再規劃任務並選擇適當工具。

兩者也可以搭配使用：使用者可將現有 n8n 執行個體連接至 Nod，透過自然語言要求它建立、測試、修改或執行工作流程。使用 Nod 本身則不需要既有的 n8n 帳號或安裝環境。

🧩 **隔離工作環境結合瀏覽器與應用整合**

Nod 在自己的隔離 Linux 工作環境中執行任務，並配有 Chromium 瀏覽器。依報導描述，一次任務可能涉及以下步驟：

1. 接收使用者以自然語言描述的目標。
2. 規劃任務並選擇工具。
3. 視需求瀏覽網站、執行終端機指令、操作檔案或使用已連接的應用。
4. 完成資料分析、文件產生等工作。

瀏覽器讓 Nod 能與未提供 API 或模型情境協定（Model Context Protocol，MCP）伺服器的網站互動，包括瀏覽頁面、填寫表單、登入帳號及下載檔案。報導也提到，Nod 使用 Composio 整合多種應用，並可透過外部 MCP 伺服器、HTTP API 和命令列工具擴充能力。

🧩 **記憶與技能讓代理保留過往任務經驗**

Nod 可跨對話保留偏好、指示與例行事項；使用者能在設定中檢視、編輯或刪除記憶。

對於已完成的複雜任務，Nod 也能將步驟、遇到的問題及解決方式儲存為技能，供類似任務重複使用。報導指出，技能可在網站或應用改變時更新；但素材未提供技能更新的具體機制或可靠度數據。

此外，選用的主動協助功能可監看電子郵件與行事曆，準備資訊或草稿。使用者也能以自然語言排程例行任務；要讓排程和背景工作持續執行，託管 Nod 的電腦或伺服器必須保持運作。

🧩 **本機儲存與權限審核不代表資料不會送出**

Nod 的檔案、記憶與已儲存憑證存放在本機，但所選的 AI 供應商仍會收到完成任務所需的資訊。因此，模型供應方式是資料處理上需要考量的選擇。

報導描述了兩項保護機制：

- **Trust**：依照使用者指示與權限檢查擬執行的動作；超出授權範圍時要求核准。
- **Vault**：使用 AES-256 加密儲存網站憑證與付款資料，並可在不向語言模型暴露憑證原始值的情況下，將其輸入網站。

使用者也可透過 Usage 區段檢視動作、登入與支出紀錄。這些機制提供審核能力，但素材中的內部測試不足以證明所有情境都不會發生未授權操作。

🎯 **桌面版可快速開始，也能自行託管**

Nod 採 Apache 2.0 開源授權，可下載桌面應用程式、自行託管於伺服器，或從原始碼建置。桌面版支援 Windows、macOS 和 Linux，其中 Linux 支援目前為預覽狀態。桌面應用程式會自動下載並準備運算環境；Windows 則需要 WSL 2 來執行工作環境與瀏覽器。

報導以 GLM-5.4 示範設定：

1. 在 Z.ai 平臺產生 API 金鑰。
2. 啟動 Nod，依初始設定流程選擇 Z.ai。
3. 輸入金鑰，將 GLM-5.4 選為主要模型，完成其餘設定。

Nod 也支援本機託管模型。文件建議選擇具備工具呼叫（tool calling）能力、情境視窗至少 64,000 tokens 的模型。專案可免費試用，但若使用 API 模型，仍需考量相關支出；Nod 支援檢視任務成本，並為支援的 API 模型設定每月支出上限。

📊 **內部評測報告完成率與安全測試結果，但未提供比較基準**

依報導，以下是 Nod 使用 GPT-6.1 Sol 進行的內部評測結果：

| 指標 | 報告結果與條件 |
|---|---|
| 任務完成率 | 678 次測試執行中為 98% |
| 未授權動作 | 上述 678 次執行中觀察到零次 |
| 記憶召回準確率 | LongMemEval-S 測試為 93.2% |
| 記憶注入測試 | 216 次 WhisperBench 測試中，零次成功 |

素材未提供任務組成、評分細節、比較基準或獨立驗證結果，也未說明這些數字在其他模型下是否成立。

💡 **自然語言降低流程設定需求，但選型仍有取捨**

如果團隊需要處理跨網站與應用、且難以預先寫定步驟的任務，Nod 的瀏覽器與工具選擇能力值得評估；若已使用 n8n，也可測試讓 Nod 協助操作既有工作流程。

取捨在於，代理會自行規劃與操作，團隊仍需審視授權範圍、模型資料傳送及任務成本。相較之下，素材只描述 n8n 通常透過連接節點建立流程，沒有提供兩者在成本、可靠度或維護負擔上的對照數據。

⚠️ **模型選擇與測試情境限制了結論的外推**

Nod 仍是研究預覽，報導也指出其可靠度部分取決於所選模型。內部測試的零次觀察結果，不代表所有網站、權限設定或任務下都沒有風險；記憶與技能在應用變動後的表現，也仍待實際驗證。

🎯 **建議用相同任務比較，再決定是否擴大使用**

可先選一組低風險、結果容易檢查的重複任務，分別以 Nod 和既有處理方式執行。比較時應盡量固定任務內容、可用資料與完成標準，記錄完成率、人工修正次數、執行時間及模型支出；若任務涉及授權，也應逐項檢查實際動作是否符合預期。

🔗 **來源**
- 標題：The Team Behind n8n Just Released an Open-Source AI Agent With Its Own Computer
- 作者／機構：Abid Ali Awan／KDnuggets
- 連結：https://www.kdnuggets.com/the-team-behind-n8n-just-released-an-open-source-ai-agent-with-its-own-computer

#AIAgents #OpenSource #Nod #n8n #Automation #BrowserAutomation #MCP #LocalAI #ToolCalling #AgentSecurity
