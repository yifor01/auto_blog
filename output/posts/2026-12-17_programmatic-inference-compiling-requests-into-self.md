---
title: 'Programmatic inference: compiling requests into self-verifying programs'
source: IBM Research
url: https://research.ibm.com/blog/programmatic-inference-compiling-requests-into-self-verifying-programs?utm_medium=rss&utm_source=rss
evidence_grade: A
insights:
  facts: 七項指令遵循測試：平均提升 4.7 至 5.3 分 IBM 比較 Granite 4.1 的 3B、8B 模型直接回答，與相同模型搭配 ProgInf
    的結果。直接回答的基準是單次模型呼叫，不包含程式、檢查或修復。最終答案由各基準原有的評估指標獨立評分，不直接採信程式自身的檢查結果。 | 指令遵循基準 |
    3B 直接回答 | 3B ProgInf | 8B 直接回答 | 8B ProgInf | |---|---:|---:|---:|---:| | IFEval
    | 81.5 | 85.2 | 83.5 | 88.8 | | IFBench | 31.7 | 41.4 | 29.7 | 39.7 | | FollowBench
    | 40.6 | 48.2 | 50.0 | 54.
  analysis: 程式與追蹤紀錄提高可檢視性，也增加執行步驟 如果團隊需要處理同時包含內容與格式要求的請求，ProgInf 的潛在價值在於：答案送出前就能執行檢查，並從程式碼與追蹤紀錄查看哪些檢查通過、哪些呼叫曾重試。
    代價是推論流程不再只是一次直接回答，而包含程式產生、沙盒執行，以及可能發生的額外模型呼叫。素材未提供延遲或成本數據，因此不能判定這項取捨是否適合特定服務。
  limitations: 檢查通過，不代表原始需求都被正確驗證 追蹤紀錄只能顯示程式實際執行了哪些檢查，無法揭露產生器遺漏或誤解的要求。若重試額度耗盡，系統回傳的最佳嘗試也可能仍未通過某項檢查。
    此外，七項測試的平均分數不能證明 ProgInf 對所有任務都有效；範例中的句數檢查也只是特定的程式判斷方式。
  validation: 建議用相同任務比較遵循率、延遲與成本 實務評估時，建議以相同模型與同一批請求，比較直接回答和 ProgInf；固定輸出要求與評分方式，並獨立檢查最終答案。除了指令遵循結果，也應記錄延遲、模型呼叫次數、重試額度耗盡的比例，以及程式是否遺漏必要檢查，再判斷品質提升是否值得額外執行成本。
title_zh: IBM 用程式驗證模型回答
tldr: IBM ProgInf 將請求轉成含檢查與重試的程式，改善指令遵循。
evidence:
- claim: 在這個例子中，直接回答的 8B 模型產生了 18 句，超過句數限制。使用 ProgInf 時，產生的程式針對句數、佔位符與禁用字串建立三項 Python
    檢查：
  excerpt: We demonstrate it with Granite 4.1 at two sizes, 3B and 8B.
- claim: IBM 比較 Granite 4.1 的 3B、8B 模型直接回答，與相同模型搭配 ProgInf 的結果。直接回答的基準是單次模型呼叫，不包含程式、檢查或修復。最終答案由各基準原有的評估指標獨立評分，不直接採信程式自身的檢查結果。
  excerpt: We demonstrate it with Granite 4.1 at two sizes, 3B and 8B.
- claim: '| 指令遵循基準 | 3B 直接回答 | 3B ProgInf | 8B 直接回答 | 8B ProgInf |'
  excerpt: We demonstrate it with Granite 4.1 at two sizes, 3B and 8B.
- claim: 依 IBM 提供的結果，七項指令遵循測試平均分數，3B 提升 4.7 分，8B 提升 5.3 分。3B 搭配 ProgInf 的平均分數為 42.1，8B
    直接回答為 41.0。
  excerpt: We demonstrate it with Granite 4.1 at two sizes, 3B and 8B.
model: gpt-6.1-terra
generated_at: '2026-12-17T21:34:38.914957'
score: 97
---

📌 IBM 用程式驗證模型回答

TL;DR：IBM ProgInf 將請求轉成含檢查與重試的程式，改善指令遵循。

模型回答的內容正確，不代表它遵守了所有要求：句子可能超過上限，表格總和也可能對不起來。

這類錯誤通常要由應用程式檢查與修正。IBM Research 提出的 programmatic inference（ProgInf），則讓模型先為請求產生一支包含驗證與修復流程的程式，再由程式產生答案。

🤔 **把回答問題，改成先產生驗證流程**

ProgInf 包含兩個角色：

- **程式產生器**：從請求中辨識明示或隱含的要求，產生專屬 Python 程式，並以 Python 檢查或模型判斷表達這些要求。
- **執行器**：回應程式中的模型呼叫，負責需要語言理解與推理的部分。

IBM 使用 Granite 4.1 展示這個方法。程式產生器透過輕量級 LoRA 適配器訓練；執行器則使用不載入適配器、也未進一步訓練的基礎模型。

🧩 **檢查失敗時，只重試受影響的模型呼叫**

一次 ProgInf 請求的流程如下：

