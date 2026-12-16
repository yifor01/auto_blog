---
title: 'Gemini Decision 2: A frontier decision model'
source: Google DeepMind
url: https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model/
evidence_grade: A
insights:
  facts: 決策指數為 79 分，延遲與成本仍須看測試條件 以下數據均由 Google 在文章中提供： - Artificial Analysis Decision
    Index：Gemini Decision 2 得分 79，並列第一；Google 同時稱提升 13 分，但素材未說明這項分數差距的對照基準。 - 端到端
    API 延遲：Google 稱降至 120–170 毫秒，且快於 Gemini Decision 1；素材未提供前一代延遲數字，也未說明此區間的輸入、問題數量或其他測試條件。
    - 價格：每 100 萬個輸入 tokens 收費 0.10 美元，輸出 tokens 不收費，與 Gemini Decision 1 相同。
  analysis: 共享輸入適合多項檢查，代價是必須先定義問題 若團隊需要對同一份文件、影片或錄音執行多項固定檢查，共享輸入只計費一次的設計，可能比逐項重複送出輸入更值得評估。
    相對地，這種介面要求使用者事先定義問題、選項或評分規準。如果任務需要開放式文字回答，是否適合改用決策模型，仍取決於工作流程能否轉換成固定問題；素材沒有提供兩種方式的完整成本或品質對照。
  limitations: 分數提升不等於所有場景都可靠 素材未提供 Decision Index 的評測方法、各模態準確率明細、信心分數的校準方式，或不同輸入條件下的延遲分布。因此，79
    分和展示案例不足以保證模型在特定合約、錄音或影片上的判斷品質。 此外，雖然 Google 宣稱 Decision 2 快於前一代，但缺少相同條件下的具體比較數字，無法從素材計算加速幅度。
  validation: 建議用同一批資料比較品質、延遲與成本 若要導入，可先選一個固定任務，例如合約簽署狀態檢查或客服錄音分類。建議使用同一批已標記資料，讓現有流程與
    Decision 2 回答相同問題，並控制輸入內容與判斷標準。 決策時可同時檢查判斷正確性、錯誤類型、端到端延遲、每筆成本及需要人工覆核的比例，再決定哪些結果適合自動處理。
title_zh: Google DeepMind 推出多模態決策模型
tldr: Gemini Decision 2 直接輸出決策分數，適合多模態批次判斷。
evidence:
- claim: '- 長文件與對話紀錄：在單一請求中，對最多 256K tokens 的合約、PDF 或多輪代理紀錄進行多項合規與評分檢查。'
  excerpt: Across our evaluations, it displays the largest gains on multi-step reasoning,
    256K long-context evaluation, rubric scoring, multilingual understanding, and
    native multimodal tasks.
- claim: '- 價格：每 100 萬個輸入 tokens 收費 0.10 美元，輸出 tokens 不收費，與 Gemini Decision 1 相同。每個請求的共享輸入只計費一次，不隨問題數量重複計費；Google
    也表示沒有可變的 thinking-token 費用。'
  excerpt: ''
- claim: Google 表示，模型在多步驟推理、256K 長上下文、評分規準、多語理解及原生多模態任務的進步最明顯，但素材未提供各項比較的完整數據。
  excerpt: Across our evaluations, it displays the largest gains on multi-step reasoning,
    256K long-context evaluation, rubric scoring, multilingual understanding, and
    native multimodal tasks.
model: gpt-6.1-terra
generated_at: '2026-12-16T08:20:50.233523'
score: 122
---

📌 Google DeepMind 推出多模態決策模型

TL;DR：Gemini Decision 2 直接輸出決策分數，適合多模態批次判斷。

🎣 如果任務只是判斷一段影片是否出現火焰，或將客服錄音分流，是否一定要讓模型逐字生成回答？

Google DeepMind 推出的 Gemini Decision 2 採取不同做法：對共享輸入提出固定問題，直接回傳各選項的機率或評分。Google 宣稱它比前一代更快，並提升多模態與長上下文任務的準確度。

🧩 **一次輸入，並行回答多種決策問題**

依 Google 的說明，決策模型接收文字、圖片、音訊、影片或 PDF，以及預先指定的問題，再於單一步驟中回傳決策結果，而不是逐字生成文字。

同一份輸入可搭配數百個問題，包括：

- **是非判斷**：例如影片中是否出現火焰。
- **多選分類**：例如將影片歸類為廣告、教學或新聞。
- **評分規準（rubric）**：根據預先定義的描述評估內容，例如影片的動態程度。

Google 表示，這些問題可以在毫秒級時間內回答。不過，素材沒有提供不同輸入長度、模態與問題數量下的延遲分布。

🤔 **從文件檢查到工具選擇，共用的是決策介面**

Google 列出的應用涵蓋多種輸入與下游工作：

