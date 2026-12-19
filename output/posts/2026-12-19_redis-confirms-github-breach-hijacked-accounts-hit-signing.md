---
title: 'Redis confirms GitHub breach: Hijacked accounts hit signing key'
source: Hacker News
url: https://knoxcall.com/blog/article/redis-github-breach-package-signing-key
evidence_grade: B
insights:
  facts: 公開資料指出，26 個客戶資料庫的備份遭複製 - 依 SOCRadar 的時間線，2026 年 12 月 14 日，攻擊者在至少 9 個公開儲存庫推送
    27 次提交，包括 1 個測試工作流程與 26 個竊取機密的內容；推送後分支隨即遭刪除。 - Redis 揭露，26 個入門級客戶資料庫的備份資料遭複製，外洩總量為
    8.4 MB。 - 12 月 15 日，Redis 在事件清查範圍內停用 208 個儲存庫的 GitHub Actions。12 月 16 日，Redis
    替換開源簽章金鑰，並透過 AWS Key Management Service 產生分離的 APT 與 RPM 新金鑰，使私鑰不再存放於 CI 執行環境。
  analysis: 降低風險的重點不只是輪替金鑰 如果團隊的工程師帳號可以推送工作流程，而工作流程又能接觸廣泛的機密，帳號遭盜用時，影響範圍可能超過單一儲存庫。這次
    Redis 的調整則把簽章私鑰移出 CI 執行環境，降低私鑰隨環境暴露的機會。 代價也必須納入規劃：素材記錄到，固定使用舊金鑰的下游環境在輪替後發生套件更新失敗。若團隊依賴套件簽章驗證，金鑰輪替需要同步處理下游信任設定。
  limitations: 尚無私鑰遭複製或發布產物遭竄改的確認 Redis 表示，未發現遭修改的套件、用戶端函式庫或容器映像檔。素材同時指出，這項結論來自紀錄檢視，並非密碼學保證；若惡意產物由遭入侵的私鑰簽署，下游簽章檢查仍可能將其視為合法。
  validation: 建議先盤點權限與金鑰更新，再驗證影響 使用 Redis 套件庫的團隊可先確認環境是否仍固定使用舊金鑰，並依 Redis 更新後的文件處理
    APT 或 RPM 金鑰。對 CI 管線，建議盤點哪些帳號能推送工作流程、哪些工作可存取機密，以及簽章私鑰是否存在於建置環境。 最小驗證方式可在受控環境中比較調整前後的工作權限與機密可見範圍，並以「必要工作能否完成」及「不相關機密是否仍可被存取」作為檢查指標；不要以真實機密進行測試。
title_zh: Redis 帳號遭入侵，套件簽章面臨風險
tldr: Redis 事件顯示，帳號遭盜可能讓 CI 機密與簽章環境同時暴露。
evidence:
- claim: '- Redis 揭露，26 個入門級客戶資料庫的備份資料遭複製，外洩總量為 8.4 MB。'
  excerpt: 9 public repos, including RediSearch, RedisJSON and RedisTimeSeries, got
    malicious workflow files 26 entry-level customer databases had backup data copied
    by the attacker 8.4MB of backup data exfiltrated from those 26 databases, per
    Redis's own disclosure The timeline Redis has confirmed 1 · Dec 13 - entry point
    The attacker reached a third-party service Redis uses to manage software test
    results, then used a compromised access key to read credentials stored there.
model: gpt-6.1-terra
generated_at: '2026-12-19T20:33:06.334617'
score: 61
---

📌 **Redis 帳號遭入侵，套件簽章面臨風險**

TL;DR：Redis 事件顯示，帳號遭盜可能讓 CI 機密與簽章環境同時暴露。

🎣 儲存庫裡沒有外洩的 API 金鑰，並不代表 CI 管線裡的機密安全。這次攻擊者使用兩名 Redis 工程師的 GitHub 憑證，將竊取機密的工作流程推進建置管線。

其中一個受影響的建置環境存放了 Redis APT 套件庫的簽章私鑰。Redis 尚未確認私鑰是否遭複製，但已進行金鑰輪替。

🤔 **攻擊入口是第三方服務，不是儲存庫中的金鑰**

