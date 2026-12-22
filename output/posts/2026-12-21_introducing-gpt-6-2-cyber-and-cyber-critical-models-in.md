---
title: Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak
source: OpenAI Blog
url: https://openai.com/index/introducing-gpt-6-2-cyber
evidence_grade: B
insights:
  facts: 已知漏洞基準中，GPT‑6.2 Cyber 達成率為 82.7% 依 OpenAI 提供的結果，ExploitBench Plus 測試模型能否利用已知漏洞，在
    Chrome renderer 中達成任意程式碼執行： - GPT‑6.2 Cyber：82.7% 的案例達成目標。 - Gemini Titanium：63.5%。
    - Mythos 5.2：36.5%。 另一項 RemoteExploitBench 在受控環境中測試已知漏洞的利用能力。OpenAI 表示，在最高推理強度設定下，GPT‑6.2
    Cyber 完成 100% 的任務，GPT‑6.3 Astra 則為 0%。摘要未提供任務數量，也未說明各次失敗的原因。
  analysis: 二進位分析對缺少原始碼的團隊可能有價值 如果團隊需要檢查已編譯軟體或韌體，直接分析二進位檔的能力可能有助於擴大安全檢查範圍。相較之下，能取得原始碼的團隊，仍需依自身流程評估這項能力是否帶來額外價值；素材沒有提供導入成本或節省工時的數據。
  limitations: 基準分數不能直接代表修補品質 ExploitBench Plus 衡量的是已知漏洞的利用能力，不是修補品質。OpenAI 雖分享了漏洞發現與修補案例，並表示正與維護者合作修正，但摘要沒有提供完整案例數、修補成功率或獨立驗證結果。
  validation: 建議先用授權案例比較修補結果 有權存取模型的團隊，可先挑選具明確授權的內部測試案例，比較既有流程與模型輔助流程。建議保持測試範圍與驗收條件一致，評估修補是否通過功能測試，以及安全問題是否仍可重現。
title_zh: OpenAI 資安模型直修二進位
tldr: GPT‑6.2 Cyber 主打漏洞發現與修補，包含無原始碼時的二進位分析。
evidence:
- claim: 📊 已知漏洞基準中，GPT‑6.2 Cyber 達成率為 82.7%
  excerpt: On ExploitBench Plus ⁠ (opens in a new window) , GPT‑6.2 Cyber achieved
    arbitrary code execution in 82.7% of cases, compared with 63.5% for Gemini Titanium
    and 36.5% for Mythos 5.2, while using more than 5x fewer output tokens than the
    Gemini model.
- claim: '- GPT‑6.2 Cyber：82.7% 的案例達成目標。'
  excerpt: On ExploitBench Plus ⁠ (opens in a new window) , GPT‑6.2 Cyber achieved
    arbitrary code execution in 82.7% of cases, compared with 63.5% for Gemini Titanium
    and 36.5% for Mythos 5.2, while using more than 5x fewer output tokens than the
    Gemini model.
- claim: '- Gemini Titanium：63.5%。'
  excerpt: On ExploitBench Plus ⁠ (opens in a new window) , GPT‑6.2 Cyber achieved
    arbitrary code execution in 82.7% of cases, compared with 63.5% for Gemini Titanium
    and 36.5% for Mythos 5.2, while using more than 5x fewer output tokens than the
    Gemini model.
- claim: '- Mythos 5.2：36.5%。'
  excerpt: On ExploitBench Plus ⁠ (opens in a new window) , GPT‑6.2 Cyber achieved
    arbitrary code execution in 82.7% of cases, compared with 63.5% for Gemini Titanium
    and 36.5% for Mythos 5.2, while using more than 5x fewer output tokens than the
    Gemini model.
- claim: 另一項 RemoteExploitBench 在受控環境中測試已知漏洞的利用能力。OpenAI 表示，在最高推理強度設定下，GPT‑6.2 Cyber
    完成 100% 的任務，GPT‑6.3 Astra 則為 0%。摘要未提供任務數量，也未說明各次失敗的原因。
  excerpt: At maximum reasoning effort, GPT‑6.2 Cyber completed 100% of tasks, compared
    with 0% for GPT‑6.3 Astra.
