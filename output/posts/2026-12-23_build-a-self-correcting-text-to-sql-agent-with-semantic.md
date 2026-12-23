---
title: Build a self-correcting Text-to-SQL agent with semantic caching on Amazon Bedrock
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/build-a-self-correcting-text-to-sql-agent-with-semantic-caching-on-amazon-bedrock/
evidence_grade: B
insights:
  facts: 小型測試答對八題，快取約 170 毫秒回應 以下為 AWS 在素材中提供的結果： - 在風險分析資料庫的小型基準測試中，代理程式答對全部八個問題；每次查詢都可使用自我修正迴圈，但摘要未說明實際修正次數。
    - 重複問題由快取回答約需 170 毫秒，相較之下完整流程約需 14 秒；摘要未提供完整測試環境。 - 在標記評估集上，AWS 表示雙階段快取達到 77%
    命中率、0% 誤報；其評估中的單一門檻做法，安全命中率為 0%。素材未提供該評估集大小。 - 在其基準測試中，一次快取未命中約涉及五次 Claude Sonnet
    4.6 呼叫，每個問題約使用 21,000 個輸入 token 與 1,700 個輸出 token。
  analysis: 重複流量足夠時，快取才有機會抵銷固定成本 如果團隊的分析問題經常以不同說法重複出現，且快取命中能避開足夠多的完整流程，這種設計可能同時降低延遲與
    LLM 呼叫成本。相反地，若查詢量或重複比例低，持續運作的 MemoryDB 叢集成本可能高於節省的費用。
  limitations: 八題結果與零誤報不能代表所有工作負載 目前素材未提供標記評估集規模、相似度門檻設定，也未說明快取答案的更新機制。因此，無法據此判定其他資料庫上的準確率、誤報率，或資料變動後的答案新鮮度。
  validation: 建議用自家問題比較正確率、延遲與成本 導入前可準備自家資料庫的問題集，包含同義改寫，以及只差一個詞但答案不同的問題；在相同資料與問題集上比較不使用快取、單一門檻與雙階段快取。建議記錄答案正確率、錯誤命中率、延遲與整體成本，並將固定叢集費用納入決策。
title_zh: AWS 整合自我修正與語意快取
tldr: AWS 提供可部署的 Text-to-SQL 範例，以自我修正與雙階段快取處理查詢。
evidence:
- claim: 這個區別很重要：AWS 的評估中，使用 Amazon Titan Embeddings V2 時，真正改寫問題的相似度約為 0.75–0.93；詞彙相近、意圖相反的問題則可能高達
    0.92–0.95。兩者範圍重疊，單一門檻因此難以同時兼顧命中率與避免錯誤答案。
  excerpt: Genuine paraphrases embed at cosine ~0.75–0.93 with Amazon Titan Embeddings
    V2, while questions that share vocabulary but ask for the opposite thing (“inactive”
    vs “active” counterparties, “bottom 10” vs “top 10”, “matured in the last 90 days”
    vs “mature in the next 90 days”) embed as high as 0.92–0.95.
- claim: '- 在標記評估集上，AWS 表示雙階段快取達到 77% 命中率、0% 誤報；其評估中的單一門檻做法，安全命中率為 0%。素材未提供該評估集大小。'
  excerpt: 'The fix is a two-stage lookup: On a labeled evaluation set this took the
    cache from a 0% safe hit rate (any single threshold) to 77% hit rate at 0% false
    positives.'
model: gpt-6.1-terra
generated_at: '2026-12-23T22:05:43.548013'
score: 99
---

📌 AWS 整合自我修正與語意快取

TL;DR：AWS 提供可部署的 Text-to-SQL 範例，以自我修正與雙階段快取處理查詢。

🎣 同樣的分析問題換個說法，系統就得重新呼叫 LLM、產生 SQL 嗎？快取可以減少重複工作，但只靠文字相似度，也可能把「前十名」和「後十名」誤判成同一個問題。

AWS 的做法是把語意快取放在代理程式前方，並對部分相似問題加入額外驗證；快取未命中時，才進入 Text-to-SQL 流程。

🧩 **快取命中時，直接略過代理程式流程**

這個範例使用 Strands Agents SDK 與 Amazon Bedrock 建置具備自我修正能力的 Text-to-SQL 代理程式，部署於 Amazon Bedrock AgentCore runtime，並透過 AgentCore observability 查看追蹤資訊。

