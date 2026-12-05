---
title: How I almost found the eMudhra d=4 Private Key
source: Hacker News
url: https://blog.hboeck.de/archives/910-How-I-almost-found-the-eMudhra-d4-Private-Key.html
model: gpt-6.1-terra
generated_at: '2026-12-05T00:18:30.123532'
score: 70
---

📌 CA 私鑰竟是 4：badkeys 差一步發現

TL;DR：eMudhra 憑證私鑰過小，badkeys 原可透過封鎖清單提早發現。

🎣 一把能用於簽發受信任網站憑證的私鑰，數值竟然只有 4。更令人意外的是，安全工具 badkeys 的作者早已在自己的筆電上產生過這把金鑰，卻沒有把它加入掃描清單。

🤔 **多張簽發憑證的私鑰都小到只需一個位元組**

作者 hannob 指出，憑證機構 eMudhra 的多張簽發憑證使用了不安全的私鑰。這些金鑰採用橢圓曲線數位簽章演算法（ECDSA）及 p384r1 曲線。

ECDSA 私鑰可以視為一個稱為 d 的整數，通常是很大的數字。受影響的 eMudhra 私鑰卻很小：其中一把是 d=4，其他私鑰也都小到能放進單一位元組。

作者指出，過去 WebPKI 憑證機構雖曾發生許多安全事件，但能簽發受信任網站憑證的私鑰遭到完全破解，是前所未見的情況。

🧩 **簡單的封鎖清單，原本就能找出 d=4**

badkeys 用來識別不安全的密碼學公開金鑰。2025 年 11 月，Theo Buehler 在專案提出問題，建議檢查對應小私鑰數值的橢圓曲線金鑰；作者認為這個提議合理。

當時作者已經寫好初步指令碼，為常見曲線產生數值到 16 的金鑰。他也定期用 badkeys 掃描一批憑證，其中包含 CCADB 公開資料庫中的根憑證與中繼憑證。

依作者的說法，只要把指令碼產生的金鑰加入 badkeys 封鎖清單，定期排程掃描就能找出 d=4。然而，作者當時想尋找更優雅的演算法式偵測方法，以涵蓋更多小私鑰，同時避免封鎖清單持續膨脹。

💡 **尋找 ECDSA 檢查方法，卻先發現 RSA 問題**

Nadia Henninger 向作者建議，Pollard's Lambda／Pollard's Kangaroo 演算法可能適合這項檢查，Baby Step Giant Step 也是另一個選擇。不過，作者認為前者不易快速實作，也沒有找到容易整合進 badkeys 的現成實作；接下來幾個月，他的工作重心轉向 RSA 金鑰問題。

調查期間，作者發現 CompleteFTP 在 Linux 上產生的 RSA 金鑰，其私鑰指數為 d=65537。他隨後將可破解小私鑰指數 RSA 金鑰的 Wiener 攻擊（Wiener's attack）加入 badkeys 檢查。

這形成一個諷刺的對比：原本想檢查 ECDSA 的小私鑰，最後卻先實作了 RSA 的小私鑰檢查。

📊 **測試金鑰已有 d=2、d=3，卻沒有 d=4**

badkeys 的封鎖清單也收錄了範例金鑰，包括 Google's BoringSSL 測試金鑰，其中有 p384 曲線的 d=2 和 d=3 範例。作者指出，這些範例使用橢圓曲線 Diffie-Hellman（ECDH），但 badkeys 對它們與 ECDSA 金鑰採相同方式處理。

這是 badkeys 另一次接近發現 eMudhra 金鑰，卻沒有命中的情況。

⚠️ **事件最終由其他工具發現**

作者表示，eMudhra 的弱金鑰最終是透過另一個工具發現的。2026 年 10 月，作者得知可能有重大 WebPKI 問題後，調查發現 Chrome 的 CRLSet 撤銷系統已封鎖 eMudhra 中繼憑證的金鑰，進而了解 d=4 的問題。

據作者所知，在 eMudhra 事件曝光後，許多人尋找過類似的小私鑰橢圓曲線金鑰，但尚未有人回報其他正式環境中的金鑰。

🎯 **先納入明確可檢查的弱金鑰**

這個案例顯示，封鎖清單與演算法式偵測各有角色：前者可收錄已知金鑰，後者則可能涵蓋更廣的數值範圍。對維護安全掃描工具的工程師而言，值得檢視現有掃描資料與已產生的測試金鑰，避免在等待更完整的方法時，漏掉已能明確檢查的案例。

🔗 **來源**
- 標題：How I almost found the eMudhra d=4 Private Key
- 作者／機構：hannob
- 連結：https://blog.hboeck.de/archives/910-How-I-almost-found-the-eMudhra-d4-Private-Key.html

#WebPKI #ECDSA #Cryptography #PrivateKeys #CertificateAuthority #Badkeys #EllipticCurve #KeySecurity #RSA #CertificateSecurity
