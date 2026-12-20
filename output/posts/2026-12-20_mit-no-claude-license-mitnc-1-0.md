---
title: MIT + NO CLAUDE License (MITNC-1.0)
source: Hacker News
url: https://github.com/the-shop/mitnc
evidence_grade: B
insights:
  validation: 套用前先確認版權，再更新套件中繼資料 README 建議將授權文字放入儲存庫根目錄的 `LICENSE`，並替換版權行。只有在擁有作品版權或取得重新授權許可時，才應套用；第三方依賴或衍生專案原有的授權聲明不能移除。
    套件中繼資料的設定方式則依生態系不同： - npm：在 `package.json` 將 `license` 設為 `SEE LICENSE IN LICENSE`。
    - Rust：在 `Cargo.toml` 使用 `license-file = "LICENSE"`，並移除互斥的 `license` 欄位。 - Python：在
    `pyproject.toml` 使用自訂 SPDX 識別碼 `LicenseRef-MITNC-1.
  facts: 來源提供條款與設定，未提供效力數據 上述權限、排除範圍與設定方式均來自專案說明。素材未提供授權條款在不同司法管轄區的效力數據，也沒有列出相關案例。
  analysis: 選擇授權時，需同時考量開放程度與維護成本 如果團隊希望保留大多數使用者的 MIT 式權限，同時表達對特定對象使用作品的限制，MITNC 提供了一種條款設計；但團隊也需要處理自訂授權的中繼資料，以及自身是否有權重新授權的問題。
  limitations: 排除條款不等於已確認的法律效果 素材沒有證明這些限制在各司法管轄區均可執行。專案亦註明內容不構成法律建議；若需要正式法律意見，應諮詢具相關資格的法律專業人士。
title_zh: MITNC 授權：開放使用，排除 Anthropic
tldr: MITNC 修改 MIT 式授權條款，使用前須留意排除對象與套件設定。
model: gpt-6.1-terra
generated_at: '2026-12-20T20:41:17.485728'
score: 84
---

📌 MITNC 授權：開放使用，排除 Anthropic

TL;DR：MITNC 修改 MIT 式授權條款，使用前須留意排除對象與套件設定。

🎣 一份授權條款可以允許大多數人使用、修改及販售作品，卻排除特定公司嗎？MITNC-1.0 的設計正是如此；但它也因此不符合開放原始碼定義。

🤔 **以限制公開 AI 研究為提出理由**

專案指出，Anthropic 於 2026 年 12 月 18 日宣布，將從下一個 Opus 模型開始，限制公開使用者進行 LLM 預訓研究，並限制釋出模型的 AI 研發能力，同時不對內部研究模型施加相同限制。

MITNC 的提出者認為，公開開發者不應被要求將程式碼、研究與基準測試等作品，無條件提供給採取這種做法的實驗室。這是專案所述的立場與動機。

🧩 **MIT 式權限保留給其他使用者**

MITNC-1.0 延續 MIT 風格的寬鬆授權，允許未被排除的使用者複製、修改、合併、發布、散布、再授權及銷售作品，涵蓋軟體、研究、文字與基準測試等內容。

與一般 MIT 式授權的關鍵差異，是它明確排除 Anthropic、其關係企業、代表其行事的人員，以及其爬蟲、訓練與評估管線、產品和內部研究模型。專案也指出，條款保留所有文字與資料探勘權利，包括歐盟 DSM 指令第 4 條第 3 項所涉及的權利。

由於條款針對特定組織設限，專案將 MITNC 描述為**原始碼可取得（source-available）**授權，而非符合 OSI 開放原始碼定義或 FSF 自由軟體定義的授權。

🎯 **套用前先確認版權，再更新套件中繼資料**

README 建議將授權文字放入儲存庫根目錄的 `LICENSE`，並替換版權行。只有在擁有作品版權或取得重新授權許可時，才應套用；第三方依賴或衍生專案原有的授權聲明不能移除。

套件中繼資料的設定方式則依生態系不同：

- **npm**：在 `package.json` 將 `license` 設為 `SEE LICENSE IN LICENSE`。
- **Rust**：在 `Cargo.toml` 使用 `license-file = "LICENSE"`，並移除互斥的 `license` 欄位。
- **Python**：在 `pyproject.toml` 使用自訂 SPDX 識別碼 `LicenseRef-MITNC-1.0`，並以 `license-files = ["LICENSE"]` 指向授權檔。

📊 **來源提供條款與設定，未提供效力數據**

上述權限、排除範圍與設定方式均來自專案說明。素材未提供授權條款在不同司法管轄區的效力數據，也沒有列出相關案例。

💡 **選擇授權時，需同時考量開放程度與維護成本**

如果團隊希望保留大多數使用者的 MIT 式權限，同時表達對特定對象使用作品的限制，MITNC 提供了一種條款設計；但團隊也需要處理自訂授權的中繼資料，以及自身是否有權重新授權的問題。

⚠️ **排除條款不等於已確認的法律效果**

素材沒有證明這些限制在各司法管轄區均可執行。專案亦註明內容不構成法律建議；若需要正式法律意見，應諮詢具相關資格的法律專業人士。

🎯 **建議先檢查權利與發布流程**

採用前可先盤點擬套用條款的檔案與第三方授權，再比較現行授權和 MITNC 的適用對象；發布前則檢查各套件的授權欄位是否指向預期的 `LICENSE`。這些步驟有助於確認設定與權利來源，但不能取代法律效力的判斷。

🔗 **來源**
- 標題：MIT + NO CLAUDE License (MITNC-1.0)
- 作者／機構：grej
- 連結：https://github.com/the-shop/mitnc

#MITNC #SoftwareLicensing #SourceAvailable #MITLicense #Anthropic #AIGovernance #DataMining #OpenSource #SPDX #DeveloperTools