1. 程式產生器將使用者請求轉成 Python 程式，安排模型呼叫、檢查與修復策略。
2. 服務在資源受限的沙盒中執行程式，並提供開源 Python 函式庫 Mellea 的工作階段與輔助工具。
3. 程式呼叫執行器取得回答，再執行對應檢查。
4. 檢查失敗時，程式將回饋交給受影響的模型呼叫，在固定次數額度內重試。
5. 服務回傳答案、產生的程式碼與執行追蹤紀錄。

IBM 的展示使用由 vLLM 託管的同一個 Granite 基礎模型服務兩種角色：產生程式時載入 ProgInf LoRA；執行程式內的模型呼叫時則不載入。

與模型直接回答相比，差異不只是多了一次檢查，而是將**檢查與局部修復寫進每個請求的程式**。若程式有多個模型呼叫，重試其中一個失敗呼叫時，可以保留其他步驟已完成的工作。

🧩 **旅遊規劃範例：從 15 句修到 10 句**

IBM 引用 ManyIFEval 的一道任務：為金融專業人士規劃 12 天的義大利行程，涵蓋羅馬、佛羅倫斯與威尼斯，並要求回答少於 14 句、至少包含一個方括號佔位符，且不得出現 `front` 或 `suspect`。

在這個例子中，直接回答的 8B 模型產生了 18 句，超過句數限制。使用 ProgInf 時，產生的程式針對句數、佔位符與禁用字串建立三項 Python 檢查：

- 第一次嘗試產生 15 句，只有句數檢查失敗。
- Mellea 將失敗原因作為回饋，重試該模型呼叫。
- 第二次產生 10 句，三項檢查皆通過。

這支程式的重試額度為三次；若所有檢查通過或額度耗盡，流程就會停止。範例也顯示檢查方式本身會影響結果：句數是依標點、空白與後續大寫字母切分，並非對所有文字格式都必然準確。

📊 **七項指令遵循測試：平均提升 4.7 至 5.3 分**

IBM 比較 Granite 4.1 的 3B、8B 模型直接回答，與相同模型搭配 ProgInf 的結果。直接回答的基準是**單次模型呼叫，不包含程式、檢查或修復**。最終答案由各基準原有的評估指標獨立評分，不直接採信程式自身的檢查結果。

| 指令遵循基準 | 3B 直接回答 | 3B ProgInf | 8B 直接回答 | 8B ProgInf |
|---|---:|---:|---:|---:|
| IFEval | 81.5 | 85.2 | 83.5 | 88.8 |
| IFBench | 31.7 | 41.4 | 29.7 | 39.7 |
| FollowBench | 40.6 | 48.2 | 50.0 | 54.9 |
| AgentIF | 18.3 | 21.1 | 20.7 | 23.7 |
| PLAIDEval | 5.0 | 6.2 | 7.0 | 8.2 |
| ManyIFEval | 47.0 | 54.9 | 55.6 | 63.0 |
| WildIFEval | 37.5 | 37.8 | 40.9 | 46.4 |

依 IBM 提供的結果，七項指令遵循測試平均分數，3B 提升 4.7 分，8B 提升 5.3 分。3B 搭配 ProgInf 的平均分數為 42.1，8B 直接回答為 41.0。

IBM 也列出另外三項能力探測作為評估的一部分；目前素材未提供完整結果，因此不能據此比較所有能力項目的表現或整體平均。

💡 **程式與追蹤紀錄提高可檢視性，也增加執行步驟**

如果團隊需要處理同時包含內容與格式要求的請求，ProgInf 的潛在價值在於：答案送出前就能執行檢查，並從程式碼與追蹤紀錄查看哪些檢查通過、哪些呼叫曾重試。

代價是推論流程不再只是一次直接回答，而包含程式產生、沙盒執行，以及可能發生的額外模型呼叫。素材未提供延遲或成本數據，因此不能判定這項取捨是否適合特定服務。

⚠️ **檢查通過，不代表原始需求都被正確驗證**

追蹤紀錄只能顯示程式實際執行了哪些檢查，無法揭露產生器遺漏或誤解的要求。若重試額度耗盡，系統回傳的最佳嘗試也可能仍未通過某項檢查。

此外，七項測試的平均分數不能證明 ProgInf 對所有任務都有效；範例中的句數檢查也只是特定的程式判斷方式。

🎯 **建議用相同任務比較遵循率、延遲與成本**

實務評估時，建議以相同模型與同一批請求，比較直接回答和 ProgInf；固定輸出要求與評分方式，並獨立檢查最終答案。除了指令遵循結果，也應記錄延遲、模型呼叫次數、重試額度耗盡的比例，以及程式是否遺漏必要檢查，再判斷品質提升是否值得額外執行成本。

🔗 **來源**
- 標題：Programmatic inference: compiling requests into self-verifying programs
- 作者／機構：IBM
- 連結：https://research.ibm.com/blog/programmatic-inference-compiling-requests-into-self-verifying-programs?utm_medium=rss&utm_source=rss

#ProgrammaticInference #IBMResearch #Granite #LLM #InstructionFollowing #LoRA #Mellea #AIProgramming #ModelEvaluation #Inference
