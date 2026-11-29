---
title: Google Antigravity ACP using "custom-agent" consumes 4x quota per token
source: Hacker News
url: https://github.com/google-antigravity/antigravity-cli/issues/1890
model: gpt-6.1-terra
generated_at: '2026-11-29T23:13:13.716503'
score: 76
---

📌 Google 自訂代理額度耗用增四倍？

TL;DR：Issue 回報自訂代理在新版 ACP 的額度耗用異常，值得檢查版本與用量。

🎣 相同模型、相同提示詞，更新 CLI 後額度消耗可能大幅增加；但拿掉自訂代理參數，現象又消失了。

Google Antigravity CLI 的一則 GitHub Issue 回報，1.5.17 透過 ACP 執行自訂代理時，按 token 用量換算的 Gemini 額度耗用約為 1.5.16 的四倍。目前這是提報者的觀察，**是否為回歸問題或有意變更仍未確認**。

🤔 **差異出現在自訂代理，而非預設代理**

提報者使用 Linux x86_64、consumer OAuth 方案與 Gemini 模型，比較 Antigravity CLI 1.5.16 和 1.5.17。每次執行都使用單一隔離程序，沒有並行工作階段。

回報指出：

- 使用 `agy acp --agent notools-custom` 時，1.5.17 的每週與 5 小時額度耗用，經 token 用量換算後約為 1.5.16 的四倍。
- 不加 `--agent`、改用預設代理時，兩個版本的換算結果相同。
- 提報者表示，1.5.17 的發行說明沒有提到自訂代理的四倍倍率。

🧩 **最小重現排除工具與自訂元件**

為了縮小測試範圍，提報者建立了一個提示詞極短、不使用工具的自訂代理，並停用自訂項目繼承與預設元件：

```yaml
---
name: notools-custom
description: Minimal custom agent with no tools
mainAgent: true
subagent: false
tools: []
inheritCustomizations: false
excludeDefaultComponents: true
---
You are a terse assistant. Answer directly.
```

重現流程的重點如下：

1. 用 `AGY_CLI_DISABLE_AUTO_UPDATE=1 agy -p "/usage" --output-format json` 讀取額度，直到連續兩次讀值一致。
2. 透過 headless stdio ACP 用戶端啟動代理，依序執行初始化、驗證、建立工作階段、設定模型與送出提示詞。
3. 使用 Gemini 4 Neon（XHigh），每次在提示詞中加入新的 UUID，避免快取影響。
4. 再次讀取額度至數值穩定，並與工作階段資料庫 `gen_metadata` 記錄的 token 用量比較。
5. 分別測試 1.5.16、1.5.17，以及不指定自訂代理的對照組。

📊 **自訂代理的換算耗用約為 4.001 倍**

提報者依未快取輸入每百萬 token 3 美元、輸出每百萬 token 15 美元，將各次用量換算成 API 等價金額。新工作階段的快取 token 數為零。

| 執行方式 | 版本 | 每週額度變化 | API 等價金額／每週百分點 | 相對耗用 |
|---|---|---:|---:|---:|
| 自訂代理 | 1.5.16 | 0.006470 個百分點 | 6.0022 美元 | 1.00 倍 |
| 自訂代理 | 1.5.17 | 0.032133 個百分點 | 1.5001 美元 | 4.001 倍 |
| 預設代理 | 1.5.16、1.5.17 | 各次不同 | 約 6 美元 | 1.00 倍 |

這裡的四倍是依輸入與輸出 token 的 API 等價金額正規化後比較，並非直接比較兩次總 token 數。提報者也觀察到，5 小時額度的換算耗用呈現相同的四倍差異。

⚠️ **重現線索明確，原因仍待釐清**

提報者指出，每次執行都沒有使用工具、安全監控呼叫、HTTP 429 或對話恢復；日誌中則各有兩次 `streamGenerateContent` 呼叫，分別用於標題產生與主要回合。

這些觀察有助於區分其他已回報的額度耗用問題，但素材並未確認四倍差異的根因，也沒有提供修復方式。表格中的自訂代理比較各只有一次執行紀錄，結果仍需進一步確認。

🎯 **比對額度時，同時記錄版本與代理設定**

使用 ACP 自訂代理的工程師，可以參考這份重現流程，分別記錄 CLI 版本、代理設定、token 用量，以及執行前後的每週與 5 小時額度。加入預設代理作為對照，有助於判斷異常是否只出現在自訂代理路徑。

🔗 **來源**
- 標題：Google Antigravity ACP using "custom-agent" consumes 4x quota per token
- 作者／機構：bloopernova；Issue 提報者：mascarenhas
- 連結：https://github.com/google-antigravity/antigravity-cli/issues/1890

#GoogleAntigravity #ACP #CustomAgent #Gemini #CLI #Quota #TokenUsage #Regression #Debugging #AIEngineering