根據素材，攻擊者先進入 Redis 用來管理軟體測試結果的第三方服務，利用遭入侵的存取金鑰讀取其中儲存的憑證，再使用兩名工程師的 GitHub 權杖推送惡意工作流程。

與單一 API 金鑰外洩不同，遭盜用的帳號讓攻擊者取得該帳號原本具有的操作權限。惡意工作流程本身不必在程式碼差異中包含明文機密，因此只掃描程式碼中的外洩金鑰，未必能發現這類行為。

🧩 **惡意工作流程一次匯出工作可存取的機密**

素材指出，惡意工作使用 GitHub Actions 的 `toJSON(secrets)` 表達式，將工作可存取的機密序列化成單一字串。發現並通報活動的 Aikido 表示，第一版工作流程直接把匯出的機密印到工作紀錄中。

這不是只針對單一具名機密的讀取方式；隨著研究人員逐一檢視儲存庫，受影響範圍包括雲端憑證、GitHub App 私鑰、AI API 權杖，以及存放 APT 簽章金鑰的環境。

APT 簽章金鑰用於 Debian 和 Ubuntu 從 Redis 套件庫安裝套件時的驗證。**環境受影響不等於已證實私鑰被複製**；Redis 表示目前無法確認私鑰是否遭取走，因此仍進行輪替。

📊 **公開資料指出，26 個客戶資料庫的備份遭複製**

- 依 SOCRadar 的時間線，2026 年 12 月 14 日，攻擊者在至少 9 個公開儲存庫推送 27 次提交，包括 1 個測試工作流程與 26 個竊取機密的內容；推送後分支隨即遭刪除。
- Redis 揭露，26 個入門級客戶資料庫的備份資料遭複製，外洩總量為 8.4 MB。
- 12 月 15 日，Redis 在事件清查範圍內停用 208 個儲存庫的 GitHub Actions。12 月 16 日，Redis 替換開源簽章金鑰，並透過 AWS Key Management Service 產生分離的 APT 與 RPM 新金鑰，使私鑰不再存放於 CI 執行環境。
- 12 月 17 日，部分固定使用舊金鑰的基礎映像檔與 CI 管線，在執行 `apt-get update` 時出現 `NO_PUBKEY` 錯誤。

💡 **降低風險的重點不只是輪替金鑰**

如果團隊的工程師帳號可以推送工作流程，而工作流程又能接觸廣泛的機密，帳號遭盜用時，影響範圍可能超過單一儲存庫。這次 Redis 的調整則把簽章私鑰移出 CI 執行環境，降低私鑰隨環境暴露的機會。

代價也必須納入規劃：素材記錄到，固定使用舊金鑰的下游環境在輪替後發生套件更新失敗。若團隊依賴套件簽章驗證，金鑰輪替需要同步處理下游信任設定。

⚠️ **尚無私鑰遭複製或發布產物遭竄改的確認**

Redis 表示，未發現遭修改的套件、用戶端函式庫或容器映像檔。素材同時指出，這項結論來自紀錄檢視，並非密碼學保證；若惡意產物由遭入侵的私鑰簽署，下游簽章檢查仍可能將其視為合法。

🎯 **建議先盤點權限與金鑰更新，再驗證影響**

使用 Redis 套件庫的團隊可先確認環境是否仍固定使用舊金鑰，並依 Redis 更新後的文件處理 APT 或 RPM 金鑰。對 CI 管線，建議盤點哪些帳號能推送工作流程、哪些工作可存取機密，以及簽章私鑰是否存在於建置環境。

最小驗證方式可在受控環境中比較調整前後的工作權限與機密可見範圍，並以「必要工作能否完成」及「不相關機密是否仍可被存取」作為檢查指標；不要以真實機密進行測試。

🔗 **來源**
- 標題：Redis confirms GitHub breach: Hijacked accounts hit signing key
- 作者／機構：MadrasThorn
- 連結：https://knoxcall.com/blog/article/redis-github-breach-package-signing-key

#Redis #GitHubActions #CISecurity #SupplyChainSecurity #SecretsManagement #SigningKeys #IncidentResponse #AccessControl #APT #DevSecOps
