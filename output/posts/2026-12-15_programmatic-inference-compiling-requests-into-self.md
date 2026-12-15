---
title: 'Programmatic Inference: Compiling Requests into Self-Verifying Programs'
source: HuggingFace Blog
url: https://huggingface.co/blog/ibm-research/programmatic-inference
evidence_grade: A
insights:
  facts: 七項基準測試中，兩種模型的平均分數都高於直接回答 IBM Research 以 Granite 4.1 的 3B 與 8B 模型，在七項指令遵循基準上比較
    ProgInf 與相同模型直接回答： | 模型 | 比較結果 | |---|---| | 3B | ProgInf 平均分數比直接回答高 4.7 分 | |
    8B | ProgInf 平均分數比直接回答高 5.3 分 | | 3B + ProgInf 對照直接回答的 8B | 平均分數為 42.1 對 41.0
    | 比較對象是相同基礎模型的直接回答方式；文章亦指出，3B 加上 ProgInf 的平均分數達到直接回答的 8B 水準。現有素材未提供各基準的個別分數、詳細測試設定或推論成本數據。
  analysis: 局部修正換來可檢查流程，也增加執行步驟 相較於一次產生答案，ProgInf 把模型呼叫、檢查與修正策略組成每個請求專屬的程式。其差異不只是多一次驗證：當某個呼叫失敗時，程式可以只重試受影響的部分，並保留其他已完成工作。
    如果團隊需要處理格式限制明確、且希望檢視失敗原因的請求，答案附帶的程式碼與執行紀錄可能有助於診斷問題。代價是流程包含程式產生、執行、檢查，以及可能發生的重試；現有素材沒有量化這些步驟的延遲或成本。
  limitations: 通過檢查不等於所有要求都正確 ProgInf 能檢查的內容取決於產生器寫出的規則與模型判斷。語意要求交由模型評估時，通過判斷本身不能保證內容正確；此外，重試受嘗試次數限制，回傳的執行紀錄也可能包含仍未滿足的檢查。
    目前的比較結果來自指定模型與七項指令遵循基準，不能直接推論其他模型、任務或部署條件下也有相同收益。
  validation: 建議用相同請求比較遵循率與推論成本 若要評估是否導入，可先挑選一批具有明確格式與語意要求的實際請求，比較同一基礎模型直接回答與使用 ProgInf
    的結果。建議固定請求集合與驗收規則，記錄要求遵循率、重試次數、未通過的檢查、延遲與成本，再依應用需求判斷是否值得增加執行流程。
title_zh: IBM 以程式驗證強化指令遵循
tldr: ProgInf 將請求編成可檢查程式，讓應用在回傳前驗證並修正輸出。
evidence:
- claim: 在這個例子中，8B 程式產生器將兩類檢查附加到同一次模型呼叫：
  excerpt: We demonstrate it with Granite 4.1 at two sizes, 3B and 8B.
- claim: IBM Research 以 Granite 4.1 的 3B 與 8B 模型，在七項指令遵循基準上比較 ProgInf 與相同模型直接回答：
  excerpt: We demonstrate it with Granite 4.1 at two sizes, 3B and 8B.
- claim: '| 3B | ProgInf 平均分數比直接回答高 4.7 分 |'
  excerpt: We demonstrate it with Granite 4.1 at two sizes, 3B and 8B.
- claim: '| 8B | ProgInf 平均分數比直接回答高 5.3 分 |'
  excerpt: We demonstrate it with Granite 4.1 at two sizes, 3B and 8B.
- claim: '| 3B + ProgInf 對照直接回答的 8B | 平均分數為 42.1 對 41.0 |'
  excerpt: We demonstrate it with Granite 4.1 at two sizes, 3B and 8B.
- claim: 比較對象是相同基礎模型的直接回答方式；文章亦指出，3B 加上 ProgInf 的平均分數達到直接回答的 8B 水準。現有素材未提供各基準的個別分數、詳細測試設定或推論成本數據。
  excerpt: We demonstrate it with Granite 4.1 at two sizes, 3B and 8B.
model: gpt-6.1-terra
generated_at: '2026-12-15T13:37:16.124274'
score: 98
---

📌 IBM 以程式驗證強化指令遵循

TL;DR：ProgInf 將請求編成可檢查程式，讓應用在回傳前驗證並修正輸出。

🎣 模型可能已經回答了問題，卻仍然沒有完成任務：表格欄位不對、句子超過字數限制，或數值加總不一致。

