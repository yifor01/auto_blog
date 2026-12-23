---
title: Claude 5.6 kills guaranteed JSON outputs and bills you when it fails
source: Hacker News
url: https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html
evidence_grade: B
insights:
  limitations: JSON 格式正確，也不等於內容可靠 報導引述文件指出，新模型可能為缺少的欄位編造內容、忽略已提供的選填資料，或讓清單只輸出一個項目。因此，格式檢查與內容檢查是不同工作。
    另外，較嚴格的規則可能拒絕過去可用的格式設定；使用過多不同 schema 也可能耗盡組織可用的編譯時間，觸發速率限制或過載錯誤，甚至影響先前已編譯的 schema。
    串流與搜尋引用也需要個別評估 報導指出，串流（streaming）輸出可能更不連續，暫停最長可達 30 秒；結構化輸出搭配內建網路搜尋時，引用也可能完全消失。素材未提供這些情況的發生頻率，因此不能推定每次呼叫都會遇到。
  facts: 失敗回應仍計費，未回傳文字也佔額度 依報導引述的文件： - 不符合 schema 的回應仍會計費，批次工作即使標示為「succeeded」也一樣。
    - 模型在 JSON 或工具呼叫之前產生、但 API 未回傳的文字，也可能計費並佔用回應 token 上限。 - Anthropic 建議將 `max_tokens`
    預算約加倍，以降低輸出被截斷的機會。 素材未提供實際失敗率、費用增幅或測試數據，無法據此估算遷移成本。
  analysis: 遷移同時帶來容量提升與驗證成本 新模型移除了 Claude 5.5 的部分複雜度限制，單次請求的嚴格工具數量上限從 20 提升至 256，對固定預設值的遵循也更好。若團隊需要這些能力，遷移可能有價值；但也需要納入回應檢查、跨平臺錯誤處理與
    token 預算的工程成本。
  validation: 先用相同 schema 比較，再決定是否遷移 建議以相同輸入、schema 和平臺設定，比較現用模型與新模型，分別記錄格式失敗、內容缺漏、工具呼叫、截斷與費用。若應用部署於多個平臺，應分開確認各平臺如何呈現失敗。這是建議的驗證方式，並非素材中已完成的測試。
title_zh: Claude 5.6 結構化輸出不再保證符合格式
tldr: 報導指出，Claude 5.6 的格式失敗仍會計費，呼叫端需檢查結果。
model: gpt-6.1-terra
generated_at: '2026-12-23T22:08:57.760098'
score: 78
---

📌 Claude 5.6 結構化輸出不再保證符合格式

TL;DR：報導指出，Claude 5.6 的格式失敗仍會計費，呼叫端需檢查結果。

🎣 **API 回報成功，不代表拿到了可用的 JSON**

對依賴結構化輸出（Structured Outputs）的應用程式來說，請求成功只是第一關。根據 Notebookcheck 引述的 Anthropic 文件，Claude 5.6 的回應即使未符合指定結構描述（schema），直接 API 仍可能將請求回報為成功，且失敗回應仍會計費。

🤔 **從格式保證轉為必須檢查每次回應**

報導指出，Claude 5.5 之後的模型不再保證輸出符合 schema。這個界線依模型版本編號，而非發布日期判定；Claude 5.5、Fable 5.2 和 Mythos Preview 不受影響。

現有 schema 請求也不會透過別名或預設備援機制，被靜默轉送到較新的模型；開發者必須明確選用。對現有應用而言，遷移與否因此是重要前提。

🧩 **失敗訊號會因平臺而不同**

報導描述了幾種處理差異：

- **直接 API**：請求仍可能回報成功，但回應中包含 `schema_enforcement_failed` 旗標。
- **Amazon Bedrock**：會直接拒絕不符合要求的呼叫。
- **OpenAI 相容設定**：可能將問題錯誤呈現為達到長度上限。

回應可能是空內容、不完整的 JSON，或缺少工具呼叫（tool call）；缺少工具呼叫也可能使後續排定動作無法執行。報導並指出，官方 SDK 不會自動重試，也不會清楚呈現錯誤原因，因此呼叫端需要主動檢查輸出。

⚠️ **JSON 格式正確，也不等於內容可靠**

報導引述文件指出，新模型可能為缺少的欄位編造內容、忽略已提供的選填資料，或讓清單只輸出一個項目。因此，格式檢查與內容檢查是不同工作。

另外，較嚴格的規則可能拒絕過去可用的格式設定；使用過多不同 schema 也可能耗盡組織可用的編譯時間，觸發速率限制或過載錯誤，甚至影響先前已編譯的 schema。

📊 **失敗回應仍計費，未回傳文字也佔額度**

依報導引述的文件：

- 不符合 schema 的回應仍會計費，批次工作即使標示為「succeeded」也一樣。
- 模型在 JSON 或工具呼叫之前產生、但 API 未回傳的文字，也可能計費並佔用回應 token 上限。
- Anthropic 建議將 `max_tokens` 預算約加倍，以降低輸出被截斷的機會。

素材未提供實際失敗率、費用增幅或測試數據，無法據此估算遷移成本。

💡 **遷移同時帶來容量提升與驗證成本**

新模型移除了 Claude 5.5 的部分複雜度限制，單次請求的嚴格工具數量上限從 20 提升至 256，對固定預設值的遵循也更好。若團隊需要這些能力，遷移可能有價值；但也需要納入回應檢查、跨平臺錯誤處理與 token 預算的工程成本。

⚠️ **串流與搜尋引用也需要個別評估**

報導指出，串流（streaming）輸出可能更不連續，暫停最長可達 30 秒；結構化輸出搭配內建網路搜尋時，引用也可能完全消失。素材未提供這些情況的發生頻率，因此不能推定每次呼叫都會遇到。

🎯 **先用相同 schema 比較，再決定是否遷移**

建議以相同輸入、schema 和平臺設定，比較現用模型與新模型，分別記錄格式失敗、內容缺漏、工具呼叫、截斷與費用。若應用部署於多個平臺，應分開確認各平臺如何呈現失敗。這是建議的驗證方式，並非素材中已完成的測試。

🔗 **來源**
- 標題：Claude 5.6 kills guaranteed JSON outputs and bills you when it fails
- 作者／機構：Yuval Goel
- 連結：https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html

#Claude #Anthropic #StructuredOutputs #JSON #Schema #API #LLM #TokenBudget #ErrorHandling #DeveloperTools
