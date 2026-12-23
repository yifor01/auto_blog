---
title: 'Rattle, Anthropic''s new language: 70% from open source, under 6% net-new
  code?'
source: Hacker News
url: https://www.garygitton.com/notes/rattle-lineage-audit
evidence_grade: B
insights:
  facts: 約七成被歸類為移植或上游相關工作 以下是作者對完整程式庫約 1,328 萬行的分類，使用的是行數佔比，並非執行效能或品質指標： - 70.3%，約
    933 萬行：移植或重新實作開源程式碼與形式化規格。其中約 690 萬行屬翻譯或移植。 - 29.7%，約 395 萬行：新產生的 Rattle 證明，以及測試與文件。
    - 作者另將約 77.3 萬行標為全新編譯器架構，約佔完整程式庫的 5.8%。 作者指出，標準行數工具看到的 Rust 約 105 萬行是原始碼行數（SLOC），而完整程式庫的
    1,328 萬行採完整行數計算，兩者不能直接視為相同統計口徑。
  analysis: 溯源需要搭配多種證據 如果團隊要稽核跨語言移植，單靠文字掃描可能不足：翻譯與改寫會降低字面相似度，因此還需要檢查檔案結構、上游致謝及具體實作對照。相對地，這類判讀也需要人工檢視，其分類依據應能供他人核對。
  limitations: 行數佔比不能直接衡量創新程度 素材沒有提供各類來源判定的完整準則，也沒有提供編譯器架構行數與其他分類之間的詳細歸屬。因此，不能直接把「不到
    6%」解讀為整個專案的創新程度，或據此判定程式碼品質與驗證效果。
  validation: 建議先固定範圍，再重現比對 若要驗證這份稽核，建議固定相同提交版本、檔案範圍與上游版本，分別重跑行數統計及正規化文字比對；再抽查被歸類為移植或重新實作的檔案，記錄可核對的來源證據。比較時應分開呈現完整行數、SLOC
    與字面匹配率。
title_zh: Anthropic Rattle 開源溯源解析
tldr: 一項程式碼稽核顯示，文字比對不足以辨識跨語言移植。
evidence:
- claim: '- 70.3%，約 933 萬行：移植或重新實作開源程式碼與形式化規格。其中約 690 萬行屬翻譯或移植。'
  excerpt: Auditing all 57,870 regular files against 68 upstream repositories shows
    70.3% comes from open-source ports and formal specs while 29.7% is newly generated
    Rattle proofs and tests.
- claim: '- 29.7%，約 395 萬行：新產生的 Rattle 證明，以及測試與文件。'
  excerpt: Auditing all 57,870 regular files against 68 upstream repositories shows
    70.3% comes from open-source ports and formal specs while 29.7% is newly generated
    Rattle proofs and tests.
- claim: '- 作者另將約 77.3 萬行標為全新編譯器架構，約佔完整程式庫的 5.8%。'
  excerpt: 68 repos · 0 GPL files copied 70.3% From 204+ OSS & Coq/Lean projects 52.0%
    translated/ported (6.90M) + 18.3% re-impl/Coq/x86 (2.43M) 29.7% New Rattle proofs
    & tests 20.4% AI .antt proofs (2.71M) + 9.3% tests/docs (1.24M); ~5.8% (773k)
    net-new compiler architecture rattle_sources_archive.zip (archive + offline INDEX.html
    (1.8 MB)) third_party_204_inventory.tsv (204-repo table) 1.
- claim: 作者在排除 Mathlib4 的核心範圍內，將 445 萬個正規化的四行區塊與 68 個程式庫比對，找到 121 個相符區塊，報告為約 0.003%
    的字面重疊率。這個數字衡量的是該比對方式找到的相同文字，不是整個程式庫的開源來源佔比。
  excerpt: Text scanners see just 0.003% literal overlap across that rewritten code,
    and one 668-entry table ( powers.rt ) slipped through outside third_party/ .
- claim: 素材沒有提供各類來源判定的完整準則，也沒有提供編譯器架構行數與其他分類之間的詳細歸屬。因此，不能直接把「不到 6%」解讀為整個專案的創新程度，或據此判定程式碼品質與驗證效果。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-23T22:12:16.945405'
score: 70
---