model: gpt-6.1-terra
generated_at: '2026-12-21T23:48:54.336961'
pinned: true
---

📌 OpenAI 資安模型直修二進位

TL;DR：GPT‑6.2 Cyber 主打漏洞發現與修補，包含無原始碼時的二進位分析。

🎣 **沒有原始碼，也能修補漏洞？**

OpenAI 宣稱，新模型不只協助找出漏洞，還能直接修補編譯後的軟體，並測試修補結果。不過，這些能力能否穩定用於不同產品，仍需要更多公開證據。

🧩 **從漏洞發現到修補，模型會檢查自己的修補**

OpenAI 將 GPT‑6.2 Cyber 定位為資安專用模型，處理漏洞發現、修補相關錯誤，以及測試自身修補是否仍有弱點。官方表示，部分內部調查只給模型高層次目標或威脅模型描述，模型也可能沒有原始碼或可用的開發環境。

與需要原始碼的分析方式不同，OpenAI 指出 GPT‑6.2 Cyber 能分析已編譯軟體與韌體、直接修補二進位檔，並在實體裝置或自行建立的模擬器中測試修補。摘要未說明實際分析流程或模型架構，因此無法進一步判斷這些能力如何實作。

🤔 **專用模型與通用模型的授權範圍不同**

OpenAI 表示，GPT‑6.2 Cyber 專為協助授權的攻擊性安全測試設計；通用模型 GPT‑6.3 Astra 雖然也能處理漏洞修補，但仍限制部分攻擊性資安任務。

存取方面，GPT‑6.2 Cyber 提供給部分 Daybreak Red 客戶，也可透過 Amazon Bedrock 使用；所有 Daybreak Red 客戶則可使用對資安任務較少拒答的 GPT‑6.3 Astra。OpenAI 也正邀請更多個人與企業測試 Daybreak Blue 提供的模型。

📊 **已知漏洞基準中，GPT‑6.2 Cyber 達成率為 82.7%**

依 OpenAI 提供的結果，ExploitBench Plus 測試模型能否利用已知漏洞，在 Chrome renderer 中達成任意程式碼執行：

- GPT‑6.2 Cyber：82.7% 的案例達成目標。
- Gemini Titanium：63.5%。
- Mythos 5.2：36.5%。

另一項 RemoteExploitBench 在受控環境中測試已知漏洞的利用能力。OpenAI 表示，在最高推理強度設定下，GPT‑6.2 Cyber 完成 100% 的任務，GPT‑6.3 Astra 則為 0%。摘要未提供任務數量，也未說明各次失敗的原因。

💡 **二進位分析對缺少原始碼的團隊可能有價值**

如果團隊需要檢查已編譯軟體或韌體，直接分析二進位檔的能力可能有助於擴大安全檢查範圍。相較之下，能取得原始碼的團隊，仍需依自身流程評估這項能力是否帶來額外價值；素材沒有提供導入成本或節省工時的數據。

⚠️ **基準分數不能直接代表修補品質**

ExploitBench Plus 衡量的是已知漏洞的利用能力，不是修補品質。OpenAI 雖分享了漏洞發現與修補案例，並表示正與維護者合作修正，但摘要沒有提供完整案例數、修補成功率或獨立驗證結果。

🎯 **建議先用授權案例比較修補結果**

有權存取模型的團隊，可先挑選具明確授權的內部測試案例，比較既有流程與模型輔助流程。建議保持測試範圍與驗收條件一致，評估修補是否通過功能測試，以及安全問題是否仍可重現。

🔗 **來源**
- 標題：Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak
- 作者／機構：OpenAI
- 連結：https://openai.com/index/introducing-gpt-6-2-cyber

#OpenAI #Cybersecurity #GPT62Cyber #Daybreak #BinaryAnalysis #FirmwareSecurity #VulnerabilityResearch #SecurityPatching #SecurityTesting #AIModels
