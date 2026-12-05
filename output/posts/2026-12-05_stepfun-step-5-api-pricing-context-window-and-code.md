---
title: 'StepFun Step 5 API: pricing, context window and code'
source: Together AI
url: https://www.together.ai/blog/step-5-api
model: gpt-6.1-terra
generated_at: '2026-12-05T23:25:14.702534'
score: 73
---

📌 Step 5 API：長上下文與成本解析

TL;DR：Step 5 支援百萬 token 上下文，快取可降低重複輸入成本。

🎣 **長文件能放進上下文，不代表每次都得付完整輸入費**

StepFun 的 Step 5 支援文字與圖片輸入，上下文視窗達 1,048,576 tokens。在 Together AI 上使用時，除了輸入與輸出 token，是否命中快取也會影響成本。

🧩 **Step 5 支援工具呼叫與推理內容回傳**

StepFun 將 Step 5 定位為面向代理式工作（agentic work）的旗艦模型。透過 Together Serverless Inference 呼叫時，使用的模型字串為 `stepfun-ai/Step-5`。

模型輸出文字，並支援函式呼叫（function calling）。當模型在回答前進行推理，回覆會在答案旁的 `reasoning_content` 欄位提供推理內容；每次回覆的 `usage` 區塊則會報告 token 用量。

📊 **輸出每百萬 tokens 收費 2.70 美元**

Together AI 的 Step 5 API 價格如下：

| Token 類型 | 每 100 萬 tokens 價格 |
|---|---:|
| 輸入 | 1.00 美元 |
| 快取輸入 | 0.10 美元 |
| 輸出 | 2.70 美元 |

輸出計費包含推理 tokens。以 10,000 個輸入 tokens、2,000 個輸出 tokens 為例，一次請求成本為 0.0154 美元。

如果首次讀取一份 200,000-token 文件，並產生 2,000 個輸出 tokens，成本為 0.2054 美元。對同一份文件提出新問題時，若假設 95% 的輸入命中快取、輸出仍為 2,000 tokens，成本則為 0.0344 美元。

💡 **把參考資料放在提示詞開頭，有助於重用快取**

提示詞快取（prompt caching）會自動運作：當新請求以先前請求相同的 tokens 開頭，共用前綴可從快取讀取，並以較低的快取輸入費率計費。因此，Together AI 建議把參考資料放在提示詞開頭，將問題放在結尾。

Together AI 測試了 9 組請求，共 60 次後續呼叫，其中 52 次約有 95% 的輸入 tokens 從快取讀取。快取採盡力而為（best effort）機制，並非保證命中；快取項目通常保留約一小時。實際命中量可查看回覆的 `usage` 區塊。

🧩 **透過 Python SDK 發送聊天請求**

先安裝 Together Python SDK：

```bash
pip install together
```

設定 `TOGETHER_API_KEY` 環境變數後，即可呼叫模型：

```python
from together import Together

client = Together()

response = client.chat.completions.create(
    model="stepfun-ai/Step-5",
    messages=[
        {
            "role": "user",
            "content": (
                "Write a SQL query that returns the five customers "
                "with the highest total order value from tables "
                "customers(id, name) and orders(id, customer_id, total)."
            ),
        }
    ],
)

print(response.choices[0].message.content)
print(response.usage)
```

若使用工具呼叫，Together AI 的流程是將模型回傳的工具呼叫加入對話紀錄，再為每個呼叫加入對應的工具訊息，持續呼叫模型直到它以文字回答。

📊 **StepFun 自評：Step 5 分數提高，每項任務輸出減少**

以下數據由 StepFun 在其評估中回報，與前一版本 Step 5 Preview 比較：

| 評估 | Step 5 Preview | Step 5 | 每項任務輸出 tokens 變化 |
|---|---:|---:|---:|
| Artificial Analysis Intelligence Index | 29 | 40 | 減少 53% |
| Terminal-Bench，任務成功率 | 33.8% | 44.4% | 減少 63% |
| DeepSWE | 62.0% | 74.8% | 減少 45% |

這些數字是 StepFun 的評估結果；實際任務的輸出用量仍需加總各次請求回傳的 `completion_tokens`。

🎯 **實務上先量測用量，再估算長文件成本**

可先把穩定的參考內容置於提示詞開頭，並記錄 `usage` 中的快取與輸出 tokens。由於推理也計入輸出費用、快取又不保證命中，使用實際請求數據估算，會比只看文件長度更有參考價值。

🔗 **來源**
- 標題：StepFun Step 5 API: pricing, context window and code
- 作者／機構：Together AI
- 連結：https://www.together.ai/blog/step-5-api

#StepFun #Step5 #TogetherAI #LLM #API #LongContext #PromptCaching #FunctionCalling #AgenticAI #MultimodalAI
