---
title: Perplexity AI Releases Guardian 1 Decider, a Decision Model for Security Detection
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/16/perplexity-guardian-1-decider-security-detection-model/
evidence_grade: B
insights:
  validation: 批次篩查可處理紀錄，即時封鎖則需另行設定 使用方式包括 Decisions API、Batch API 或 OpenRouter。批次檔最多可包含
    50,000 個請求，完成目標為 24 小時，且沒有批次折扣。 端點側另有兩個採 Apache 2.0 授權的開源工具： - Numbat：對即時工具呼叫套用確定性規則，預設只發出警示；封鎖須逐條規則啟用。
    - Gleaner：將日誌行送至決策模型，保留政策選出的內容。 建議用自有紀錄比較偵測品質與成本 導入前，可使用同一批已標註的紀錄與相同安全政策，比較 Guardian
    1 Decider 和現有篩查方式。建議觀察不同機率門檻下的誤報、漏報，以及處理這批紀錄的實際成本；先以警示模式驗證，再評估是否需要封鎖。
  facts: 內部基準顯示領先，結果由 Perplexity 自報 在 Perplexity 的內部 SecDetect 基準中，共有 5,463 個案例、其中
    2,342 個為違規案例。以下為 Perplexity 自報的精確率與召回率曲線下面積（AUPRC）： | 模型 | AUPRC | |---|---:|
    | Guardian 1 Decider | 0.9229 | | Decider v1.3 | 0.8736 | | Jev 1.14 | 0.8164
    | 價格方面，報導列出的輸入費率為每 100 萬個 token 0.02 美元，輸出 token 免費。
  analysis: 政策常變動的團隊可考慮文字政策評分 若團隊需要依不同安全政策篩查代理紀錄，直接修改英文問題可能降低調整分類政策的門檻。代價是輸出只有機率，無法直接指出觸發判斷的原文位置，後續處理仍須考量如何使用這個分數。
  limitations: 內部測試與輸入單價不足以證明實際效益 SecDetect 成績來自廠商自報的內部基準，不能直接視為在所有環境中的偵測表現。素材也未提供完整測試設定、獨立驗證結果或實際使用情境下的總成本；輸入單價不等於部署後的整體費用。
title_zh: Perplexity 安全模型只評分、不產生文字
tldr: Guardian 1 Decider 以機率判斷安全政策，供工程師篩查代理工作階段。
evidence:
- claim: 架構方面，Guardian 1 Decider 以 Qwen4 的混合專家模型（mixture-of-experts）取代 Decider v1.3
    的 27B 稠密骨幹，並以一次前向傳遞（forward pass）評分完整輸入。部分層使用滑動視窗注意力（sliding-window attention）；報導指出，這讓延遲隨輸入長度增長得更平緩。
  excerpt: Perplexity replaced the dense 27B backbone of Decider v1.3 with a Qwen4
    mixture-of-experts model.
- claim: '| Guardian 1 Decider | 0.9229 |'
  excerpt: It scores 0.9229 AUPRC on SecDetect , against 0.8736 for Decider v1.3 and
    0.8164 for Jev 1.14.
- claim: '| Decider v1.3 | 0.8736 |'
  excerpt: It scores 0.9229 AUPRC on SecDetect , against 0.8736 for Decider v1.3 and
    0.8164 for Jev 1.14.
- claim: '| Jev 1.14 | 0.8164 |'
  excerpt: It scores 0.9229 AUPRC on SecDetect , against 0.8736 for Decider v1.3 and
    0.8164 for Jev 1.14.
- claim: 價格方面，報導列出的輸入費率為每 100 萬個 token 0.02 美元，輸出 token 免費。
  excerpt: ''
- claim: Perplexity 也表示，內部篩查促成 382 個不同的規則 pull request，其中 225 個獲工程師合併；警示量最高的規則在修正後一週，警示量下降
    90%。素材未提供該規則的原始警示數量。
  excerpt: Alert volume on the noisiest rule fell 90% in the week after its fix.
model: gpt-6.1-terra
generated_at: '2026-12-17T21:38:11.060327'
score: 92
---