📌 Anthropic Rattle 開源溯源解析

TL;DR：一項程式碼稽核顯示，文字比對不足以辨識跨語言移植。

🎣 一個超過千萬行的程式庫，用一般行數工具卻只看到約百萬行 Rust。這不只是統計落差：當程式碼與形式化證明被翻譯到新語言，原始文字比對也可能看不出其上游來源。

這份由 garygitton 發表的稽核，分析 Anthropic 的 Rattle 程式庫，試圖區分開源移植、重新實作，以及新產生的證明與測試。

🧩 **先辨識檔案類型，再追查上游來源**

Rattle 程式庫包含新語言、Rust 編譯器及形式化證明檢查器。作者指出，最初使用一般行數工具時，只看到約 105 萬行 Rust 原始碼；工具未納入 Rattle 自訂的 `.rt` 與 `.antt` 副檔名。

稽核分析了指定提交版本的 57,870 個一般檔案，並比對 68 個上游程式庫。作者也建立了涵蓋 204 個開源程式庫的清單：其中 77 個有移植或匹配的程式碼，另有 127 個僅屬授權或設計致謝。

與只搜尋相同文字不同，這份稽核也把**移植、重新實作與形式化規格**納入來源分類。這使跨語言改寫可能被納入盤點，但分類結果仍取決於作者採用的判斷方式。

📊 **約七成被歸類為移植或上游相關工作**

以下是作者對完整程式庫約 1,328 萬行的分類，使用的是行數佔比，並非執行效能或品質指標：

- **70.3%，約 933 萬行**：移植或重新實作開源程式碼與形式化規格。其中約 690 萬行屬翻譯或移植。
- **29.7%，約 395 萬行**：新產生的 Rattle 證明，以及測試與文件。
- 作者另將約 77.3 萬行標為全新編譯器架構，約佔完整程式庫的 5.8%。

作者指出，標準行數工具看到的 Rust 約 105 萬行是原始碼行數（SLOC），而完整程式庫的 1,328 萬行採完整行數計算，兩者不能直接視為相同統計口徑。

🤔 **低文字重疊率，不代表沒有上游淵源**

作者在排除 Mathlib4 的核心範圍內，將 445 萬個正規化的四行區塊與 68 個程式庫比對，找到 121 個相符區塊，報告為約 0.003% 的字面重疊率。這個數字衡量的是該比對方式找到的相同文字，**不是整個程式庫的開源來源佔比**。

一個具體例子是浮點數解析相關的 `powers.rt`：作者指出，其 668 筆常數中有 653 筆與上游 fast_float 的表格相符，但該檔案位於 `third_party/` 之外，且未列在相關 NOTICE 致謝項下。作者將此描述為來源標註缺口，並表示未發現複製 GPL 或 AGPL 檔案；這些是稽核作者的判斷，不應僅憑摘要視為獨立法律結論。

💡 **溯源需要搭配多種證據**

如果團隊要稽核跨語言移植，單靠文字掃描可能不足：翻譯與改寫會降低字面相似度，因此還需要檢查檔案結構、上游致謝及具體實作對照。相對地，這類判讀也需要人工檢視，其分類依據應能供他人核對。

⚠️ **行數佔比不能直接衡量創新程度**

素材沒有提供各類來源判定的完整準則，也沒有提供編譯器架構行數與其他分類之間的詳細歸屬。因此，不能直接把「不到 6%」解讀為整個專案的創新程度，或據此判定程式碼品質與驗證效果。

🎯 **建議先固定範圍，再重現比對**

若要驗證這份稽核，建議固定相同提交版本、檔案範圍與上游版本，分別重跑行數統計及正規化文字比對；再抽查被歸類為移植或重新實作的檔案，記錄可核對的來源證據。比較時應分開呈現完整行數、SLOC 與字面匹配率。

🔗 **來源**
- 標題：Rattle, Anthropic's new language: 70% from open source, under 6% net-new code?
- 作者／機構：garygitton
- 連結：https://www.garygitton.com/notes/rattle-lineage-audit

#Anthropic #Rattle #OpenSource #CodeProvenance #FormalVerification #Compiler #Rust #StaticAnalysis #SoftwareLicensing #LLM