整體流程可概括為：

1. 使用者提出自然語言問題，先查詢語意快取。
2. 快取命中時，回傳儲存的答案，略過 LLM 呼叫、知識庫檢索與資料庫執行。
3. 快取未命中時，代理程式檢索資料庫中繼資料，產生 SQL，並具備從錯誤中自我修正的能力。

AWS 使用單一 CloudFormation 範本佈建支援基礎設施，並指出完整程式碼已放在 GitHub 範例儲存庫。摘要提到的目標包括執行前驗證查詢、錯誤恢復與快取，但未提供自我修正迴圈的具體實作細節。

🧩 **雙階段快取避免只靠相似度判斷意圖**

快取使用 Amazon MemoryDB for Valkey 儲存問題與答案，並對輸入問題的向量表示進行近鄰搜尋。與只設定單一餘弦相似度門檻的做法相比，此設計對需要確認的改寫問題，再使用 Claude Haiku 進行簡短的「是／否」驗證。

這個區別很重要：AWS 的評估中，使用 Amazon Titan Embeddings V2 時，真正改寫問題的相似度約為 0.75–0.93；詞彙相近、意圖相反的問題則可能高達 0.92–0.95。兩者範圍重疊，單一門檻因此難以同時兼顧命中率與避免錯誤答案。

🧩 **中繼資料與快取採用不同儲存設計**

代理程式需要資料表、欄位型別、描述、範例值與業務詞彙等資訊，才能產生 SQL。AWS 使用 Amazon Bedrock Knowledge Bases 檢索這些中繼資料，並選擇 Amazon S3 Vectors 作為後端向量儲存。

兩個儲存層的計費方式不同：

- **中繼資料向量儲存**：S3 Vectors 依儲存量與查詢計費，適合素材描述中規模小、變動少，且只在快取未命中時查詢的中繼資料。
- **語意快取**：MemoryDB 叢集持續運作，依節點按小時計費，因此即使查詢量低也有固定成本。

📊 **小型測試答對八題，快取約 170 毫秒回應**

以下為 AWS 在素材中提供的結果：

- 在風險分析資料庫的小型基準測試中，代理程式答對全部八個問題；每次查詢都可使用自我修正迴圈，但摘要未說明實際修正次數。
- 重複問題由快取回答約需 170 毫秒，相較之下完整流程約需 14 秒；摘要未提供完整測試環境。
- 在標記評估集上，AWS 表示雙階段快取達到 77% 命中率、0% 誤報；其評估中的單一門檻做法，安全命中率為 0%。素材未提供該評估集大小。
- 在其基準測試中，一次快取未命中約涉及五次 Claude Sonnet 4.6 呼叫，每個問題約使用 21,000 個輸入 token 與 1,700 個輸出 token。

💡 **重複流量足夠時，快取才有機會抵銷固定成本**

如果團隊的分析問題經常以不同說法重複出現，且快取命中能避開足夠多的完整流程，這種設計可能同時降低延遲與 LLM 呼叫成本。相反地，若查詢量或重複比例低，持續運作的 MemoryDB 叢集成本可能高於節省的費用。

⚠️ **八題結果與零誤報不能代表所有工作負載**

目前素材未提供標記評估集規模、相似度門檻設定，也未說明快取答案的更新機制。因此，無法據此判定其他資料庫上的準確率、誤報率，或資料變動後的答案新鮮度。

🎯 **建議用自家問題比較正確率、延遲與成本**

導入前可準備自家資料庫的問題集，包含同義改寫，以及只差一個詞但答案不同的問題；在相同資料與問題集上比較不使用快取、單一門檻與雙階段快取。建議記錄答案正確率、錯誤命中率、延遲與整體成本，並將固定叢集費用納入決策。

🔗 **來源**
- 標題：Build a self-correcting Text-to-SQL agent with semantic caching on Amazon Bedrock
- 作者／機構：Gautam Kottur／AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/build-a-self-correcting-text-to-sql-agent-with-semantic-caching-on-amazon-bedrock/

#TextToSQL #SemanticCaching #AmazonBedrock #AIAgents #SQL #VectorSearch #AmazonMemoryDB #AmazonS3Vectors #LLM #CloudComputing
