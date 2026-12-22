---
title: 'Anthropic''s Endgame: AI Guardrails Enforced by Law, Verified by Cryptography'
source: Hacker News
url: https://danclark.org/blog/anthropic-verified-ai-guardrails
evidence_grade: B
insights:
  facts: 文中列出證明速度提升，但未提供完整測試設定 文章將 FlashProve 的 2026 年 11 月與 12 月版本列為比較，以下是文中數據： |
    指標 | 11 月 | 12 月 | |---|---:|---:| | 每張 H100 GPU 的證明速度 | 每秒 110 個 token | 每秒 3,680
    個 token | | 驗證 1,000 個 token 所需時間 | 21 秒 | 0.3–0.6 秒 | | 最長上下文 | 約 1K token |
    最多 256K token | | 隱藏模型架構 | 否 | 是 | | 證明安全檢查已執行 | 否 | 是 | 素材未提供完整測試設定，也未提及獨立重現結果，因此不宜直接推論其他工作負載的效能。
  analysis: 適合驗證可明確定義的流程事實 如果團隊需要向外部證明某項檢查確實執行，同時保護模型機密，這類方法可能有助於減少對口頭或書面聲明的依賴。代價則是必須產生與驗證證明；文章指出，長時間的代理式工作階段（agent
    sessions）仍然昂貴。
  limitations: 檢查有執行，不代表檢查有效 證明無法直接保證模型已對齊、個別回答安全，或公司沒有在其他地方執行另一個模型。文章也指出，目前尚無獨立安全稽核。
    至於證明已部署模型通過哪些測試、訓練過程的部分內容，以及追蹤運算資源等用途，文中將它們列為未來研究方向，而非現有功能。
  validation: 建議先比較單一檢查的驗證成本 若能取得適用工具，建議先選一項明確定義的安全檢查，比較有無證明流程時的結果與成本。控制模型、輸入和檢查條件，記錄證明產生時間、驗證時間與資源需求，再評估是否符合團隊需求；這是建議，並非素材中已完成的測試。
title_zh: Anthropic 用密碼學驗證 AI 防護
tldr: FlashProve 嘗試用密碼學證明防護檢查已執行，但不能證明模型安全。
evidence:
- claim: '| 驗證 1,000 個 token 所需時間 | 21 秒 | 0.3–0.6 秒 |'
  excerpt: November 2026 December 2026 Proving speed per H100 GPU 110 tokens/sec 3,680
    tokens/sec Time to verify 1,000 tokens 21 seconds 0.3–0.6 seconds Longest context
    ~1K tokens Up to 256K tokens Hides the model's architecture No Yes Proves safety
    checks ran No Yes That's roughly a month.
- claim: '| 最長上下文 | 約 1K token | 最多 256K token |'
  excerpt: November 2026 December 2026 Proving speed per H100 GPU 110 tokens/sec 3,680
    tokens/sec Time to verify 1,000 tokens 21 seconds 0.3–0.6 seconds Longest context
    ~1K tokens Up to 256K tokens Hides the model's architecture No Yes Proves safety
    checks ran No Yes That's roughly a month.
model: gpt-6.1-terra
generated_at: '2026-12-21T23:58:52.718312'
score: 79
---

📌 Anthropic 用密碼學驗證 AI 防護

TL;DR：FlashProve 嘗試用密碼學證明防護檢查已執行，但不能證明模型安全。

🎣 一家公司宣稱模型通過安全流程，監管者該如何查證，又不必取得模型機密？

Dan Clark 的文章將 Anthropic 近期的安全研究、外部稽核與政策倡議串在一起，提出一個觀察：未來 AI 治理可能結合**法律要求、外部評估與密碼學驗證**。不過，這是作者對多項公告的解讀，不等於已有法律要求使用 FlashProve。

🧩 **證明檢查已執行，不必公開模型機密**

文章指出，FlashProve 使用零知識證明（zero-knowledge proof），讓公司在隱藏模型權重與架構的同時，證明正在執行的是所宣稱的模型。根據文中對 12 月更新的描述，它也能證明要求的安全檢查已經執行。

這與依賴公司自行說明流程的做法不同：驗證者可以檢查特定證明，而不只是接受公司的陳述。不過，素材沒有交代證明如何產生、涵蓋哪些安全檢查，或驗證者的完整操作流程。

🤔 **技術證明與外部稽核處理不同問題**

文章描述的治理構想不只靠密碼學。Anthropic 執行長 Dario Amodei 也呼籲對前沿 AI 實驗室進行強制風險評估、獨立測試，並讓外部評估人員進駐。

兩者的作用不同：FlashProve 著重證明特定執行事實；外部評估與法律則涉及誰來檢查、檢查什麼，以及如何要求業者遵守。文章作者推測 Anthropic 可能推動可由技術手段驗證的安全規範，但也表示找不到要求使用 FlashProve 或類似工具的完整聯邦法案。

📊 **文中列出證明速度提升，但未提供完整測試設定**

文章將 FlashProve 的 2026 年 11 月與 12 月版本列為比較，以下是文中數據：

| 指標 | 11 月 | 12 月 |
|---|---:|---:|
| 每張 H100 GPU 的證明速度 | 每秒 110 個 token | 每秒 3,680 個 token |
| 驗證 1,000 個 token 所需時間 | 21 秒 | 0.3–0.6 秒 |
| 最長上下文 | 約 1K token | 最多 256K token |
| 隱藏模型架構 | 否 | 是 |
| 證明安全檢查已執行 | 否 | 是 |

素材未提供完整測試設定，也未提及獨立重現結果，因此不宜直接推論其他工作負載的效能。

💡 **適合驗證可明確定義的流程事實**

如果團隊需要向外部證明某項檢查確實執行，同時保護模型機密，這類方法可能有助於減少對口頭或書面聲明的依賴。代價則是必須產生與驗證證明；文章指出，長時間的代理式工作階段（agent sessions）仍然昂貴。

⚠️ **檢查有執行，不代表檢查有效**

證明無法直接保證模型已對齊、個別回答安全，或公司沒有在其他地方執行另一個模型。文章也指出，目前尚無獨立安全稽核。

至於證明已部署模型通過哪些測試、訓練過程的部分內容，以及追蹤運算資源等用途，文中將它們列為未來研究方向，而非現有功能。

🎯 **建議先比較單一檢查的驗證成本**

若能取得適用工具，建議先選一項明確定義的安全檢查，比較有無證明流程時的結果與成本。控制模型、輸入和檢查條件，記錄證明產生時間、驗證時間與資源需求，再評估是否符合團隊需求；這是建議，並非素材中已完成的測試。

🔗 **來源**
- 標題：Anthropic's Endgame: AI Guardrails Enforced by Law, Verified by Cryptography
- 作者／機構：Dan Clark
- 連結：https://danclark.org/blog/anthropic-verified-ai-guardrails

#Anthropic #AISafety #FlashProve #ZeroKnowledgeProof #Cryptography #AIGovernance #AIAuditing #ModelVerification #FrontierAI #AIRegulation
