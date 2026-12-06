---
title: OpenSSH adds support for composite ML-DSA 87 / ECDSA p384
source: Hacker News
url: https://github.com/openssh/openssh-portable/commit/fc6f265302adcbf88c5b4273e9cc9f4e5f81ab94
model: gpt-6.1-terra
generated_at: '2026-12-06T23:25:30.726829'
score: 69
---

📌 OpenSSH 納入複合簽章支援

TL;DR：OpenSSH 提交新增複合簽章及金鑰路徑支援。

🎣 **新增演算法不只是一個密碼函式**

OpenSSH 的這次提交加入 ML-DSA 87 / ECDSA P-384 複合簽章支援。變更不只涉及簽章程式碼，也延伸到金鑰類型、預設路徑，以及用戶端和伺服器設定。

🧩 **ML-DSA 87 與 ECDSA P-384 納入同一組金鑰類型**

程式碼差異顯示，建置物件清單新增了 `ssh-mldsa-ecdsa.o`；原本被停用的 ML-DSA 87 程式碼區塊也移除了條件編譯限制。

在金鑰處理方面，提交新增了 `KEY_MLDSA87_P384` 及其憑證類型，並將新金鑰類型納入部分載入與身分處理流程。

💡 **預設設定加入用戶端與伺服器金鑰路徑**

這次變更定義了兩個新檔案名稱：

- 用戶端身分金鑰：`id_mldsa87_p384`
- 伺服器主機金鑰：`ssh_host_mldsa87_p384_key`

用戶端與伺服器的預設設定分別加入對應路徑。`ssh-add` 的預設檔案清單也新增用戶端路徑，但這項新增受到 `WITH_OPENSSL` 條件編譯限制。

🎯 **評估導入時，先確認建置與金鑰設定**

對維護 OpenSSH 環境的工程師而言，這次提交可作為檢視複合簽章支援的起點，特別是金鑰路徑、憑證類型和建置條件。

目前提供的片段沒有說明操作指令、支援版本或相容性，因此不能據此判定既有環境已能直接使用。

🔗 **來源**
- 標題：OpenSSH adds support for composite ML-DSA 87 / ECDSA p384
- 作者／機構：weeha
- 連結：https://github.com/openssh/openssh-portable/commit/fc6f265302adcbf88c5b4273e9cc9f4e5f81ab94

#OpenSSH #SSH #MLDSA #ECDSA #P384 #CompositeSignatures #Cryptography #DigitalSignatures #OpenSource #Security
