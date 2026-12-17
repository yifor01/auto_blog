---
title: Advancing frontier cyber defense with Gemini Titanium
source: Google AI Blog
url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/
evidence_grade: B
insights:
  facts: Chrome 測試宣稱發現更多已驗證漏洞 Google 提供了數個不同情境的結果，測試條件與比較對象並不相同： - Chrome 漏洞研究：Chrome
    安全團隊使用自動化漏洞發現與修補代理 CodeMender，測試 Chromium 的多程序 C++ 程式碼庫。Google 表示，Titanium 發現的已驗證漏洞數量是同級競爭模型的
    5 倍，其中包含 140 個先前未知的漏洞；在修補方面，超過 97% 的案例中，其修補程式品質高於其他受測領先模型。 - 安全營運：Google Security
    Operations 團隊使用七項以真實客戶警報與模擬事件為基礎的基準測試。Titanium 在真實客戶警報與模擬根因分析上的準確率分別為 85.2% 與
    79.9%，執行速度比先前得分最高的模型快 2.
  analysis: 適合評估跨階段工作流，不宜只看單一分數 如果團隊已具備獲授權的安全測試流程，Titanium 值得評估的方向是：能否協助串接漏洞發現、利用驗證與修補，而不只是增加發現數量。不過，接入前仍需通過
    Beacon 審查；模型架構與整合成本也無法從現有素材判定。
  limitations: 現有結果尚不足以推論所有環境的效益 Chrome、SecOps 基準與早期研究測試涵蓋不同任務，不能直接視為一般企業環境的預期成果。素材也未提供獨立驗證結果，或足以重現各項比較的完整細節，因此仍需保留對實際效能與修補品質的判斷。
  validation: 建議在授權環境比較完整工作流程 建議符合資格的團隊選定隔離且獲授權的測試環境，以相同目標、時間預算與驗證標準，比較既有流程和使用 Titanium
    的流程。決策指標可包括已驗證漏洞數、根因判斷與修補結果的人工審查，以及完成所需時間；這是導入前建議，並非已執行的測試。
title_zh: Google 推出資安模型 Gemini Titanium
tldr: Gemini Titanium 聚焦端到端資安工作流，但僅開放審核通過的夥伴使用。
evidence:
- claim: '- Chrome 漏洞研究：Chrome 安全團隊使用自動化漏洞發現與修補代理 CodeMender，測試 Chromium 的多程序 C++
    程式碼庫。Google 表示，Titanium 發現的已驗證漏洞數量是同級競爭模型的 5 倍，其中包含 140 個先前未知的漏洞；在修補方面，超過 97%
    的案例中，其修補程式品質高於其他受測領先模型。'
  excerpt: ''
- claim: '- 安全營運：Google Security Operations 團隊使用七項以真實客戶警報與模擬事件為基礎的基準測試。Titanium 在真實客戶警報與模擬根因分析上的準確率分別為
    85.2% 與 79.9%，執行速度比先前得分最高的模型快 2.3 倍以上。'
  excerpt: Titanium achieved state-of-the-art accuracy on real customer alert benchmarks
    (85.2%) and simulated root-cause analysis (79.9%), running more than 2.3x faster
    than the prior top-scoring model.
- claim: '- 漏洞發現基準：Google 表示，Titanium 在 SEC-bench Pro 達到 92.2% pass@1。'
  excerpt: On SEC-bench Pro , Titanium sets a new standard, achieving a leading 92.2%
    pass@1 score.
model: gpt-6.1-terra
generated_at: '2026-12-17T21:33:56.580251'
score: 97
---

📌 Google 推出資安模型 Gemini Titanium

TL;DR：Gemini Titanium 聚焦端到端資安工作流，但僅開放審核通過的夥伴使用。

🎣 找到漏洞只是第一步：安全團隊還得判斷能否利用、追查根因，並產生修補程式。Google 宣稱，新推出的 Gemini Titanium 能涵蓋這些工作，但模型能力與實際導入條件需要分開看。

🧩 **從漏洞發現延伸到修補與安全營運**

