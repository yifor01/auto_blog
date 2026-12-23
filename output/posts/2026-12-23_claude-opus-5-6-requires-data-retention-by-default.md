---
title: Claude Opus 5.6 requires data retention by default
source: Hacker News
url: https://claude.com/changelog/claude-opus-5-6-data-retention
evidence_grade: B
insights:
  facts: 保留與訓練是兩項不同的政策 Anthropic 表示，未經商業客戶明確許可，不會以其資料訓練 Claude。自助式 Claude Platform
    的 30 天保留則是資料儲存政策，不能直接解讀為資料會被用於訓練。 來源未提供 EFS 的監測成效數據，也未列出與其他做法的比較結果。
  analysis: 選擇前先確認資料能否交由供應商儲存 如果企業規範允許供應商保留資料，自助式方案的 30 天保留條件是需要納入評估的已知事實。如果規範限制外部儲存，企業可進一步確認
    ZDR 的申請資格，以及 EFS 是否符合自身要求。
  limitations: 目前無法判斷 EFS 的監測能力與導入成本 素材沒有提供監測架構、加密與金鑰管理細節，也沒有說明導入所需資源。因此，尚無法據此判斷 EFS
    的安全監測效果，或它是否滿足特定合規要求。
  validation: 建議以相同需求比較保留方案 導入前可先列出資料儲存位置、保留期限與人員存取限制，再以相同的企業需求比較可取得的方案。若評估 EFS，建議向供應商確認實際導入條件與責任分工；這是驗證建議，而非已完成的測試。
title_zh: Claude Opus 5.6 的資料保留取捨
tldr: Opus 5.6 的資料保留選項，關係到企業安全監測與資料合規。
model: gpt-6.1-terra
generated_at: '2026-12-23T22:08:02.365217'
score: 81
---

📌 Claude Opus 5.6 的資料保留取捨

TL;DR：Opus 5.6 的資料保留選項，關係到企業安全監測與資料合規。

🎣 單次請求看似無害，跨多個工作階段串起來卻可能是攻擊。Anthropic 表示，資料保留有助於識別並阻斷這類行為；但對受法律、合約或內部規範限制的企業，讓外部供應商儲存資料也可能不可行。

🤔 **自助客戶保留 30 天，企業客戶可使用 ZDR**

根據更新內容，自助式 Claude Platform 客戶使用 Opus 5.6 時，資料由 Anthropic 或雲端供應商儲存 30 天，之後刪除，但有限定例外。素材未說明例外的具體條件。

企業客戶則可在 Claude Platform，或透過與 Anthropic 或其合作夥伴有關係的雲端平臺，以零資料保留（Zero Data Retention，ZDR）方式使用 Opus 5.6。沒有專屬客戶團隊的公司，也可以透過 Verification Portal 申請 ZDR。

Claude Free、Pro、Max、Ultra 方案的資料保留規定沒有變更，包括在 Claude Code 上使用時。

🧩 **EFS 由客戶儲存資料，自動化系統監測濫用**

Anthropic 為兼顧濫用監測與企業資料要求，提出 Enterprise Frontier Safeguards（EFS）：

- 客戶自行加密並儲存資料。
- Anthropic 的自動化系統監測資料是否涉及濫用。
- Anthropic 與雲端供應商的人員都無法存取客戶的輸入與輸出。

Anthropic 建議客戶開始導入 EFS，但使用 Opus 5.6 並不強制要求 EFS。素材未進一步說明自動化監測如何運作。

📊 **保留與訓練是兩項不同的政策**

Anthropic 表示，未經商業客戶明確許可，不會以其資料訓練 Claude。自助式 Claude Platform 的 30 天保留則是資料儲存政策，不能直接解讀為資料會被用於訓練。

來源未提供 EFS 的監測成效數據，也未列出與其他做法的比較結果。

💡 **選擇前先確認資料能否交由供應商儲存**

如果企業規範允許供應商保留資料，自助式方案的 30 天保留條件是需要納入評估的已知事實。如果規範限制外部儲存，企業可進一步確認 ZDR 的申請資格，以及 EFS 是否符合自身要求。

⚠️ **目前無法判斷 EFS 的監測能力與導入成本**

素材沒有提供監測架構、加密與金鑰管理細節，也沒有說明導入所需資源。因此，尚無法據此判斷 EFS 的安全監測效果，或它是否滿足特定合規要求。

🎯 **建議以相同需求比較保留方案**

導入前可先列出資料儲存位置、保留期限與人員存取限制，再以相同的企業需求比較可取得的方案。若評估 EFS，建議向供應商確認實際導入條件與責任分工；這是驗證建議，而非已完成的測試。

🔗 **來源**
- 標題：Claude Opus 5.6 requires data retention by default
- 作者／機構：borisjabes（Hacker News）
- 連結：https://claude.com/changelog/claude-opus-5-6-data-retention

#Claude #Anthropic #DataRetention #ZeroDataRetention #EnterpriseFrontierSafeguards #DataPrivacy #AISafety #EnterpriseAI #CloudSecurity #DataGovernance
