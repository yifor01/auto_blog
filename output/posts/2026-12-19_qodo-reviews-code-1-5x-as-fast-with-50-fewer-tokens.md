---
title: Qodo reviews code 1.5x as fast with 50% fewer tokens
source: OpenAI Blog
url: https://openai.com/business/customer-stories/qodo
evidence_grade: B
insights:
  facts: Qodo 基準測試中，GPT-5.6 每次審查少用約一半 token OpenAI 引述 Qodo 表示，在 Qodo 的審查基準測試中： - GPT-5.6
    對比 GPT-5.5：每次審查的 token 用量減少約 50%，審查速度為 1.5 倍，精確率也有所提升。 - GPT-6 Sol 對比 GPT-5.6
    Sol：使用者採取行動的 bug 發現項目佔比，相對增加約 20%。 - Qodo 測試中，GPT-6 Sol 在找出 bug 與規則違規方面的召回率最高；GPT-6
    Luna 的精確率最高、成本最低。 Qodo 表示，其評估使用含已驗證 bug 與規則違規的真實情境拉取請求，檢查發現結果是否同時指出問題與位置，並記錄延遲和成本。素材未提供基準測試規模、精確率與召回率的具體數值。
  analysis: 模型速度之外，脈絡與驗證也是審查流程的一部分 相較於只看單次程式碼變更，Qodo 的做法是讓代理查詢周邊系統與工程歷史，再以判定層篩選結果。若團隊的規則、測試與歷史資料可供工具取得，這種流程可能有助於代理理解變更背景；代價是團隊需要考量脈絡存取、審查延遲與模型成本。
  limitations: 客戶案例數據不等於通用表現 上述結果由 OpenAI 案例引述 Qodo 的測試與觀察，素材未提供測試資料組成或完整評估設定。使用者對發現項目採取行動的佔比，也不等同於已證實的
    bug 偵測正確率，不能直接推論其他團隊會得到相同改善。
  validation: 建議用團隊自己的變更建立比較 導入前可先選取一批已有確認結果的拉取請求，在相同審查範圍與可用脈絡下比較模型或審查流程。建議同時記錄精確率、召回率、每次審查延遲與成本，再評估速度提升是否符合團隊的品質需求。
title_zh: OpenAI：Qodo 加速程式碼審查
tldr: Qodo 結合模型與組織脈絡，試圖讓程式碼審查兼顧速度與品質。
evidence:
- claim: '- GPT-5.6 對比 GPT-5.5：每次審查的 token 用量減少約 50%，審查速度為 1.5 倍，精確率也有所提升。'
  excerpt: December 18, 2026 Startup Qodo reviews code 1.5x as fast with 50% fewer
    tokens GPT‑5.6 speeds up reviews and cuts token use compared with GPT‑5.5, while
    GPT‑6 raises the share of bug findings users act on by 20%.
- claim: '- GPT-6 Sol 對比 GPT-5.6 Sol：使用者採取行動的 bug 發現項目佔比，相對增加約 20%。'
  excerpt: December 18, 2026 Startup Qodo reviews code 1.5x as fast with 50% fewer
    tokens GPT‑5.6 speeds up reviews and cuts token use compared with GPT‑5.5, while
    GPT‑6 raises the share of bug findings users act on by 20%.
model: gpt-6.1-terra
generated_at: '2026-12-19T20:23:22.623567'
pinned: true
---

📌 OpenAI：Qodo 加速程式碼審查

TL;DR：Qodo 結合模型與組織脈絡，試圖讓程式碼審查兼顧速度與品質。

程式碼生成越快，審查流程就越可能成為瓶頸。但審查不只是檢查修改本身：變更是否符合團隊標準、影響哪些相依程式碼，也需要脈絡。

OpenAI 的客戶案例介紹 Qodo 如何結合多代理架構、程式碼庫脈絡與模型評估，處理企業程式碼審查。

🧩 **先判斷變更風險，再交給專責代理**

Qodo 結合 GPT-5.6、GPT-6 模型、多代理（multi-agent）架構與 Context Engine。其審查流程大致如下：

1. 評估變更的範圍與風險，分派給負責蒐集脈絡、偵測問題、安全分析、驗證需求及檢查標準遵循的專責代理。
2. 代理透過受控的唯讀工具，查詢程式碼、相依關係、測試、拉取請求（pull request）歷史、規格、工作票券及工程決策。
3. 代理各自調查後，由判定層驗證結果，過濾重複、低信心或低價值的評論。
4. 在結果交給開發者前，驗證檔案路徑、程式碼行號與佐證資料。

Qodo 表示，它會依變更調整模型與推理程度，讓小型變更維持速度，高風險變更獲得更深入的審查。

🧩 **審查能力也能放進 Codex 工作階段**

Qodo for Codex 外掛將組織脈絡、程式碼庫標準與獨立審查工具帶入 Codex。撰寫程式碼前，Codex 可以查詢任務相關規則與歷史；Qodo 也能先審查 Codex 提出的計畫。

實作完成後，Qodo 可審查本機變更並回傳發現。此外，PR Resolver 可將拉取請求中的審查意見帶回 Codex，供代理調查、修正並執行相關測試。

📊 **Qodo 基準測試中，GPT-5.6 每次審查少用約一半 token**

OpenAI 引述 Qodo 表示，在 Qodo 的審查基準測試中：

- **GPT-5.6 對比 GPT-5.5**：每次審查的 token 用量減少約 50%，審查速度為 1.5 倍，精確率也有所提升。
- **GPT-6 Sol 對比 GPT-5.6 Sol**：使用者採取行動的 bug 發現項目佔比，相對增加約 20%。
- Qodo 測試中，GPT-6 Sol 在找出 bug 與規則違規方面的召回率最高；GPT-6 Luna 的精確率最高、成本最低。

Qodo 表示，其評估使用含已驗證 bug 與規則違規的真實情境拉取請求，檢查發現結果是否同時指出問題與位置，並記錄延遲和成本。素材未提供基準測試規模、精確率與召回率的具體數值。

💡 **模型速度之外，脈絡與驗證也是審查流程的一部分**

相較於只看單次程式碼變更，Qodo 的做法是讓代理查詢周邊系統與工程歷史，再以判定層篩選結果。若團隊的規則、測試與歷史資料可供工具取得，這種流程可能有助於代理理解變更背景；代價是團隊需要考量脈絡存取、審查延遲與模型成本。

⚠️ **客戶案例數據不等於通用表現**

上述結果由 OpenAI 案例引述 Qodo 的測試與觀察，素材未提供測試資料組成或完整評估設定。使用者對發現項目採取行動的佔比，也不等同於已證實的 bug 偵測正確率，不能直接推論其他團隊會得到相同改善。

🎯 **建議用團隊自己的變更建立比較**

導入前可先選取一批已有確認結果的拉取請求，在相同審查範圍與可用脈絡下比較模型或審查流程。建議同時記錄精確率、召回率、每次審查延遲與成本，再評估速度提升是否符合團隊的品質需求。

🔗 **來源**
- 標題：Qodo reviews code 1.5x as fast with 50% fewer tokens
- 作者／機構：OpenAI
- 連結：https://openai.com/business/customer-stories/qodo

#Qodo #OpenAI #CodeReview #Codex #MultiAgent #SoftwareEngineering #DeveloperTools #CodeQuality #Benchmarking #LLM
