---
title: The First Collisions for MD5 + SHA-1 and MD5 + SHA-0
source: Hacker News
url: https://github.com/kpdyer/dualcoll
evidence_grade: B
insights:
  facts: 實測數據：單機 16 核心即可重現 | 目標 | 產出 | 時間（16 CPU 核心） | 備註 | |------|------|---------------------|------|
    | 擴展 SHAttered PDF 至 MD5 碰撞 | shattered-md5-1/2.pdf | < 20 秒 | 含 SAT 求解器首輪 ~5
    秒，無需額外 SHA-1 碰撞搜尋 | | 從零產生 MD5+SHA-0 碰撞 PDF | doc_a/b.pdf (191 KB) | 101.56 秒
    | 含 SHA-0 碰撞搜尋與 MD5 後綴構造，無 GPU | | MD5+SHA-0 1024 路多重碰撞 | chain_1024.json (80
    KB) | 600.
  analysis: 編輯分析：為何這改寫了「雙重雜湊不可同時碰撞」的教科書認知？ 過去理論攻擊需「串聯數十次完整 SHA-1 碰撞」，算力門檻在叢集級；本工作證明只要手上有一組現成的
    SHA-1 完整碰撞（如 SHAttered），將其擴展為雙重碰撞僅需桌機級算力（2^33 MD5 ≈ 數十億次運算，單機分鐘級）。這將「理論上可能」拉進「實務上可執行」區間。對仍支援
    TLS 1.0/1.1 的舊系統，雖實戰仍需解決 chosen-prefix SHA-1 碰撞與隨機數空間限制，但「雙重雜湊提供安全邊際」的假設已在純密碼學層面被打破。
  limitations: 適用邊界：離實戰攻擊仍有關鍵鴻溝 - 需現成 SHA-1 完整碰撞前綴：若攻擊目標需自訂前綴，仍須先完成 chosen-prefix
    SHA-1 碰撞（Shambles 攻擊約 2^63.4，成本極高）。 - TLS 交握含隨機數：RFC 2246/4346 交握記錄混入雙方隨機非預期數值，攻擊者無法控制前綴內容，無法直接套用
    identical-suffix 手法。 - 僅針對 MD5+SHA-1/0 串聯模式：現代協定（TLS 1.2+）改用 HMAC 或單一更強雜湊，不受影響。
    - SHA-0 已棄用：SHA-0 碰撞成果主要具歷史與教學意義。
  validation: 驗證建議：最小可行復現路徑 1. 克隆倉庫，執行 `make verify` 確認所有既有碰撞對與多重碰撞有效（需 Python 3 +
    Poppler）。 2. 執行 `make pdfs` 產生新 MD5+SHA-0 碰撞 PDF，觀察 16 核心約 100 秒完成流程。 3. 取得 SHAttered
    原始檔，用 `merge_identical_suffix.py --other-hash sha1` 驗證 20 秒內擴展為 MD5 碰撞。 4. 若評估舊系統風險，請確認：該系統是否使用
    TLS 1.0/1.1 且交握雜湊為 MD5+SHA-1 串聯？是否允許攻擊者控制足夠前綴空間植入 SHAttered 前綴？若否，實際風險仍受限於 chosen-prefix
    階段。
title_zh: 首發 MD5+SHA-1 雙雜湊碰撞，SHAttered PDF 20 秒即可擴展
tldr: 研究者首次實現 MD5 與 SHA-1/0 同時碰撞，擴展既有 SHA-1 碰撞對僅需單機 20 秒。
model: gpt-6.1-terra
generated_at: '2026-12-30T22:59:04.922987'
score: 74
---

📌 首發 MD5+SHA-1 雙雜湊碰撞，SHAttered PDF 20 秒即可擴展

TL;DR：研究者首次實現 MD5 與 SHA-1/0 同時碰撞，擴展既有 SHA-1 碰撞對僅需單機 20 秒。

TLS 1.0/1.1 曾在交握記錄中混合 MD5 與 SHA-1，賭注是「單一雜湊函數失效也不會同時在兩者碰撞」。2004 年 MD5 破解、2017 年 SHAttered 破解 SHA-1，雙防線單獨倒塌，但「同一組訊息同時碰撞兩者」迄今未見蹤影——直到這個專案把 SHAttered 的 PDF 在 20 秒內改成 MD5 也碰撞。

🤔 **雙重保險的失效邏輯**

早期協定設計假設：攻擊者需同時找到 MD5 與 SHA-1 碰撞，難度約 2^144（生日攻擊界限），不可行。Joux 2004 提出串聯 64 次 SHA-1 碰撞產生候選集，再撞 MD5，理論可行但需叢集算力（~2^67.2 SHA-1 運算），從未實作。Mendel 等人 2009 優化至 ~60 次串聯（~2^67.1 SHA-1 + 2^60.19 MD5），同樣停留在理論。核心困境在於：標準 MD5 碰撞攻擊會修改訊息內容，導致 SHA-1 內部狀態發散，原本的 SHA-1 碰撞隨之失效。

🧩 **相同後綴策略：鎖住 SHA 狀態、再慢慢修 MD5**