這些錯誤通常需要應用程式或 Agent 的執行框架檢查並處理。IBM Research 提出的 Programmatic Inference（ProgInf），則嘗試把檢查與局部修正納入推論流程。

🧩 **每個請求先編成程式，再執行與驗證**

ProgInf 包含兩個角色：

- **程式產生器（Program Generator）**：辨識請求中明示或隱含的要求，產生包含模型呼叫、檢查與修正策略的 Python 程式。
- **執行器（Executor）**：回應程式中的模型呼叫，處理語言生成與推理。

執行流程為：

1. 收到請求後，產生器編寫專屬 Python 程式，將要求表達為 Python 檢查或模型判斷。
2. 程式在資源受限的沙箱中執行，透過模型呼叫產生內容。
3. 如果檢查失敗，程式帶著回饋重試相關呼叫，直到通過或達到固定的嘗試次數上限。
4. 服務回傳答案、程式碼與執行紀錄，顯示檢查項目、重試情況及未滿足的要求。

文章使用 Granite 4.1 示範：只有程式產生器透過輕量 LoRA adapter 訓練；執行器使用未套用 adapter、也未進一步訓練的基礎模型。生成的程式使用開源 Python 函式庫 Mellea 進行模型呼叫、檢查與修正。

🤔 **表格格式由 Python 檢查，語意由模型判斷**

文章以 FollowBench 的一道題目示範：要求模型用表格列出三個白天看得到月亮的原因，並限制每段說明不超過 20 個字。

在這個例子中，8B 程式產生器將兩類檢查附加到同一次模型呼叫：

- **Python 驗證**：檢查欄位名稱、三筆資料列、每列兩欄，以及說明的字數限制。
- **模型判斷**：評估說明是否真的解釋了為何白天看得到月亮。

這也顯示兩種檢查的分工：格式與字數可以寫成明確規則，語意要求則交由模型評估。若檢查失敗，修正策略可以針對相關呼叫重試，不必重做程式中其他已完成的工作。

📊 **七項基準測試中，兩種模型的平均分數都高於直接回答**

IBM Research 以 Granite 4.1 的 3B 與 8B 模型，在七項指令遵循基準上比較 ProgInf 與相同模型直接回答：

| 模型 | 比較結果 |
|---|---|
| 3B | ProgInf 平均分數比直接回答高 4.7 分 |
| 8B | ProgInf 平均分數比直接回答高 5.3 分 |
| 3B + ProgInf 對照直接回答的 8B | 平均分數為 42.1 對 41.0 |

比較對象是相同基礎模型的直接回答方式；文章亦指出，3B 加上 ProgInf 的平均分數達到直接回答的 8B 水準。現有素材未提供各基準的個別分數、詳細測試設定或推論成本數據。

💡 **局部修正換來可檢查流程，也增加執行步驟**

相較於一次產生答案，ProgInf 把模型呼叫、檢查與修正策略組成每個請求專屬的程式。其差異不只是多一次驗證：當某個呼叫失敗時，程式可以只重試受影響的部分，並保留其他已完成工作。

如果團隊需要處理格式限制明確、且希望檢視失敗原因的請求，答案附帶的程式碼與執行紀錄可能有助於診斷問題。代價是流程包含程式產生、執行、檢查，以及可能發生的重試；現有素材沒有量化這些步驟的延遲或成本。

⚠️ **通過檢查不等於所有要求都正確**

ProgInf 能檢查的內容取決於產生器寫出的規則與模型判斷。語意要求交由模型評估時，通過判斷本身不能保證內容正確；此外，重試受嘗試次數限制，回傳的執行紀錄也可能包含仍未滿足的檢查。

目前的比較結果來自指定模型與七項指令遵循基準，不能直接推論其他模型、任務或部署條件下也有相同收益。

🎯 **建議用相同請求比較遵循率與推論成本**

若要評估是否導入，可先挑選一批具有明確格式與語意要求的實際請求，比較同一基礎模型直接回答與使用 ProgInf 的結果。建議固定請求集合與驗收規則，記錄要求遵循率、重試次數、未通過的檢查、延遲與成本，再依應用需求判斷是否值得增加執行流程。

🔗 **來源**
- 標題：Programmatic Inference: Compiling Requests into Self-Verifying Programs
- 作者／機構：IBM Research；Hugging Face
- 連結：https://huggingface.co/blog/ibm-research/programmatic-inference

#ProgrammaticInference #LLM #InstructionFollowing #ProgramGeneration #ModelVerification #Python #LoRA #Granite #Mellea #AIEngineering
