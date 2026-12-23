---
title: 'Zuora closes the agent optimization loop: Turning production traces for agentic
  RL with Amazon Bedrock AgentCore and Amazon SageMaker AI'
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/zuora-closes-the-agent-optimization-loop-turning-production-traces-for-agentic-rl-with-amazon-bedrock-agentcore-and-amazon-sagemaker-ai/
evidence_grade: B
insights:
  facts: 組合方法的線上 P2 召回率為 93.3% 由於缺乏大量人工標註，Zuora 以 Sonnet 4.5 生產代理的判定作為參考。此處的 P2 召回率，指生產代理判為
    P2 的事件中，待測代理將其標為 P2、P3 或 P4 的比例。 線上測試採影子代理（shadow agent）模式：它與生產代理接收相同請求，但影子代理的判定不會送給值班工程師。
    | Qwen3.6-27B 設定 | 離線 P2 召回率 | 線上 P2 召回率 | |---|---:|---:| | 基礎模型 | 55.6% | 45.3%
    | | 僅提示詞優化 | 74.2% | 素材未提供 | | 僅多輪 RL | 92.5% | 素材未提供 | | 提示詞優化 + 多輪 RL | 95.7%
    | 93.
  analysis: 先重放再調整，有助於區分兩種優化的效果 如果團隊已有可用的生產追蹤與適合業務目標的評估器，可先考慮提示詞優化，再評估是否需要更新模型權重。相較之下，多輪
    RL 還需要準備訓練資料與獎勵函式；Zuora 的結果顯示兩者各自及組合後的表現，但不代表其他代理也會得到相同增益。
  limitations: 高召回率不等於已驗證真實事件準確度 這裡的參考答案來自另一個代理，而非大規模人工標註，因此結果衡量的是對生產代理 P2 判定的捕捉程度，不能直接解讀為對所有真實
    P2 事件的召回率。素材也未提供誤報率、精確率、成本或延遲資料，無法據此判斷整體部署取捨。
  validation: 建議用相同事件與評估方式比較 實務上可先建立基礎模型、僅提示詞優化及組合方法的比較，盡量控制重放工作階段與評估器一致，再以影子代理觀察線上表現。決策時建議同時檢查
    P2 漏報與誤報，並以人工審查結果補充代理參考判定；這些是建議的驗證步驟，並非素材宣稱已完成的測試。
title_zh: AWS 用生產追蹤優化 AI 代理
tldr: 重放生產追蹤、優化提示詞並微調模型，讓團隊評估事件偵測能力。
evidence:
- claim: Zuora 原先生產環境使用 Claude Sonnet 4.5，希望改用開放權重模型（open-weight model）Qwen3.6-27B，以符合模型客製化需求。首要目標是避免漏掉
    P2 事件，即使代理將其標成 P3 或 P4，也比判定為無事件更符合這個目標。
  excerpt: Zuora wanted to run the same agent on Qwen3.6-27B, an open-weight model,
    to fit its requirements for model customization.
- claim: 以 Sonnet 4.5 重放約 6,000 個生產工作階段時，模擬環境保留了約 85% 的生產代理 P2 事件模式。這個數字也說明，重放環境並非完全重現生產環境。
  excerpt: When we replayed about 6,000 production sessions with Sonnet 4.5, the mock
    environment preserved about 85% of the production agent’s P2 incident patterns.
- claim: '- 多輪強化學習（multi-turn RL）：團隊提供訓練資料與獎勵函式，由 Amazon SageMaker AI 與 AgentCore
    runtime 處理模型服務、執行調查流程（rollout）及訓練。與改寫輸入指令不同，RL 會更新 Qwen3.6-27B 的權重，依整個調查過程的正確判定給予獎勵。'
  excerpt: Zuora wanted to run the same agent on Qwen3.6-27B, an open-weight model,
    to fit its requirements for model customization.
- claim: 📊 組合方法的線上 P2 召回率為 93.3%
  excerpt: In Zuora’s testing, these steps raised P2 incident recall from 55.6% to
    95.7% in offline evaluation and from 45.3% to 93.3% in online production evaluation.
- claim: '| Qwen3.6-27B 設定 | 離線 P2 召回率 | 線上 P2 召回率 |'
  excerpt: Zuora wanted to run the same agent on Qwen3.6-27B, an open-weight model,
    to fit its requirements for model customization.
- claim: '| 基礎模型 | 55.6% | 45.3% |'
  excerpt: In Zuora’s testing, these steps raised P2 incident recall from 55.6% to
    95.7% in offline evaluation and from 45.3% to 93.3% in online production evaluation.
- claim: '| 僅提示詞優化 | 74.2% | 素材未提供 |'
  excerpt: In Zuora’s offline testing, prompt optimization alone raised P2 recall
    from 55.6% to 74.2%, and multi-turn RL alone raised it to 92.5%.
- claim: '| 僅多輪 RL | 92.5% | 素材未提供 |'
  excerpt: In Zuora’s offline testing, prompt optimization alone raised P2 recall
    from 55.6% to 74.2%, and multi-turn RL alone raised it to 92.5%.
- claim: '| 提示詞優化 + 多輪 RL | 95.7% | 93.3% |'
  excerpt: In Zuora’s testing, these steps raised P2 incident recall from 55.6% to
    95.7% in offline evaluation and from 45.3% to 93.3% in online production evaluation.
model: gpt-6.1-terra
generated_at: '2026-12-23T22:06:35.443157'
score: 96
---

📌 AWS 用生產追蹤優化 AI 代理

TL;DR：重放生產追蹤、優化提示詞並微調模型，讓團隊評估事件偵測能力。

🎣 一個能回答問題的模型，不一定能完成多輪事件調查。當代理必須查詢持續變動的遙測資料庫，又缺乏大量人工標註時，該如何安全地測試與改善它？

