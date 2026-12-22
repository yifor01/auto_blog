---
title: Bringing real-time security oversight to AI agents
source: Google DeepMind
url: https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/
evidence_grade: A
insights:
  facts: 不同測試均降低攻擊成功，基準不能混為一談 以下是 Google DeepMind 提供的結果；各列測試條件與比較對象不同，不能直接視為同一項效能指標：
    | 測試條件 | 比較基準 | 來源宣稱的結果 | |---|---|---| | 對抗代理使用外部開源攻擊框架，直接針對系統 | 純 AI 監督器 | 攻擊通過頻率低
    4 倍 | | Gray Swan AI 對使用 Gemini 3.8 Flash 的代理進行評估 | 僅使用既有防護措施 | 加入安全監督後，成功的提示注入攻擊減少近
    3 倍 | | 協同 AI 代理產生間接提示注入的自動化紅隊測試 | 素材未具體說明比較基準 | 針對代理的成功攻擊減半 | | Google 內部正式環境工作流程
    | 素材未提供比較基準 | 近 99% 的動作未受打斷 |
  analysis: 混合設計取捨的是彈性、控制與工作流順暢度 若團隊的代理會讀取外部內容，又具備執行指令或存取檔案的權限，執行前監督可作為多層防禦的一個評估方向。相較完全依賴單一
    AI 監督器，這項設計把多數決策放在程式碼中，同時保留 AI 處理特定判斷的彈性。 代價則是，高風險操作可能需要人工核准，或被直接停止。素材顯示 Google
    內部近 99% 的動作未受打斷，但個別團隊的實際中斷情況仍取決於其工作流程與使用條件，不能直接套用該比例。
  limitations: 目前結果不足以推論所有代理都同樣受保護 這是 Google DeepMind 的早期評估。素材未完整列出測試任務、攻擊數量、誤判情況或各項檢查的個別貢獻，因此無法判斷哪些機制對各項結果影響最大，也不能推論它能阻擋所有提示注入。
    Google 表示，此機制正初步推出至 Google Antigravity 的 Auto mode，先涵蓋執行指令及存取網路連結等關鍵動作；Gemini
    app 的程式碼執行也開始導入。不同產品的導入範圍不宜視為完全相同。
  validation: 建議以相同任務比較防護效果與中斷成本 導入前可在受控環境中，使用相同代理、權限與多步驟任務，比較既有防護和加入監督後的表現。建議同時記錄提示注入成功次數、正常動作被中斷的次數，以及需要人工核准的情況，再依任務風險判斷是否值得導入。這是建議的驗證方式，並非素材所述的已完成測試。
title_zh: Google DeepMind 用混合防線監督 AI 代理
tldr: 執行前結合規則與 AI 判斷，降低代理遭提示注入的風險。
evidence:
- claim: '| 對抗代理使用外部開源攻擊框架，直接針對系統 | 純 AI 監督器 | 攻擊通過頻率低 4 倍 |'
  excerpt: 'Key results Across live deployment, adversarial testing, and third-party
    evaluations, the security oversight agent cuts successful attacks while keeping
    workflows moving: 4x fewer attacks than a purely AI-based monitor: When an adversarial
    agent targeted the system directly using an external open-source attack framework,
    attacks went through 4x less often than with a purely AI-based monitor.'
- claim: '| Gray Swan AI 對使用 Gemini 3.8 Flash 的代理進行評估 | 僅使用既有防護措施 | 加入安全監督後，成功的提示注入攻擊減少近
    3 倍 |'
  excerpt: 'Nearly 3x fewer attacks in third-party testing: In Gray Swan AI evaluations
    on an agent using Gemini 3.8 Flash, pairing it with existing safeguards cut successful
    prompt injection attacks by nearly 3x compared to those safeguards alone.'
- claim: '| Google 內部正式環境工作流程 | 素材未提供比較基準 | 近 99% 的動作未受打斷 |'
  excerpt: 'Low interruption in live workflows: While helping catch attacks, the system
    lets nearly 99% of actions across Google’s live internal workflows pass without
    interruption.'
- claim: 代價則是，高風險操作可能需要人工核准，或被直接停止。素材顯示 Google 內部近 99% 的動作未受打斷，但個別團隊的實際中斷情況仍取決於其工作流程與使用條件，不能直接套用該比例。
  excerpt: 'Low interruption in live workflows: While helping catch attacks, the system
    lets nearly 99% of actions across Google’s live internal workflows pass without
    interruption.'
model: gpt-6.1-terra
generated_at: '2026-12-22T22:33:18.368986'
pinned: true
---

📌 Google DeepMind 用混合防線監督 AI 代理

TL;DR：執行前結合規則與 AI 判斷，降低代理遭提示注入的風險。