- **長文件與對話紀錄**：在單一請求中，對最多 256K tokens 的合約、PDF 或多輪代理紀錄進行多項合規與評分檢查。
- **圖片與影片判斷**：檢查畫面狀態，或直接評分影片影格。
- **代理路由**：判斷是否呼叫工具、將查詢轉交較快的模型，或升級至較深入的推理。
- **排序與檢索**：在搜尋及檢索增強生成（RAG）流程中，對候選文件或商品重新排序。
- **音訊審查**：直接對客服錄音執行品質檢查、合規標記或路由，無須另設語音轉文字步驟。

Google 也表示，YouTube 使用 Decisions API 評估推薦系統的內容品質訊號；Google Shopping 的檢索團隊則用它綜合多項品質偏好，判斷商品報價是否適合買家。

🧩 **一個 API 請求可同時評估影片的多個面向**

以下依素材範例縮減，使用 Gemini Decisions API 對影片執行是非判斷與多選分類。影片 URI 是需自行替換的佔位值。

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

result = client.decisions.create(
    model="gemini-decision-2",
    input=[
        {
            "type": "video",
            "uri": "YOUR_VIDEO_URI",
            "mime_type": "video/mp4",
            "resolution": "low",
        },
    ],
    questions={
        "has_fire": {
            "type": "noul",
            "instructions": "Does the video show fire or flames?",
        },
        "format": {
            "type": "choice",
            "instructions": "Classify the video format.",
            "criteria": {
                "advertisement": "Product ad or commercial.",
                "tutorial": "How-to guide or walkthrough.",
                "news": "News report or interview.",
            },
        },
    },
)

print("has_fire:", round(result.answers["has_fire"].noul, 2))
print("format:", result.answers["format"].choice)
```

Google 表示，Gemini Decision 2 可透過 Google AI Studio 的 Gemini Decisions API 使用；Gemini for business 則提供公開預覽。

📊 **決策指數為 79 分，延遲與成本仍須看測試條件**

以下數據均由 Google 在文章中提供：

- **Artificial Analysis Decision Index**：Gemini Decision 2 得分 79，並列第一；Google 同時稱提升 13 分，但素材未說明這項分數差距的對照基準。
- **端到端 API 延遲**：Google 稱降至 120–170 毫秒，且快於 Gemini Decision 1；素材未提供前一代延遲數字，也未說明此區間的輸入、問題數量或其他測試條件。
- **價格**：每 100 萬個輸入 tokens 收費 0.10 美元，輸出 tokens 不收費，與 Gemini Decision 1 相同。每個請求的共享輸入只計費一次，不隨問題數量重複計費；Google 也表示沒有可變的 thinking-token 費用。
- **展示案例**：Google 展示在不到 1 秒內掃描 100 份 PDF 協議，標記其中 97 份已簽署、3 份未簽署。素材未提供文件長度、執行條件或對照結果，不能據此推估其他工作負載的效能。

Google 表示，模型在多步驟推理、256K 長上下文、評分規準、多語理解及原生多模態任務的進步最明顯，但素材未提供各項比較的完整數據。

💡 **共享輸入適合多項檢查，代價是必須先定義問題**

若團隊需要對同一份文件、影片或錄音執行多項固定檢查，共享輸入只計費一次的設計，可能比逐項重複送出輸入更值得評估。

相對地，這種介面要求使用者事先定義問題、選項或評分規準。如果任務需要開放式文字回答，是否適合改用決策模型，仍取決於工作流程能否轉換成固定問題；素材沒有提供兩種方式的完整成本或品質對照。

⚠️ **分數提升不等於所有場景都可靠**

素材未提供 Decision Index 的評測方法、各模態準確率明細、信心分數的校準方式，或不同輸入條件下的延遲分布。因此，79 分和展示案例不足以保證模型在特定合約、錄音或影片上的判斷品質。

此外，雖然 Google 宣稱 Decision 2 快於前一代，但缺少相同條件下的具體比較數字，無法從素材計算加速幅度。

🎯 **建議用同一批資料比較品質、延遲與成本**

若要導入，可先選一個固定任務，例如合約簽署狀態檢查或客服錄音分類。建議使用同一批已標記資料，讓現有流程與 Decision 2 回答相同問題，並控制輸入內容與判斷標準。

決策時可同時檢查判斷正確性、錯誤類型、端到端延遲、每筆成本及需要人工覆核的比例，再決定哪些結果適合自動處理。

🔗 **來源**
- 標題：Gemini Decision 2: A frontier decision model
- 作者／機構：Felix Yu、Sarah McCarthy／Google DeepMind
- 連結：https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model/

#GeminiDecision2 #GoogleDeepMind #DecisionModels #MultimodalAI #LongContext #AIInference #ModelEvaluation #RAG #AIRouting #API