Google 將 Gemini Titanium 定位為資安專用模型，而非僅提供單一漏洞掃描功能。其設計涵蓋七項能力：漏洞發現、漏洞利用、滲透測試、修補、複雜惡意程式逆向工程、安全營運協作，以及 AI 紅隊測試。

與通用模型的差異，依 Google 的描述，在於 Titanium 專為高難度、端到端的安全測試工作流設計。相較之下，Fairwind Program 的核心層級提供配置防護措施的 Gemini 模型，支援較廣泛的防禦工作流，以及基本的滲透測試與紅隊工作。

至於技術做法，Google 表示 Titanium 結合高品質安全資料、既有安全研究經驗與資安訓練創新；素材未揭露模型架構、資料內容或具體訓練方法，因此無法進一步比較其技術實作。

🤔 **模型能力搭配更嚴格的存取審核**

Titanium 透過 Fairwind Beacon 開放給核准夥伴。這是 Fairwind Program 新增的層級，針對關鍵基礎設施防禦與專業安全測試設計，採用更嚴格的資格審查與防護措施。

申請對象限於符合額外審查標準的關鍵基礎設施營運者、盟國政府，以及獲授權的紅隊與安全研究服務提供者。換言之，評估導入時不只要考慮模型能力，也必須確認組織是否符合存取條件。

📊 **Chrome 測試宣稱發現更多已驗證漏洞**

Google 提供了數個不同情境的結果，測試條件與比較對象並不相同：

- **Chrome 漏洞研究**：Chrome 安全團隊使用自動化漏洞發現與修補代理 CodeMender，測試 Chromium 的多程序 C++ 程式碼庫。Google 表示，Titanium 發現的已驗證漏洞數量是同級競爭模型的 5 倍，其中包含 140 個先前未知的漏洞；在修補方面，超過 97% 的案例中，其修補程式品質高於其他受測領先模型。
- **安全營運**：Google Security Operations 團隊使用七項以真實客戶警報與模擬事件為基礎的基準測試。Titanium 在真實客戶警報與模擬根因分析上的準確率分別為 85.2% 與 79.9%，執行速度比先前得分最高的模型快 2.3 倍以上。
- **漏洞發現基準**：Google 表示，Titanium 在 SEC-bench Pro 達到 92.2% pass@1。
- **早期研究測試**：五位安全研究者及研究團隊獲得 48 小時測試時間，使用 Titanium 發現並回報超過 100 個零時差漏洞；Google 表示，這些發現正依負責任揭露程序處理。

以上數據皆由 Google 提供；素材未交代完整測試方法、所有比較模型名稱或詳細評分標準。

💡 **適合評估跨階段工作流，不宜只看單一分數**

如果團隊已具備獲授權的安全測試流程，Titanium 值得評估的方向是：能否協助串接漏洞發現、利用驗證與修補，而不只是增加發現數量。不過，接入前仍需通過 Beacon 審查；模型架構與整合成本也無法從現有素材判定。

⚠️ **現有結果尚不足以推論所有環境的效益**

Chrome、SecOps 基準與早期研究測試涵蓋不同任務，不能直接視為一般企業環境的預期成果。素材也未提供獨立驗證結果，或足以重現各項比較的完整細節，因此仍需保留對實際效能與修補品質的判斷。

🎯 **建議在授權環境比較完整工作流程**

建議符合資格的團隊選定隔離且獲授權的測試環境，以相同目標、時間預算與驗證標準，比較既有流程和使用 Titanium 的流程。決策指標可包括已驗證漏洞數、根因判斷與修補結果的人工審查，以及完成所需時間；這是導入前建議，並非已執行的測試。

🔗 **來源**
- 標題：Advancing frontier cyber defense with Gemini Titanium
- 作者／機構：Raluca Ada Popa／Google
- 連結：https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/

#GeminiTitanium #Cybersecurity #AIDefense #VulnerabilityDiscovery #PenetrationTesting #SecurityOperations #AutomatedPatching #RedTeaming #FairwindBeacon #GoogleDeepMind
