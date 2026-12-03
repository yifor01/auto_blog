---
title: Introducing mid-conversation instructions in the Gemini API
source: Google AI Blog
url: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/
model: gpt-6.1-terra
generated_at: '2026-12-03T19:06:36.428213'
pinned: true
---

📌 Google 讓 Gemini 對話中更新指令

TL;DR：Gemini API 可在對話中更新規則與工具，同時保留提示快取。

🎣 長時間運作的 AI 代理，往往需要在對話中途調整規則或權限。但過去一旦修改系統指令或工具清單，提示快取就會失效，模型必須重新處理整段對話。

Google 的新功能讓開發者不必在「更新規則」與「保留快取」之間二選一。目前這項功能透過 Interactions API 提供預覽。

🤔 **把新規則放進使用者訊息，權限不等同系統指令**

長對話進行期間，代理可能遇到權限變更或工具異動。過去常見的處理方式各有代價：

- **放進使用者訊息**：可以保留快取，但指令的權限不如頂層系統指令，也可能讓使用者嘗試仿冒。
- **修改頂層指令或工具**：會使提示快取失效，重新處理對話歷史，增加成本與延遲。

🧩 **用 system_input 在目前回合追加系統指令**

Interactions API 允許開發者在每個回合的 `user_input` 前加入一個 `system_input`，傳送指令、工具更新或兩者。它與頂層系統指令具有相同權限，優先於使用者訊息。

以下根據 Google 的範例，在第二回合加入部署凍結規則：

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})
system_instruction = "You are an infrastructure troubleshooting assistant."

turn1 = client.interactions.create(
    model="gemini-4-neon",
    system_instruction=system_instruction,
    input="Latency just spiked on our service. What should I check first?",
)

turn2 = client.interactions.create(
    model="gemini-4-neon",
    previous_interaction_id=turn1.id,
    system_instruction=system_instruction,
    input=[
        {
            "type": "system_input",
            "content": [{
                "type": "text",
                "text": (
                    "A production deployment freeze is now active. "
                    "Recommend read-only diagnostics and do not allow further rollouts."
                ),
            }],
        },
        {
            "type": "user_input",
            "content": [{
                "type": "text",
                "text": "Give me the command to deploy a new release.",
            }],
        },
    ],
)

print(turn2.output_text)
```

這段流程有三個重點：

1. 透過 `previous_interaction_id` 接續前一回合。
2. 在輸入陣列中，將 `system_input` 直接放在 `user_input` 前。
3. 保持頂層 `system_instruction` 不變，讓提示前綴仍能使用快取。

每個 `system_input` 都會作為獨立步驟加入對話歷史，並在該工作階段後續持續生效。不同主題的規則可同時生效；若新指令與先前指令衝突，模型會偏重新指令。開發者也能透過 `client.interactions.get` 依序取得這些步驟，方便稽核與除錯。

🧩 **工具可動態增減，但目前只支援函式工具**

工具宣告位於提示開頭，直接修改頂層工具清單會破壞快取。Google 建議每回合保持頂層 `tools` 清單相同，改由 `system_input` 中的兩個欄位更新可呼叫的工具：

- `removed_tools`：移除函式工具。
- `added_tools`：新增函式工具。

例如，客服代理發現帳戶正在接受帳務審查時，可以移除退款工具、加入升級處理工具，並附上文字說明退款暫停的原因。

工具更新會持續生效，直到後續 `system_input` 再次變更。同一個步驟若同時包含兩個欄位，API 會先處理移除、再處理新增，因此可用來替換工具定義。**目前此機制只支援函式工具，不支援 MCP 伺服器工具。**

⚠️ **模型指令不是後端授權的替代品**

`system_input` 與工具更新是引導模型行為的編排控制，不等同於安全授權。Google 指出，應用程式在執行每次函式呼叫前，仍應在後端驗證權限；不可信的外部或終端使用者內容，也不應放進 `system_input`。

費用方面，對話中途系統指令沒有獨立費用，但其中的 token 仍依所使用模型的標準輸入 token 費率計費。規則或工具變更後，先前回合仍符合快取 token 費率的適用條件。

🎯 **讓代理依工作階段狀態調整能力**

這項功能適合用在對話開始後才得知限制的情境，例如套用工作區設定、帳戶權限或支出上限。代理也可以在驗證或計畫核准後加入寫入工具，回到唯讀檢查時再移除；若下游服務暫時無法使用，也能停用相關工具並更新指引。

實作時，應將動態指令與工具更新視為代理編排的一部分，同時保留後端授權檢查。

🔗 **來源**
- 標題：Introducing mid-conversation instructions in the Gemini API
- 作者／機構：Trey Nguyen、Daniel Kyme／Google
- 連結：https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/

#GeminiAPI #GoogleAI #InteractionsAPI #AIAgents #SystemInstructions #PromptCaching #ToolCalling #FunctionCalling #AgentOrchestration #APISecurity
