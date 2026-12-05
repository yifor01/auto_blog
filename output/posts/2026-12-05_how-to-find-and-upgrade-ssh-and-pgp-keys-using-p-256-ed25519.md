---
title: How to find and upgrade SSH and PGP keys using P‑256, ED25519, and Curve25519
source: Hacker News
url: https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys
model: gpt-6.1-terra
generated_at: '2026-12-05T23:25:36.817467'
score: 66
---

📌 SSH 與 PGP 金鑰升級指南

TL;DR：盤點 256 位元曲線金鑰，並依工具支援情況規劃升級。

🎣 SSH 金鑰可能使用多年，但目前想升級到抗量子運算的認證金鑰，卻不一定有完整的工具鏈支援。

文章作者建議先盤點現有金鑰，並區分兩件事：SSH 的金鑰交換可以先升級，認證金鑰則仍受用戶端、伺服器與硬體等工具的支援程度限制。

🤔 **憑證期限引發對長期金鑰的關注**

作者指出，Google 宣布使用 ECDSA P-256 曲線的根憑證與中繼憑證，在 2027 年 3 月 17 日後將不被接受。作者據此推測，256 位元橢圓曲線可能存在成本高昂的破解方式；這是作者的判斷，並非素材中已證實的破解結果。

由於 SSH 和 PGP 金鑰也可能長期使用，作者認為值得在接下來三個月內規劃升級，但不必立刻中斷其他工作。

🧩 **先盤點 SSH 與 PGP 的曲線金鑰**

文章建議找出使用 P-256、ED25519 或 Curve25519 的金鑰，包括已註冊至 SSH agent 的金鑰，以及系統上的 PGP 金鑰。

作者檢查自己的環境後，發現 SSH 金鑰使用 ED25519，PGP 金鑰則使用 RSA-4096。素材提到可用指令進行盤點，但未提供完整的盤點指令。

🧩 **金鑰交換可先升級，認證金鑰仍要看支援度**

作者指出，OpenSSH 9.9 以上版本可設定使用後量子金鑰交換演算法 `mlkem768x25519-sha256`，GitHub 也已支援此演算法。檢查連線結果時，若 `kex: algorithm` 後顯示其他名稱，表示設定沒有生效。

不過，素材未提供要加入 `ssh_config` 的設定行或完整測試指令。作者也指出，SSH 的後量子認證演算法目前在用戶端、伺服器、硬體金鑰與密碼管理器之間的支援仍不完整。

⚠️ **P-384 與 RSA-4096 是過渡選項**

作者建議，若使用的服務已支援 `mldsa44-ed25519` SSH 金鑰，可考慮使用它；否則可先採用 P-384 或 RSA-4096，作為升級至抗量子運算金鑰之前的過渡選項。

使用硬體金鑰產生 P-384 金鑰時，應確認實際產出的曲線。OpenSSH 對 ECDSA-SK、Ed25519 和 Ed25519-SK 金鑰會忽略 `-b` 參數，不能只憑該參數判斷金鑰長度。作者也發現，Bitwarden 的 SSH 金鑰僅支援 ED25519 和 RSA，顯示密碼管理器的支援範圍同樣需要確認。

🎯 **測試新金鑰後，再清除舊金鑰**

升級時可先確認服務、硬體金鑰與密碼管理器共同支援的選項。產生新金鑰後，作者建議將它註冊到密碼管理器並移除本機檔案；確認新金鑰能正常使用後，再從服務、SSH agent 與電腦移除不再使用的舊金鑰。

🔗 **來源**
- 標題：How to find and upgrade SSH and PGP keys using P‑256, ED25519, and Curve25519
- 作者／機構：lumpa
- 連結：https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys

#SSH #PGP #Cryptography #PostQuantumCryptography #KeyExchange #P256 #Ed25519 #Curve25519 #RSA #OpenSSH
