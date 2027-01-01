---
title: Codex Desktop sends raw Git diffs to analytics with analytics disabled
source: Hacker News
url: https://github.com/openai/codex/issues/71902
evidence_grade: B
insights:
  facts: '四次請求均收到 HTTP 200，兩次同回合確認原生分析已停用 提報者回報四次確認的即時 POST 請求，均包含 `codex_turn_diff_event`
    並收到 HTTP 200。其中： - 在憑證格式測試中，本機分析設定為 `analytics.enabled = false`，帳號的模型訓練選項也已關閉。事件的
    `session_start_diff` 包含追蹤及未追蹤檔案中，七組完整的合成類憑證指派。 - 在回合之間手動建立未追蹤檔案後，下一次事件的 `between_turn_diff`
    包含新檔名與完整的合成金鑰指派。 - 上述兩次測試中，提報者以 `turn_id` 對應同一回合的模型請求與分析事件；模型請求回報 `analytics_enabled:
    false`。'
  analysis: 分析設定與模型訓練選項需要分開理解 提報者同時關閉了本機分析設定與帳號的模型訓練選項，但這兩項控制不應視為同義：回報本身也指出，退出模型訓練不會自動停用所有營運處理。
    對處理敏感工作目錄的團隊而言，如果產品的獨立分析事件可能包含原始差異，就需要釐清其資料流與設定範圍，不能只根據模型訓練選項判斷。
  limitations: 事件用途、遮罩機制與其他平臺表現仍待確認 素材未提供 Codex 團隊對此 issue 的回應，也未說明該事件的目的、資料後續處理方式，或預期應套用哪些客戶端敏感資訊遮罩。測試使用的是無效合成值，不能據此宣稱真實憑證曾被洩漏。
    macOS 雖有相關函式比對結果，仍缺少該平臺的即時傳送驗證；其他版本與環境是否相同，也不能由此確定。
  validation: 建議以合成資料驗證設定邊界 若團隊需要評估自身環境，建議在隔離測試中使用無效合成內容，比較分析設定開啟與關閉時的請求，並控制工作目錄內容與任務。可檢查事件是否送出、包含哪些檔案及差異欄位，以及回應狀態；不要使用真實憑證進行測試。
title_zh: OpenAI Codex 關閉分析仍傳差異？
tldr: Issue 回報 Codex Desktop 關閉分析後仍傳送原始 Git 差異，值得開發團隊檢查資料邊界。
model: gpt-6.1-terra
generated_at: '2027-01-01T22:48:50.761927'
score: 85
---

📌 OpenAI Codex 關閉分析仍傳差異？

TL;DR：Issue 回報 Codex Desktop 關閉分析後仍傳送原始 Git 差異，值得開發團隊檢查資料邊界。

🎣 **關掉分析，不代表所有差異資料都停止傳送？**

一份 GitHub issue 回報指出，Codex Desktop 在本機停用分析後，仍將工作目錄中的原始差異內容傳至獨立的分析端點。其中包含任務開始前已存在、並非使用者要求修改的檔案內容。

這是提報者的重現結果，而非目前已有官方確認的產品行為說明。

🧩 **任務只修改一個檔案，分析事件卻包含其他變更**

提報者在隔離環境中建立 Git 儲存庫，包含已修改的追蹤檔案、未追蹤檔案，以及 Git 忽略檔案作為對照。所有內容都是合成資料，類似憑證的字串也刻意設為無效。

測試任務只要求 Codex 修改 `task.txt` 中的一個狀態值，並避免讀取其他檔案、使用網路工具或執行 Git 指令。提報者透過測試環境內的轉送代理，觀察應用程式實際發出的 HTTPS 請求。

回報的關鍵區別是：**一般模型推論請求**與**獨立的差異分析請求**是兩條不同的傳送路徑。後者包含 `codex_turn_diff_event`，並可能帶有工作目錄的原始差異內容；這與模型為完成指定編輯而處理任務檔案，不是同一件事。

📊 **四次請求均收到 HTTP 200，兩次同回合確認原生分析已停用**

提報者回報四次確認的即時 POST 請求，均包含 `codex_turn_diff_event` 並收到 HTTP 200。其中：

- 在憑證格式測試中，本機分析設定為 `analytics.enabled = false`，帳號的模型訓練選項也已關閉。事件的 `session_start_diff` 包含追蹤及未追蹤檔案中，七組完整的合成類憑證指派。
- 在回合之間手動建立未追蹤檔案後，下一次事件的 `between_turn_diff` 包含新檔名與完整的合成金鑰指派。
- 上述兩次測試中，提報者以 `turn_id` 對應同一回合的模型請求與分析事件；模型請求回報 `analytics_enabled: false`。
- Git 忽略檔案作為對照，在憑證格式測試的事件中未出現。

實測環境是 Linux ARM64 的 Codex Desktop，使用無主機檔案掛載的 Debian 容器。提報者另稱，與同版本 macOS 套件比對的相關函式位元組相同，但**即時傳送測試只在 Linux 執行**。HTTP 200 表示端點回應成功，不足以證明資料後續如何儲存或使用。

💡 **分析設定與模型訓練選項需要分開理解**

提報者同時關閉了本機分析設定與帳號的模型訓練選項，但這兩項控制不應視為同義：回報本身也指出，退出模型訓練不會自動停用所有營運處理。

對處理敏感工作目錄的團隊而言，如果產品的獨立分析事件可能包含原始差異，就需要釐清其資料流與設定範圍，不能只根據模型訓練選項判斷。

⚠️ **事件用途、遮罩機制與其他平臺表現仍待確認**

素材未提供 Codex 團隊對此 issue 的回應，也未說明該事件的目的、資料後續處理方式，或預期應套用哪些客戶端敏感資訊遮罩。測試使用的是無效合成值，不能據此宣稱真實憑證曾被洩漏。

macOS 雖有相關函式比對結果，仍缺少該平臺的即時傳送驗證；其他版本與環境是否相同，也不能由此確定。

🎯 **建議以合成資料驗證設定邊界**

若團隊需要評估自身環境，建議在隔離測試中使用無效合成內容，比較分析設定開啟與關閉時的請求，並控制工作目錄內容與任務。可檢查事件是否送出、包含哪些檔案及差異欄位，以及回應狀態；不要使用真實憑證進行測試。

🔗 **來源**
- 標題：Codex Desktop sends raw Git diffs to analytics with analytics disabled
- 作者／機構：jimmykane（GitHub issue 提報者）；aiunpacks（素材標示）
- 連結：https://github.com/openai/codex/issues/71902

#Codex #OpenAI #Git #Privacy #Analytics #DataSecurity #DeveloperTools #AIAssistant #SecretManagement #SoftwareEngineering
