---
title: Magnolia, a free post-quantum CA operated in Europe
source: Hacker News
url: https://blog.magnolia-ca.eu/hello/
evidence_grade: A
insights:
  facts: 來源估算：MTC 尺寸可比傳統方案小約 83% Geomys 提供的比較基準，是含 CT 的傳統 ML-DSA-44 憑證鏈，對照等效的 MTC：
    | 方案 | 來源提供的尺寸 | |---|---:| | 傳統 ML-DSA-44 憑證鏈，含 CT | 約 13.3 kB | | 等效 MTC | 最小可達
    2,300 bytes | 若以 1 kB 等於 1,000 bytes 換算，差距約為 `(13,300 - 2,300) / 13,300`，即 82.7%。這是依來源數字計算的尺寸差，並非已驗證的實際效能提升；素材未提供測試環境、憑證細節或其他評估數據。
  analysis: 較小的憑證有吸引力，但遷移仍涉及用戶端與伺服器 如果團隊正在開發 ACME 用戶端或 TLS 堆疊，Magnolia 的實驗服務可作為 MTC
    相容性測試的機會。對網站營運團隊而言，即使憑證免費，導入仍須考量 ACME 用戶端與 TLS 伺服器的更新能力；免費不代表遷移不需要工程工作。
  limitations: 尺寸估算不等於全面相容或營運成果 目前可用的是實驗性服務，來源也未提供一般可用日期、完整相容性範圍或實際部署成效。Geomys 提出的後量子金鑰證明與防隱藏簽章機制屬於計畫，不能視為已完成的保障。
  validation: 建議先比較相容性，再量測憑證尺寸 若團隊準備評估，建議先以現有實驗服務測試 ACME 用戶端與 TLS 堆疊，再於相同測試條件下比較傳統
    ML-DSA-44 加 CT 方案與 MTC。決策時可記錄憑證尺寸、實作是否相容，以及需要更新哪些元件；這些是建議的驗證步驟，並非來源已完成的測試。
title_zh: Magnolia：免費後量子憑證服務
tldr: Magnolia 將透過 ACME 提供免費後量子憑證，讓開發者測試 Web PKI 遷移。
evidence:
- claim: 📊 來源估算：MTC 尺寸可比傳統方案小約 83%
  excerpt: ''
- claim: 若以 1 kB 等於 1,000 bytes 換算，差距約為 `(13,300 - 2,300) / 13,300`，即 82.7%。這是依來源數字計算的尺寸差，並非已驗證的實際效能提升；素材未提供測試環境、憑證細節或其他評估數據。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-18T21:36:37.532636'
score: 71
---

📌 **Magnolia：免費後量子憑證服務**

TL;DR：Magnolia 將透過 ACME 提供免費後量子憑證，讓開發者測試 Web PKI 遷移。

後量子簽章能支援 Web 認證的遷移，但若直接套用現有憑證鏈與透明度系統，較大的簽章與公鑰可能帶來頻寬、儲存和營運成本。

Geomys 正在建置的 Magnolia，選擇以 Merkle Tree Certificates（MTC）處理這個問題。不過，服務目前主要開放給實作端測試，網站營運者還需要等待。

🤔 **直接替換後量子簽章，憑證鏈可能變得更大**

Geomys 指出，後量子簽章與公鑰比傳統非對稱密碼學的對應資料大得多。若在現有 Web 公開金鑰基礎設施（Web PKI）中直接替換演算法，並沿用現行憑證鏈及憑證透明度（Certificate Transparency，CT）系統，成本可能顯著增加。

MTC 是新一代 X.509 憑證，目標是在簽章尺寸較大的情況下，讓 Web 認證遷移至後量子簽章更可行。Geomys 表示，各大瀏覽器都認為 MTC 是未來方向。

🧩 **透過 ACME 發放 MTC，目標是免額外註冊**

Magnolia 規劃作為公開憑證機構（CA），從歐洲營運，透過 ACME 向全球提供 MTC，使用者不需要另行註冊。Geomys 承諾發出的憑證將永久免費，並希望 Magnolia 成為廣泛使用的 ACME 用戶端內建選項。

目前的使用對象與狀態有所區別：

- **ACME 用戶端與 TLS 堆疊開發者**：可使用現有實驗性服務測試實作，也可在 Google Chrome Canary 試用憑證。
- **網站營運者**：服務尚未全面開放。Geomys 建議先確認自己知道如何更新 ACME 用戶端與 TLS 伺服器。

Geomys 沒有承諾一般可用的具體日期；其說法是以數天、數週而非數月衡量進度，但這仍不是發布保證。

🧩 **歐洲營運與金鑰保障是長期設計重點**

Geomys 表示，Magnolia 的信任服務將在歐洲以自有硬體建置，並置於歐洲法律與營運架構下。其主張是，營運控制、金鑰管理、政策決策與問責，都不應只停留在資料中心所在地的層次。

在技術保障方面，Geomys 計畫使用合作夥伴 Crypto4A 硬體安全模組（HSM）的後量子證明（attestation）能力，提供金鑰已安全、正確產生的密碼學保障。雙方也計畫開發具狀態、可感知透明度日誌的簽章機制，目標是防止遭入侵的 CA 對 MTC 透明度日誌隱藏憑證。相關技術細節仍待公布。

📊 **來源估算：MTC 尺寸可比傳統方案小約 83%**

Geomys 提供的比較基準，是**含 CT 的傳統 ML-DSA-44 憑證鏈**，對照等效的 MTC：

| 方案 | 來源提供的尺寸 |
|---|---:|
| 傳統 ML-DSA-44 憑證鏈，含 CT | 約 13.3 kB |
| 等效 MTC | 最小可達 2,300 bytes |

若以 1 kB 等於 1,000 bytes 換算，差距約為 `(13,300 - 2,300) / 13,300`，即 **82.7%**。這是依來源數字計算的尺寸差，並非已驗證的實際效能提升；素材未提供測試環境、憑證細節或其他評估數據。

💡 **較小的憑證有吸引力，但遷移仍涉及用戶端與伺服器**

如果團隊正在開發 ACME 用戶端或 TLS 堆疊，Magnolia 的實驗服務可作為 MTC 相容性測試的機會。對網站營運團隊而言，即使憑證免費，導入仍須考量 ACME 用戶端與 TLS 伺服器的更新能力；免費不代表遷移不需要工程工作。

⚠️ **尺寸估算不等於全面相容或營運成果**

目前可用的是實驗性服務，來源也未提供一般可用日期、完整相容性範圍或實際部署成效。Geomys 提出的後量子金鑰證明與防隱藏簽章機制屬於計畫，不能視為已完成的保障。

🎯 **建議先比較相容性，再量測憑證尺寸**

若團隊準備評估，建議先以現有實驗服務測試 ACME 用戶端與 TLS 堆疊，再於相同測試條件下比較傳統 ML-DSA-44 加 CT 方案與 MTC。決策時可記錄憑證尺寸、實作是否相容，以及需要更新哪些元件；這些是建議的驗證步驟，並非來源已完成的測試。

🔗 **來源**
- 標題：Magnolia, a free post-quantum CA operated in Europe
- 作者／機構：toomuchtodo；Geomys
- 連結：https://blog.magnolia-ca.eu/hello/

#PostQuantumCryptography #WebPKI #MerkleTreeCertificates #CertificateAuthority #ACME #TLS #CertificateTransparency #MLDSA #Cryptography #DigitalCertificates
