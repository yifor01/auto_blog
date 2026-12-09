---
title: 5 Useful Python Scripts to Automate Your LLM Tool-Calling Workflow
source: KDnuggets
url: https://www.kdnuggets.com/5-useful-python-scripts-to-automate-your-llm-tool-calling-workflow
model: gpt-6.1-terra
generated_at: '2026-12-09T02:51:29.173858'
score: 85
---

📌 五支 Python 腳本簡化 LLM 工具呼叫

TL;DR：五支離線腳本涵蓋工具描述產生、檢查與呼叫驗證，減少手動維護。

🎣 函式參數一改，LLM 的工具描述卻忘了更新，呼叫就可能失敗。而函式名稱、型別與預設值，原本就已經寫在 Python 程式碼裡。

KDnuggets 介紹的五支腳本，將這些資訊用於工具描述的產生、轉換、檢查與執行。文章指出，腳本可用 Python 標準函式庫離線執行，且每支都有 `--demo` 模式。

🧩 **從函式直接產生工具 Schema**

第一支腳本匯入 Python 檔案，將公開函式轉成工具定義：

- 函式名稱作為工具名稱；文件字串（docstring）的第一段作為描述。
- 參數描述取自文件字串；型別提示（type hints）轉成 JSON Schema 型別。
- 沒有預設值的參數標記為必填。

腳本支援 `Optional`、`Literal`、`Enum`、容器型別等註記，也能處理 Google 與 Sphinx 格式的文件字串。無法表示為 JSON 的預設值會被跳過並產生警告。

⚠️ **匯入模組會執行頂層程式碼**

第一支腳本需要匯入模組，因此應只用於可信任的程式碼。如果不希望掃描時執行程式，可以改用第二支靜態掃描腳本。

🧩 **靜態掃描專案，不必匯入模組**

靜態掃描器使用 Python 的 `ast` 模組解析語法樹，掃描資料夾中的 Python 檔案並建立工具清單，不會匯入或執行檔案。

它會略過測試、虛擬環境與建置資料夾，遵守 `__all__`，也能只收錄帶有指定裝飾器的函式。無法解析的檔案會被回報並略過；無法在不執行程式的情況下確定的型別則不加限制，並產生警告。

🧩 **用同一份清單匯出不同供應商格式**

第三支腳本從中立格式的工具清單，匯出 OpenAI Chat Completions、OpenAI Responses、Anthropic 或 Model Context Protocol（MCP）的工具格式，減少維護多份描述的工作。

它的 `--strict` 選項會依 OpenAI 的 structured-output 規則改寫 Schema：將所有屬性列為必填、把 `additionalProperties` 設為 `false`，並讓原本選填的參數可為 `null`。預設值會移到參數描述中；無法用該模式表達的自由格式物件則會被回報。

文章也提醒，供應商規則可能變動，使用前仍應確認目前要求。

📊 **在部署前找出描述品質與破壞性變更**

第四支腳本檢查工具清單的名稱、描述與 Schema，並可與舊版清單比較：

- 無效或重複的名稱會列為錯誤；缺少描述、名稱模糊或型別未明確指定等問題會產生警告。
- 移除工具或參數、變更型別、移除 enum 值，以及將參數改為必填，會被列為破壞性變更。
- 有錯誤或破壞性變更時，腳本以狀態碼 1 結束；加上 `--fail-on-warnings` 後，警告也會使檢查失敗。

因此，它可以作為持續整合（CI）流程中的檢查關卡。

🧩 **執行工具前先驗證模型回傳的參數**

最後一支腳本讀取 OpenAI Chat、OpenAI Responses 或 Anthropic 回應中的工具呼叫，依清單檢查後執行對應函式，並將結果轉成可附加至對話的格式。

可修正的問題，例如整數以字串 `"3"` 傳入，會被修正並回報；無法修正的問題則回傳明確錯誤，讓模型能讀取並處理。

🎯 **把工具定義與呼叫檢查納入開發流程**

對工程師而言，這組腳本提供了一條具體流程：從函式或靜態掃描建立清單 → 匯出所需格式 → 在 CI 檢查品質與相容性 → 驗證模型回傳的呼叫。選擇掃描方式時，應先考量是否能信任並匯入目標模組。

🔗 **來源**
- 標題：5 Useful Python Scripts to Automate Your LLM Tool-Calling Workflow
- 作者／機構：Bala Priya C／KDnuggets
- 連結：https://www.kdnuggets.com/5-useful-python-scripts-to-automate-your-llm-tool-calling-workflow

#Python #LLM #ToolCalling #FunctionCalling #JSONSchema #StaticAnalysis #MCP #Automation #ContinuousIntegration #Validation
