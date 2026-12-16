---
title: 'Harness engineering in practice: moving Deep Insight from development to production'
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/harness-engineering-in-practice-moving-deep-insight-from-development-to-production/
evidence_grade: B
insights:
  facts: 並行問題來自早期版本的實際觀察 AWS 文章指出，早期自行託管版本在 Amazon EC2 上能成功處理單次請求；並行請求時，只有一個成功，其餘因代理推理與程式碼執行在同一執行環境中競爭資源而失敗。
    素材未提供並行請求總數、測試條件，也沒有提供拆分後的效能或成功率數據。
  analysis: 工作負載差異是拆分的判斷依據 如果團隊的代理同時負責協調與資料分析，而兩者的資源需求明顯不同，分離執行環境可作為架構選項。相對地，團隊也需要管理額外的程式碼傳輸、映像檔與執行工作生命週期，不能只比較單次執行是否成功。
  limitations: 持久化與分層安全的具體做法仍缺資料 摘要提到外部儲存與分層安全是本文原則，但提供的片段未說明 Deep Insight 的具體儲存設計或完整安全控制。現有資料也不足以判定拆分後的可靠性改善幅度，或推論它適用於所有代理工作負載。
  validation: 建議以相同負載比較拆分前後 建議在控制請求內容、並行數與執行環境資源的前提下，比較同環境執行與分離執行的成功率、完成時間及資源使用情形，再評估改善是否足以支持額外的部署與管理成本。
title_zh: AWS 實作：拆分代理與程式碼執行
tldr: Deep Insight 分離代理協調與程式碼執行，降低正式環境的資源競爭。
model: gpt-6.1-terra
generated_at: '2026-12-16T08:26:28.107047'
score: 89
---

📌 AWS 實作：拆分代理與程式碼執行

TL;DR：Deep Insight 分離代理協調與程式碼執行，降低正式環境的資源競爭。

🎣 代理能在單次請求中完成分析，不代表它能同時處理多位使用者。Deep Insight 的早期版本就遇到這個落差：代理推理與產生的程式碼共用資源，並行請求時只有一個成功。

這個案例的重點不只在模型或提示詞，而是代理周圍的執行環境：工作負載如何分工、工作階段如何管理，以及資料與工具的存取如何受控。

🤔 **從提示詞擴展到代理執行環境**

Deep Insight 是多代理系統，接收使用者上傳的 CSV 資料與分析問題，產出 DOCX 報告。文章以它說明代理從開發走向正式環境時，如何處理並行、狀態與存取控制。

所謂代理執行框架（agent harness），是代理運作的環境與控制機制，不只涵蓋提示詞和模型行為，也包括工具定義、執行環境、工作階段管理、身分驗證及監控。

此系列前一篇聚焦長任務的脈絡工程（context engineering），包括筆記、檔案式脈絡外部化與進度追蹤；本文則轉向支撐這些代理的基礎設施。

🧩 **代理協調留在 Runtime，分析程式交給 Fargate**

Deep Insight 將代理協調與程式碼產生放在 Amazon Bedrock AgentCore runtime，並把產生的分析程式碼交給 AWS Fargate 執行。AgentCore runtime 是無伺服器執行環境，負責伺服器、擴展、工作階段管理與身分驗證。

這與早期自行託管版本的差異是：原本代理推理與程式碼執行在同一個執行環境中競爭資源；現在兩者分開，可以依各自需求配置資源與擴展。

文章指出，是否需要拆分，取決於三項考量：

- **隔離**：產生的程式碼可能出現非預期行為，或佔用代理所需資源。
- **資源需求**：代理協調經常等待模型與工具回應，資料分析則可能需要大量 CPU 與記憶體。
- **擴展方式**：分析需求增加時，可獨立擴展執行端，不必同步增加相同幅度的代理執行環境容量。

🧩 **程式碼先編碼傳輸，再寫檔與執行**

Deep Insight 的 Coder agent 產生 Python 程式碼後，透過 `write_and_execute_tool` 送往執行環境。正式部署中的流程如下：

1. 工具將程式碼以 Base64 編碼，透過 HTTP 經 Application Load Balancer（ALB）送往 Fargate 工作。
2. 容器將內容解碼並存成檔案。
3. 系統透過子程序執行檔案，並使用 `timeout` 工具限制執行時間。

寫檔與執行分成兩階段，是為了處理程式碼經 HTTP、ALB 與 bash 傳輸時可能發生的跳脫字元衝突。Base64 在此用於保留多行字串、引號與韓文等內容，不應將它視為安全隔離機制。

🧩 **以固定映像檔建立一致的分析環境**

Deep Insight 使用 Dockerfile 將分析程式的相依套件與系統環境封裝成映像檔，並登錄至 Amazon Elastic Container Registry（ECR）。Fargate 工作從該映像檔啟動，無須在每個工作階段重新設定環境。

素材列出的相依套件包括 pandas、NumPy、Matplotlib 和 seaborn。建置時也會更新字型快取，並呼叫 Matplotlib 的字型管理器，以避免啟動後第一張圖表發生字型掃描延遲。

此外，專案使用自訂的 `GlobalFargateSessionManager` 管理 Fargate 工作從建立到終止的生命週期。

📊 **並行問題來自早期版本的實際觀察**

AWS 文章指出，早期自行託管版本在 Amazon EC2 上能成功處理單次請求；並行請求時，只有一個成功，其餘因代理推理與程式碼執行在同一執行環境中競爭資源而失敗。

素材未提供並行請求總數、測試條件，也沒有提供拆分後的效能或成功率數據。

💡 **工作負載差異是拆分的判斷依據**

如果團隊的代理同時負責協調與資料分析，而兩者的資源需求明顯不同，分離執行環境可作為架構選項。相對地，團隊也需要管理額外的程式碼傳輸、映像檔與執行工作生命週期，不能只比較單次執行是否成功。

⚠️ **持久化與分層安全的具體做法仍缺資料**

摘要提到外部儲存與分層安全是本文原則，但提供的片段未說明 Deep Insight 的具體儲存設計或完整安全控制。現有資料也不足以判定拆分後的可靠性改善幅度，或推論它適用於所有代理工作負載。

🎯 **建議以相同負載比較拆分前後**

建議在控制請求內容、並行數與執行環境資源的前提下，比較同環境執行與分離執行的成功率、完成時間及資源使用情形，再評估改善是否足以支持額外的部署與管理成本。

🔗 **來源**
- 標題：Harness engineering in practice: moving Deep Insight from development to production
- 作者／機構：Yoonseo Kim／AWS
- 連結：https://aws.amazon.com/blogs/machine-learning/harness-engineering-in-practice-moving-deep-insight-from-development-to-production/

#AIAgents #HarnessEngineering #MultiAgentSystems #AgentRuntime #AWS #Fargate #WorkloadIsolation #CodeExecution #CloudArchitecture #ProductionAI
