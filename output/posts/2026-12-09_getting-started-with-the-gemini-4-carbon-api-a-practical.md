---
title: 'Getting Started with the Gemini 4 Carbon API: A Practical Python Tutorial'
source: KDnuggets
url: https://www.kdnuggets.com/getting-started-with-the-gemini-4-carbon-api-a-practical-python-tutorial
model: gpt-6.1-terra
generated_at: '2026-12-09T02:52:24.674905'
score: 79
---

📌 Gemini 4 Carbon API 實作入門

TL;DR：用 Python 串接 Gemini API，控制推理程度並整合搜尋、程式執行與結構化輸出。

模型能回答問題，不代表每個任務都需要相同程度的推理，也不代表純文字回覆最適合程式處理。

KDnuggets 的教學以 Python 示範 Gemini 4 Carbon API 的多種功能，從調整思考程度，到搜尋網路、執行程式碼與分析 PDF。

🧩 **先設定 API 金鑰與 Python SDK**

安裝 Google Gen AI Python SDK 與 Pydantic：

```bash
pip install --upgrade google-genai pydantic
```

接著從 Google AI Studio 取得 API 金鑰，存入名為 `GEMINI_API_KEY` 的環境變數。SDK 建立用戶端時會自動讀取該變數：

```python
from google import genai
from google.genai import types

client = genai.Client()
MODEL = "gemini-4-carbon"
```

文章提醒，Gemini 4 Carbon 需要付費 API 存取權限；執行範例前，須啟用帳單並為帳戶加值。

🧩 **以思考程度控制推理用量**

API 提供 `LOW`、`MEDIUM`、`HIGH` 三種思考程度，預設為 `MEDIUM`。教學使用 `HIGH` 處理較複雜的程式設計問題：

```python
response = client.models.generate_content(
    model=MODEL,
    contents=(
        "Explain why retrying a failed background job can cause "
        "duplicate side effects. Suggest three ways to prevent this "
        "in Python applications. Keep it under 150 words."
    ),
    config=types.GenerateContentConfig(
        thinking_config=types.ThinkingConfig(
            thinking_level="HIGH"
        ),
    ),
)

print(response.text)
```

範例回覆指出，背景工作若已產生外部副作用、卻在完成前失敗，重試時可能重複執行這些動作。回覆建議採用冪等鍵（idempotency keys）、更細粒度的任務，以及資料庫鎖定與狀態檢查。

對較簡單的任務，文章建議改用 `LOW` 或 `MEDIUM`，以節省時間與 token。

🧩 **搜尋與程式執行可作為內建工具啟用**

在 `GenerateContentConfig` 的 `tools` 中，可以指定模型使用的工具。例如，以下設定啟用 Google Search：

```python
response = client.models.generate_content(
    model=MODEL,
    contents=(
        "Find three recent developments in open-source AI coding "
        "agents. Give three short bullets with source references."
    ),
    config=types.GenerateContentConfig(
        tools=[types.Tool(google_search=types.GoogleSearch())],
        thinking_config=types.ThinkingConfig(thinking_level="LOW"),
    ),
)

print(response.text)
```

教學中的搜尋範例回傳了近期動態與來源名稱，適合用於需要查詢最新資訊的研究助理；工程師仍可依來源名稱進一步查證。

若要讓模型執行 Python，則可在 `tools` 中使用：

```python
types.Tool(code_execution=types.ToolCodeExecution())
```

教學以計算前 100 個質數及其統計值為例。文章指出，API 除了最終答案，也回傳了執行的程式碼與執行結果，因此筆記本顯示了非文字回應部分的警告。

🧩 **用 Pydantic 定義 JSON 回傳結構**

應用程式需要的不一定是長篇文字。教學以 Pydantic 定義摘要、問題與建議三個欄位，再將模型設定為回傳 JSON：

```python
from pydantic import BaseModel

class Analysis(BaseModel):
    summary: str
    issues: list[str]
    recommendations: list[str]

response = client.models.generate_content(
    model=MODEL,
    contents=(
        "Review the security risks of using eval() on untrusted "
        "Python input. Keep each field brief."
    ),
    config=types.GenerateContentConfig(
        response_mime_type="application/json",
        response_schema=Analysis,
        thinking_config=types.ThinkingConfig(thinking_level="LOW"),
    ),
)

print(response.parsed)
```

範例回傳了組織好的安全分析，包括使用 `eval()` 處理不受信任輸入的風險與替代建議。透過 `response.parsed`，程式可以取得解析後的結果。

💡 **PDF 分析與長時間任務也在功能範圍內**

教學指出，Gemini 4 Carbon 支援圖片、PDF、音訊與影片。PDF 範例將文件位元組以 `types.Part.from_bytes` 包裝，並指定 `application/pdf`，再搭配文字提示要求模型摘要。

文章也提到支援長時間執行的背景任務，但提供的摘錄未包含該功能的實作範例。

🎯 **依任務需求選擇設定與工具**

開始整合時，可以先判斷任務需要的是較深入的推理、最新網路資訊、實際執行 Python，還是固定格式的輸出，再配置對應的思考程度或工具。處理程式執行結果時，也要留意回應可能包含最終文字以外的內容。

🔗 **來源**
- 標題：Getting Started with the Gemini 4 Carbon API: A Practical Python Tutorial
- 作者／機構：Abid Ali Awan／KDnuggets
- 連結：https://www.kdnuggets.com/getting-started-with-the-gemini-4-carbon-api-a-practical-python-tutorial

#Gemini #GeminiAPI #Python #GoogleGenAI #ThinkingLevels #GoogleSearch #CodeExecution #StructuredOutput #Pydantic #MultimodalAI
