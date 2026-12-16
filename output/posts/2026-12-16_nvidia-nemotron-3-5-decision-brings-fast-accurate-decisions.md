---
title: NVIDIA Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/
evidence_grade: B
insights:
  facts: 單張 GPU 的決策延遲中位數約為 18 毫秒 NVIDIA 引述 Hugging Face Decision Index 的結果指出，Nemotron
    3.5 Decision 在單張 NVIDIA RTX PRO 6000 上，每次決策的延遲中位數約為 18 毫秒，為該榜單中 5B 至 10B 參數模型裡最低。這是榜單條件下的決策延遲，不等同完整代理工作流程的延遲。
    另一項由 Thoughtworks 進行的銀行助理基準測試中，NVIDIA 表示，此模型比 Nemotron 3.5 Lightning 推理執行相同檢查時，攔截到更多隱藏式提示注入（prompt
    injection）與客戶輸入敏感資料的情況：前者為 66 次中的 59 次，後者為 72 次中的 72 次；完成所有檢查分別每則訊息耗時 0.
  analysis: 適合選項明確、需要反覆判斷的流程 如果團隊的代理反覆處理工具路由、文件分類或安全檢查這類有限選項任務，決策模型可能減少要求聊天模型生成文字及後續解析的需求。代價是團隊仍需設計選項、機率門檻與升級流程；若通用模型不足以符合特定業務規則，也可能需要準備範例進行後訓練。
  limitations: 機率輸出與安全檢查不代表判斷必然可靠 素材沒有提供模型機率的校準結果，也未完整交代各案例的資料與評估細節。因此，不能直接把輸出機率當成已驗證的正確率，或將單一基準測試的安全表現視為所有場景的保證。
  validation: 建議以自有任務比較延遲、品質與升級比例 建議選一項現有決策任務，固定相同的輸入、選項與測試資料，比較現有聊天模型流程與決策模型的快速、精確模式。除了決策正確率，也應量測端到端延遲，並依不同機率門檻觀察錯誤率與升級至較大模型或人工的比例，再決定是否需要後訓練。
title_zh: NVIDIA 決策模型替代理加速
tldr: NVIDIA 開放 8B 決策模型，讓 AI 代理以選項機率處理例行判斷。
evidence:
- claim: TL;DR：NVIDIA 開放 8B 決策模型，讓 AI 代理以選項機率處理例行判斷。
  excerpt: NVIDIA Nemotron 3.5 Decision —an open, customizable 8B model that’s available
    today—addresses this problem.
- claim: NVIDIA 的 Nemotron 3.5 Decision 是可客製化的開放 8B 模型，針對有限選項決策設計。它接收三類輸入：
  excerpt: NVIDIA Nemotron 3.5 Decision —an open, customizable 8B model that’s available
    today—addresses this problem.
- claim: NVIDIA 引述 Hugging Face Decision Index 的結果指出，Nemotron 3.5 Decision 在單張 NVIDIA
    RTX PRO 6000 上，每次決策的延遲中位數約為 18 毫秒，為該榜單中 5B 至 10B 參數模型裡最低。這是榜單條件下的決策延遲，不等同完整代理工作流程的延遲。
  excerpt: ''
- claim: 另一項由 Thoughtworks 進行的銀行助理基準測試中，NVIDIA 表示，此模型比 Nemotron 3.5 Lightning 推理執行相同檢查時，攔截到更多隱藏式提示注入（prompt
    injection）與客戶輸入敏感資料的情況：前者為 66 次中的 59 次，後者為 72 次中的 72 次；完成所有檢查分別每則訊息耗時 0.48 秒與
    14.2 秒。素材未提供比較模型在兩項攔截任務上的完整數字。
  excerpt: Harvey, an AI platform for legal and professional services, tested it on
    legal safety checks and found “it had the fewest false positives of the models
    we compared.” In a banking-assistant benchmark from Thoughtworks, a global technology
    consultancy, it caught more hidden prompt injections (59 of 66) and more customers
    typing sensitive data (72 of 72) than Nemotron 3.5 Lightning reasoning through
    the same checks, and ran all the checks in 0.48 seconds per message instead of
    14.2 seconds.
- claim: 後訓練方面，NVIDIA 引述 Docusign 的早期文件分類實驗：一次短程低秩適應（LoRA）訓練，讓 F1 分數從約 66% 升至 82%。素材未提供該任務的資料集規模。
  excerpt: On document classification, a short LoRA run raised F1 from about 66% to
    82%.
model: gpt-6.1-terra
generated_at: '2026-12-16T08:28:39.470393'
score: 85
---

📌 NVIDIA 決策模型替代理加速

TL;DR：NVIDIA 開放 8B 決策模型，讓 AI 代理以選項機率處理例行判斷。