AWS 分享了 Zuora 的做法：先從生產追蹤建立可重放環境，再分別調整代理的提示詞與模型權重。

🤔 **重點是不要漏掉 P2 事件**

Zuora 的 Customer Reliability Engineering（CRE）代理協助值班工程師調查客戶租戶的遙測異常。代理會尋找相關儀表板與查詢範本、計算分析時間區間，並對遙測資料庫執行 SQL 查詢，最後回傳 P2、P3、P4 或「無事件」四種判定。

每次工作階段約有 6–9 輪對話、20–30 次工具呼叫；代理每天處理約 80–100 個警報。它對遙測資料只有唯讀權限，提出的事件仍由值班工程師審查並決定後續行動。

Zuora 原先生產環境使用 Claude Sonnet 4.5，希望改用開放權重模型（open-weight model）Qwen3.6-27B，以符合模型客製化需求。首要目標是避免漏掉 P2 事件，即使代理將其標成 P3 或 P4，也比判定為無事件更符合這個目標。

🧩 **以追蹤快照重放代理調查**

即時遙測資料每分鐘都會變動，直接比較不同模型的調查結果並不容易。Zuora 從生產追蹤（production traces）為每個工作階段建立可離線重放的模擬環境：

1. 租戶資訊、儀表板與查詢範本等查找工具，回傳追蹤中記錄的結果。
2. 遙測資料庫重建為固定快照，使其符合追蹤中記錄的 SQL 查詢結果。
3. 快照上執行真正的 SQL 引擎，讓代理提出新的有效 SQL 查詢時，也能取得結果。
4. 模擬環境提供與生產環境相同的工具介面。

以 Sonnet 4.5 重放約 6,000 個生產工作階段時，模擬環境保留了約 85% 的生產代理 P2 事件模式。這個數字也說明，重放環境並非完全重現生產環境。

🧩 **提示詞優化不訓練模型，RL 則更新權重**

Zuora 從相同的生產追蹤出發，採用兩種不同的優化方式：

- **提示詞優化**：Amazon Bedrock AgentCore 的 optimization recommendations 分析追蹤、現有系統提示詞與評估器，找出拉低分數的失敗模式，再提出修改後的提示詞及修改理由。CRE 代理使用程式碼評估器，比較其判定與生產代理的判定，並提高捕捉 P2 事件的權重。團隊可先審查建議，再於模擬環境測試；這一步不更新模型權重。
- **多輪強化學習（multi-turn RL）**：團隊提供訓練資料與獎勵函式，由 Amazon SageMaker AI 與 AgentCore runtime 處理模型服務、執行調查流程（rollout）及訓練。與改寫輸入指令不同，RL 會更新 Qwen3.6-27B 的權重，依整個調查過程的正確判定給予獎勵。

這套提示詞優化流程以評估器驅動，不必完全依賴人工閱讀追蹤並猜測哪條指令造成漏報；但使用者仍須提供數值評分方式，並審查與測試建議。

📊 **組合方法的線上 P2 召回率為 93.3%**

由於缺乏大量人工標註，Zuora 以 **Sonnet 4.5 生產代理的判定作為參考**。此處的 P2 召回率，指生產代理判為 P2 的事件中，待測代理將其標為 P2、P3 或 P4 的比例。

線上測試採影子代理（shadow agent）模式：它與生產代理接收相同請求，但影子代理的判定不會送給值班工程師。

| Qwen3.6-27B 設定 | 離線 P2 召回率 | 線上 P2 召回率 |
|---|---:|---:|
| 基礎模型 | 55.6% | 45.3% |
| 僅提示詞優化 | 74.2% | 素材未提供 |
| 僅多輪 RL | 92.5% | 素材未提供 |
| 提示詞優化 + 多輪 RL | 95.7% | 93.3% |

以上為 Zuora 的測試結果，反映其代理、資料集與評估器；素材未提供各評估組的事件數或統計不確定性。

💡 **先重放再調整，有助於區分兩種優化的效果**

如果團隊已有可用的生產追蹤與適合業務目標的評估器，可先考慮提示詞優化，再評估是否需要更新模型權重。相較之下，多輪 RL 還需要準備訓練資料與獎勵函式；Zuora 的結果顯示兩者各自及組合後的表現，但不代表其他代理也會得到相同增益。

⚠️ **高召回率不等於已驗證真實事件準確度**

這裡的參考答案來自另一個代理，而非大規模人工標註，因此結果衡量的是對生產代理 P2 判定的捕捉程度，不能直接解讀為對所有真實 P2 事件的召回率。素材也未提供誤報率、精確率、成本或延遲資料，無法據此判斷整體部署取捨。

🎯 **建議用相同事件與評估方式比較**

實務上可先建立基礎模型、僅提示詞優化及組合方法的比較，盡量控制重放工作階段與評估器一致，再以影子代理觀察線上表現。決策時建議同時檢查 P2 漏報與誤報，並以人工審查結果補充代理參考判定；這些是建議的驗證步驟，並非素材宣稱已完成的測試。

🔗 **來源**
- 標題：Zuora closes the agent optimization loop: Turning production traces for agentic RL with Amazon Bedrock AgentCore and Amazon SageMaker AI
- 作者／機構：Youzhi Luo
- 連結：https://aws.amazon.com/blogs/machine-learning/zuora-closes-the-agent-optimization-loop-turning-production-traces-for-agentic-rl-with-amazon-bedrock-agentcore-and-amazon-sagemaker-ai/

#AIAgents #ReinforcementLearning #ProductionTraces #AgentEvaluation #PromptOptimization #AmazonBedrock #SageMakerAI #Observability #IncidentResponse #OpenWeightModels