本專案採取不同路徑：從**單一、等長、64 位元組對齊的 SHA-1/SHA-0 碰撞對**（如 SHAttered）出發，之後**只在兩個檔案附加完全相同的位元組**。

1. **SHA 狀態自動同步**：因前綴已碰撞，SHA 內部狀態相同；餵入相同 64 位元組區塊，SHA 狀態持續相同，碰撞自然保留。
2. **MD5 狀態仍分歧**：此時 MD5 處於兩個不同的 128 位元組串聯值。共享後綴必須單獨消除這 128 位元差異。
3. **分步抵銷差異**：MD5 以四個 32 位元字儲存狀態，壓縮函數輸出直接相加（RFC 1321）。單區塊消除任意 128 位元差異不可行，改用約 50 個共享「近碰撞區塊」逐步抵銷。
4. **SAT 求解器 + 訊息隧道構造區塊**：
   - 用 SAT 求解器 讓兩條 MD5 路徑僅在每字最高位不同，其餘位元保留自由度。
   - 掃描自由位元，利用訊息隧道技術 使區塊輸出差異落入預計算查表的目標差異集。
   - 32 位元加法可交換，目標差異可任意順序湊齊，總運算量 2^31.5 到 2^33.2 次 MD5 評估。

最終差異歸零後，兩條 MD5 狀態同步，其後任意共享位元組皆保持雙重碰撞。

📊 **實測數據：單機 16 核心即可重現**

| 目標 | 產出 | 時間（16 CPU 核心） | 備註 |
|------|------|---------------------|------|
| 擴展 SHAttered PDF 至 MD5 碰撞 | shattered-md5-1/2.pdf | < 20 秒 | 含 SAT 求解器首輪 ~5 秒，無需額外 SHA-1 碰撞搜尋 |
| 從零產生 MD5+SHA-0 碰撞 PDF | doc_a/b.pdf (191 KB) | 101.56 秒 | 含 SHA-0 碰撞搜尋與 MD5 後綴構造，無 GPU |
| MD5+SHA-0 1024 路多重碰撞 | chain_1024.json (80 KB) | 600.75 秒 | 10 階串聯產生 1024 個 34 KB 檔案 |
| 升級既有碰撞對 | Joux 2004、Wang 2005、Shambles 等 | 幾秒至數十秒 | 只要前綴等長且 64 位元組對齊即可合併 |

專案提供 `make verify` 驗證所有提交的碰撞對與 1024 路多重碰撞，`make pdfs` 產生新 SHA-0 碰撞 PDF，`merge_identical_suffix.py` 合併任意符合條件的前綴對。

💡 **編輯分析：為何這改寫了「雙重雜湊不可同時碰撞」的教科書認知？**

過去理論攻擊需「串聯數十次完整 SHA-1 碰撞」，算力門檻在叢集級；本工作證明**只要手上有一組現成的 SHA-1 完整碰撞（如 SHAttered），將其擴展為雙重碰撞僅需桌機級算力（2^33 MD5 ≈ 數十億次運算，單機分鐘級）**。這將「理論上可能」拉進「實務上可執行」區間。對仍支援 TLS 1.0/1.1 的舊系統，雖實戰仍需解決 chosen-prefix SHA-1 碰撞與隨機數空間限制，但「雙重雜湊提供安全邊際」的假設已在純密碼學層面被打破。

⚠️ **適用邊界：離實戰攻擊仍有關鍵鴻溝**

- **需現成 SHA-1 完整碰撞前綴**：若攻擊目標需自訂前綴，仍須先完成 chosen-prefix SHA-1 碰撞（Shambles 攻擊約 2^63.4，成本極高）。
- **TLS 交握含隨機數**：RFC 2246/4346 交握記錄混入雙方隨機非預期數值，攻擊者無法控制前綴內容，無法直接套用 identical-suffix 手法。
- **僅針對 MD5+SHA-1/0 串聯模式**：現代協定（TLS 1.2+）改用 HMAC 或單一更強雜湊，不受影響。
- **SHA-0 已棄用**：SHA-0 碰撞成果主要具歷史與教學意義。

🎯 **驗證建議：最小可行復現路徑**

1. 克隆倉庫，執行 `make verify` 確認所有既有碰撞對與多重碰撞有效（需 Python 3 + Poppler）。
2. 執行 `make pdfs` 產生新 MD5+SHA-0 碰撞 PDF，觀察 16 核心約 100 秒完成流程。
3. 取得 SHAttered 原始檔，用 `merge_identical_suffix.py --other-hash sha1` 驗證 20 秒內擴展為 MD5 碰撞。
4. 若評估舊系統風險，請確認：該系統是否使用 TLS 1.0/1.1 且交握雜湊為 MD5+SHA-1 串聯？是否允許攻擊者控制足夠前綴空間植入 SHAttered 前綴？若否，實際風險仍受限於 chosen-prefix 階段。

🔗 **來源**
- 標題：The First Collisions for MD5 + SHA-1 and MD5 + SHA-0
- 作者／機構：kpdyer
- 連結：https://github.com/kpdyer/dualcoll

#Cryptography #HashCollision #MD5 #SHA1 #SHA0 #TLS #SecurityResearch #DualColl #SATSolver #MessageTunneling