AI 代理的每一步都可能伴隨小型決策：該用哪個工具？檢索段落是否相關？執行動作前需要安全審查嗎？

這些問題的答案通常來自有限選項。若每次都請大型語言模型生成一段解釋，應用程式還得解析文字，決策成本也會隨步驟增加。

🧩 **輸入狀態、問題與選項，直接取得機率**

NVIDIA 的 Nemotron 3.5 Decision 是可客製化的開放 8B 模型，針對有限選項決策設計。它接收三類輸入：

- **狀態**：供判斷的證據，可以是純文字或 JSON，例如文件、工單或代理擬執行的動作。
- **問題**：應用程式要模型判斷的事項。
- **選項**：有限清單、是非題，或有順序的評分選項。

模型會讀取這些資訊，不生成回答文字，而是回傳每個選項的機率。相較於先讓聊天模型寫出回答、再從文字解析結果，這種介面直接提供應用程式可使用的選項機率；應用程式也可依機率設定條件，將低信心決策交給較大模型或人工處理。

🧩 **兩種模式取捨重複讀取與問題脈絡**

模型提供兩種可切換的模式：

- **快速模式（fast mode）**：讀取狀態一次，在同一次處理中回答關於該狀態的所有問題。當同一份輸入需要回答多個問題時，可節省時間與運算資源。
- **精確模式（accurate mode）**：針對每個問題，將狀態與該問題一起讀取。NVIDIA 指出，這有助於模型依問題解讀證據，尤其適用於同一段長輸入因問題不同而有不同相關性的情況。

選擇模式的前提，是先確認工作流程能否將任務表達成狀態、問題與明確選項；兩種模式在自有任務上的差異仍須實測。

🤔 **從工具路由到安全檢查，都可表達成有限選項**

NVIDIA 列舉的用途包括選擇模型、工具或資料來源，判斷檢索段落是否相關，以及在代理執行工具呼叫或程式碼變更前進行安全檢查。文件分類與依業務規則分流，也可用相同的決策介面處理。

團隊若有自己的標籤、評分規準或判斷界線，也能使用 NVIDIA NeMo AutoModel 與 PyTorch 的開放配方，以自有範例進行後訓練（post-training）。文章另列出 vLLM、SGLang 與 llama.cpp 作為在本機或自有 GPU 執行的選項，但提供的素材沒有安裝指令或最小程式碼範例。

📊 **單張 GPU 的決策延遲中位數約為 18 毫秒**

NVIDIA 引述 Hugging Face Decision Index 的結果指出，Nemotron 3.5 Decision 在單張 NVIDIA RTX PRO 6000 上，每次決策的延遲中位數約為 18 毫秒，為該榜單中 5B 至 10B 參數模型裡最低。這是榜單條件下的決策延遲，不等同完整代理工作流程的延遲。

另一項由 Thoughtworks 進行的銀行助理基準測試中，NVIDIA 表示，此模型比 Nemotron 3.5 Lightning 推理執行相同檢查時，攔截到更多隱藏式提示注入（prompt injection）與客戶輸入敏感資料的情況：前者為 66 次中的 59 次，後者為 72 次中的 72 次；完成所有檢查分別每則訊息耗時 0.48 秒與 14.2 秒。素材未提供比較模型在兩項攔截任務上的完整數字。

後訓練方面，NVIDIA 引述 Docusign 的早期文件分類實驗：一次短程低秩適應（LoRA）訓練，讓 F1 分數從約 66% 升至 82%。素材未提供該任務的資料集規模。

💡 **適合選項明確、需要反覆判斷的流程**

如果團隊的代理反覆處理工具路由、文件分類或安全檢查這類有限選項任務，決策模型可能減少要求聊天模型生成文字及後續解析的需求。代價是團隊仍需設計選項、機率門檻與升級流程；若通用模型不足以符合特定業務規則，也可能需要準備範例進行後訓練。

⚠️ **機率輸出與安全檢查不代表判斷必然可靠**

素材沒有提供模型機率的校準結果，也未完整交代各案例的資料與評估細節。因此，不能直接把輸出機率當成已驗證的正確率，或將單一基準測試的安全表現視為所有場景的保證。

🎯 **建議以自有任務比較延遲、品質與升級比例**

建議選一項現有決策任務，固定相同的輸入、選項與測試資料，比較現有聊天模型流程與決策模型的快速、精確模式。除了決策正確率，也應量測端到端延遲，並依不同機率門檻觀察錯誤率與升級至較大模型或人工的比例，再決定是否需要後訓練。

🔗 **來源**
- 標題：NVIDIA Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents
- 作者／機構：Udi Karpas／NVIDIA
- 連結：https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/

#NVIDIA #Nemotron #DecisionModels #AIAgents #LLM #ModelRouting #PromptInjection #PostTraining #LoRA #InferenceLatency
