---
title: Gitlab.com now supports post-quantum SSH keys
source: Hacker News
url: https://about.gitlab.com/blog/gitlabcom-now-supports-post-quantum-ssh/
evidence_grade: B
insights:
  validation: 先確認版本，再產生與設定新金鑰 GitLab.com 的完整設定需要 OpenSSH 10.6 以上。先執行 `ssh -V` 檢查版本：原文指出，10.5
    產生的是較舊的實驗格式，GitLab 不接受。 確認版本後，可產生新金鑰： ```bash ssh-keygen -t mldsa44-ed25519 -C
    "your_email@example.com" ``` 接受預設檔案位置並設定密碼片語後，將 `~/.ssh/id_mldsa44_ed25519.pub`
    的內容加入 GitLab.com 個人設定的 SSH Keys。原文建議完成測試前保留舊金鑰。 接著，依原文流程驗證 GitLab.com 的抗量子主機金鑰指紋，並與
    GitLab.
  facts: 原文提供版本與功能資訊，未提供效能數據 GitLab 表示，19.7 版起所有方案均支援 `ssh-mldsa44-ed25519` 使用者金鑰，適用於
    GitLab.com、GitLab Self-Managed 和 GitLab Dedicated，可用於 SSH 推送、拉取及提交簽署。原文未提供效能比較數據。
  analysis: 升級時應區分終端機與實際使用 SSH 的應用程式 如果團隊的工具不只透過終端機呼叫 SSH，應逐一確認其使用的版本。原文指出，在 macOS
    更新 `PATH` 只會改變終端機中的 `ssh`；直接呼叫 `/usr/bin/ssh` 的應用程式仍會使用內建版本。
  limitations: 支援金鑰不等於所有部署都已完成升級 原文指出，Self-Managed 和 Dedicated 的 SSH 伺服器也必須支援該金鑰類型，亦即使用
    GitLab 19.7 以上的 `gitlab-sshd`，或伺服器端 OpenSSH 10.6 以上。此外，該金鑰類型不能用於 FIPS 模式。設定中的後援機制也意味著，不能僅憑設定檔判定實際連線已使用全部三項抗量子演算法。
title_zh: GitLab.com 支援抗量子 SSH 金鑰
tldr: GitLab.com 支援混合式抗量子 SSH 金鑰，工程師可逐步升級連線。
model: gpt-6.1-terra
generated_at: '2026-12-19T20:29:09.454873'
score: 69
---

📌 GitLab.com 支援抗量子 SSH 金鑰

TL;DR：GitLab.com 支援混合式抗量子 SSH 金鑰，工程師可逐步升級連線。

🎣 **SSH 連線升級，不只換使用者金鑰**

GitLab.com 已支援抗量子 SSH 使用者金鑰。但 GitLab 指出，一條 SSH 連線涉及金鑰交換、主機金鑰及使用者金鑰三個部分；只更換其中一項，不代表整條連線都已使用抗量子演算法。

🧩 **三個環節各自保護不同目標**

GitLab.com 支援的組合如下：

| 環節 | 用途 | 抗量子混合演算法 |
|---|---|---|
| 金鑰交換 | 保護連線內容的機密性 | `mlkem768x25519-sha256` |
| 主機金鑰 | 驗證連線對象是 GitLab.com | `ssh-mldsa44-ed25519` |
| 使用者金鑰 | 向 GitLab.com 驗證使用者身分 | `ssh-mldsa44-ed25519` |

這些組合將抗量子演算法 ML-KEM 或 ML-DSA，與傳統演算法搭配使用。GitLab 表示，混合設計旨在降低新版演算法出現缺陷時的風險。

差異在於：OpenSSH 10.0 以上已預設選用表中的抗量子金鑰交換演算法，但主機金鑰與使用者金鑰仍需額外設定。原文指出，現有使用者金鑰多採用 RSA、ECDSA 或 Ed25519；足夠強大的未來量子電腦可能破解其安全基礎。

🎯 **先確認版本，再產生與設定新金鑰**

GitLab.com 的完整設定需要 OpenSSH 10.6 以上。先執行 `ssh -V` 檢查版本：原文指出，10.5 產生的是較舊的實驗格式，GitLab 不接受。

確認版本後，可產生新金鑰：

```bash
ssh-keygen -t mldsa44-ed25519 -C "your_email@example.com"
```

接受預設檔案位置並設定密碼片語後，將 `~/.ssh/id_mldsa44_ed25519.pub` 的內容加入 GitLab.com 個人設定的 SSH Keys。原文建議完成測試前保留舊金鑰。

接著，依原文流程驗證 GitLab.com 的抗量子主機金鑰指紋，並與 GitLab.com 文件比對；確認無誤後，將該主機金鑰加入 `known_hosts`。原文列出的指紋為：

```text
SHA256:GPQejtZppT30ZIAkUg/zDhPJ8CDF7Zrn7bBE0EJO+co
```

在 `~/.ssh/config` 中，可加入以下設定，讓 SSH 優先使用新金鑰與演算法：

```text
Host gitlab.com
    IdentityFile ~/.ssh/id_mldsa44_ed25519
    HostKeyAlgorithms ^ssh-mldsa44-ed25519
    KexAlgorithms ^mlkem768x25519-sha256
```

GitLab 指出，`^` 會將演算法排到清單前面，同時保留其他選項作為後援；此區塊應放在任何 `Host *` 區塊之前。

📊 **原文提供版本與功能資訊，未提供效能數據**

GitLab 表示，19.7 版起所有方案均支援 `ssh-mldsa44-ed25519` 使用者金鑰，適用於 GitLab.com、GitLab Self-Managed 和 GitLab Dedicated，可用於 SSH 推送、拉取及提交簽署。原文未提供效能比較數據。

💡 **升級時應區分終端機與實際使用 SSH 的應用程式**

如果團隊的工具不只透過終端機呼叫 SSH，應逐一確認其使用的版本。原文指出，在 macOS 更新 `PATH` 只會改變終端機中的 `ssh`；直接呼叫 `/usr/bin/ssh` 的應用程式仍會使用內建版本。

⚠️ **支援金鑰不等於所有部署都已完成升級**

原文指出，Self-Managed 和 Dedicated 的 SSH 伺服器也必須支援該金鑰類型，亦即使用 GitLab 19.7 以上的 `gitlab-sshd`，或伺服器端 OpenSSH 10.6 以上。此外，該金鑰類型不能用於 FIPS 模式。設定中的後援機制也意味著，不能僅憑設定檔判定實際連線已使用全部三項抗量子演算法。

🎯 **建議以連線日誌確認三個環節**

升級後可依原文建議執行 `ssh -v -T git@gitlab.com`，檢查日誌中的金鑰交換、主機金鑰演算法及提供的使用者金鑰，並確認登入成功。保留舊金鑰期間，也應確認伺服器實際接受的是新金鑰，而不只是日誌曾顯示提供該金鑰。

🔗 **來源**
- 標題：Gitlab.com now supports post-quantum SSH keys
- 作者／機構：Stan Hu；kuahyeow
- 連結：https://about.gitlab.com/blog/gitlabcom-now-supports-post-quantum-ssh/

#GitLab #SSH #PostQuantumCryptography #OpenSSH #MLDSA #MLKEM #HybridCryptography #KeyExchange #Git #Cybersecurity