🎣 AI 代理讀取網頁或程式碼庫後，不只會回答問題，還可能執行指令、操作檔案。當惡意指令藏在這些內容中，代理就可能誤用自己的權限。

Google DeepMind 提出的安全監督代理，不只檢查提示與輸出，而是在自主代理採取行動前進行監督。這是既有多層防禦中的一層，並非取代其他安全措施。

🤔 **攻擊者利用的是代理的行動權限**

間接提示注入（indirect prompt injection）可將惡意指令藏在網頁、文件或程式碼庫等代理會接觸的內容中，誘使代理外洩資料或執行未授權程式碼。

素材指出，固定規則能處理定義明確的風險，卻難以涵蓋開放式任務；單獨使用 AI 監督器雖有較靈活的推理能力，也可能在長任務中失去上下文，或受到隱藏指令誤導。

🧩 **多數決策由程式碼處理，AI 按需介入**

Google DeepMind 將這個設計稱為混合式執行期間防禦（hybrid execution-time defense）。它不把端到端安全判斷全交給單一 AI 監督器，而是讓多數決策由程式碼處理，需要時才使用 AI 完成特定判斷任務。

根據素材，監督機制還包括：

- 視需要呼叫持續更新的 Google 工具，例如 Open Source Insights，協助阻擋已知惡意程式碼執行。
- 追蹤同一工作階段內檔案與資料的來源，協助識別跨多步驟的攻擊。
- 協助防範誤刪專案檔案或執行難以復原的指令。

一般操作設計為不打斷地通過；偵測到威脅時則設計為自動阻擋。將資料送往不熟悉的網站、刪除未儲存的工作等高風險動作，則設計為暫停等待核準或直接停止。

📊 **不同測試均降低攻擊成功，基準不能混為一談**

以下是 Google DeepMind 提供的結果；各列測試條件與比較對象不同，不能直接視為同一項效能指標：

| 測試條件 | 比較基準 | 來源宣稱的結果 |
|---|---|---|
| 對抗代理使用外部開源攻擊框架，直接針對系統 | 純 AI 監督器 | 攻擊通過頻率低 4 倍 |
| Gray Swan AI 對使用 Gemini 3.8 Flash 的代理進行評估 | 僅使用既有防護措施 | 加入安全監督後，成功的提示注入攻擊減少近 3 倍 |
| 協同 AI 代理產生間接提示注入的自動化紅隊測試 | 素材未具體說明比較基準 | 針對代理的成功攻擊減半 |
| Google 內部正式環境工作流程 | 素材未提供比較基準 | 近 99% 的動作未受打斷 |

Google DeepMind 表示，該系統已保護 Google 內部數以千萬計的實際開發者動作。摘要未提供各攻擊測試的樣本數、絕對成功率或完整設定；內部工作流程的低打斷率，也不能直接當成攻擊偵測率。

💡 **混合設計取捨的是彈性、控制與工作流順暢度**

若團隊的代理會讀取外部內容，又具備執行指令或存取檔案的權限，執行前監督可作為多層防禦的一個評估方向。相較完全依賴單一 AI 監督器，這項設計把多數決策放在程式碼中，同時保留 AI 處理特定判斷的彈性。

代價則是，高風險操作可能需要人工核准，或被直接停止。素材顯示 Google 內部近 99% 的動作未受打斷，但個別團隊的實際中斷情況仍取決於其工作流程與使用條件，不能直接套用該比例。

⚠️ **目前結果不足以推論所有代理都同樣受保護**

這是 Google DeepMind 的早期評估。素材未完整列出測試任務、攻擊數量、誤判情況或各項檢查的個別貢獻，因此無法判斷哪些機制對各項結果影響最大，也不能推論它能阻擋所有提示注入。

Google 表示，此機制正初步推出至 Google Antigravity 的 Auto mode，先涵蓋執行指令及存取網路連結等關鍵動作；Gemini app 的程式碼執行也開始導入。不同產品的導入範圍不宜視為完全相同。

🎯 **建議以相同任務比較防護效果與中斷成本**

導入前可在受控環境中，使用相同代理、權限與多步驟任務，比較既有防護和加入監督後的表現。建議同時記錄提示注入成功次數、正常動作被中斷的次數，以及需要人工核准的情況，再依任務風險判斷是否值得導入。這是建議的驗證方式，並非素材所述的已完成測試。

🔗 **來源**
- 標題：Bringing real-time security oversight to AI agents
- 作者／機構：Pushmeet Kohli、Raluca Ada Popa／Google DeepMind
- 連結：https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/

#AIAgents #AgentSecurity #PromptInjection #GoogleDeepMind #DefenseInDepth #SecurityMonitoring #AIGovernance #RedTeaming #AISafety #AutonomousAgents