📌 **Perplexity 安全模型只評分、不產生文字**

TL;DR：Guardian 1 Decider 以機率判斷安全政策，供工程師篩查代理工作階段。

🎣 安全審查不一定需要模型寫出一份報告。有時工程師只需要知道：這段紀錄符合某條風險政策的可能性有多高？

Perplexity 推出的 Guardian 1 Decider 正是採取這種做法。它接收紀錄與安全問題，回傳 0 到 1 之間的機率，但不產生文字說明。

🧩 **用英文政策提問，取代重新訓練分類器**

Guardian 1 Decider 是僅透過 API 使用的分類模型。開發者提供一份狀態資料，例如日誌、代理工作階段或工具呼叫，加上一個或多個以英文撰寫的安全問題，模型便為每個問題回傳機率。

這與針對固定政策重新訓練分類器的做法不同：政策變更時，可以修改問題句子，不必重新訓練。不過，模型不會解釋判斷理由，也不支援前代 Decider v1.3 的定位問題，因此無法回傳符合條件的文字片段。

架構方面，Guardian 1 Decider 以 Qwen4 的混合專家模型（mixture-of-experts）取代 Decider v1.3 的 27B 稠密骨幹，並以一次前向傳遞（forward pass）評分完整輸入。部分層使用滑動視窗注意力（sliding-window attention）；報導指出，這讓延遲隨輸入長度增長得更平緩。

🎯 **批次篩查可處理紀錄，即時封鎖則需另行設定**

使用方式包括 Decisions API、Batch API 或 OpenRouter。批次檔最多可包含 50,000 個請求，完成目標為 24 小時，且沒有批次折扣。

端點側另有兩個採 Apache 2.0 授權的開源工具：

- **Numbat**：對即時工具呼叫套用確定性規則，預設只發出警示；封鎖須逐條規則啟用。
- **Gleaner**：將日誌行送至決策模型，保留政策選出的內容。

📊 **內部基準顯示領先，結果由 Perplexity 自報**

在 Perplexity 的內部 SecDetect 基準中，共有 5,463 個案例、其中 2,342 個為違規案例。以下為 Perplexity 自報的精確率與召回率曲線下面積（AUPRC）：

| 模型 | AUPRC |
|---|---:|
| Guardian 1 Decider | 0.9229 |
| Decider v1.3 | 0.8736 |
| Jev 1.14 | 0.8164 |

價格方面，報導列出的輸入費率為每 100 萬個 token 0.02 美元，輸出 token 免費。

Perplexity 也表示，內部篩查促成 382 個不同的規則 pull request，其中 225 個獲工程師合併；警示量最高的規則在修正後一週，警示量下降 90%。素材未提供該規則的原始警示數量。

💡 **政策常變動的團隊可考慮文字政策評分**

若團隊需要依不同安全政策篩查代理紀錄，直接修改英文問題可能降低調整分類政策的門檻。代價是輸出只有機率，無法直接指出觸發判斷的原文位置，後續處理仍須考量如何使用這個分數。

⚠️ **內部測試與輸入單價不足以證明實際效益**

SecDetect 成績來自廠商自報的內部基準，不能直接視為在所有環境中的偵測表現。素材也未提供完整測試設定、獨立驗證結果或實際使用情境下的總成本；輸入單價不等於部署後的整體費用。

🎯 **建議用自有紀錄比較偵測品質與成本**

導入前，可使用同一批已標註的紀錄與相同安全政策，比較 Guardian 1 Decider 和現有篩查方式。建議觀察不同機率門檻下的誤報、漏報，以及處理這批紀錄的實際成本；先以警示模式驗證，再評估是否需要封鎖。

🔗 **來源**
- 標題：Perplexity AI Releases Guardian 1 Decider, a Decision Model for Security Detection
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/16/perplexity-guardian-1-decider-security-detection-model/

#Perplexity #Guardian1Decider #SecurityDetection #AI #Classification #AIAgents #MixtureOfExperts #SlidingWindowAttention #AUPRC #SecurityPolicies
