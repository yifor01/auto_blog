---
title: Amazon SageMaker Optimized Generative AI inference recommendations are now
  available on your Amazon SageMaker HyperPod clusters
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-optimized-generative-ai-inference-recommendations-are-now-available-on-your-amazon-sagemaker-hyperpod-clusters/
evidence_grade: B
insights:
  facts: AWS 提供測試條件，但摘要未列改善幅度 AWS 表示，在 Llama-3.2-3B-Instruct 的測試中，新的 ml.g7.12xlarge
    節點花了 12 分鐘才收到第一個測試請求，接著測試三個配置又花了 58 分鐘。這是 AWS 提供的單次執行時間，並非自動化與手動調校的效能比較。 AWS 也描述了兩項推薦工作：一項以吞吐量為目標並使用推測式解碼，另一項以
    TTFT 為目標並使用核心調校。兩者都啟用模型最佳化，在同一 HyperPod 叢集的單一 ml.g7.12xlarge 節點上測試，使用合成串流聊天請求。素材未提供兩項工作的吞吐量、延遲或成本結果。
  analysis: 已有 HyperPod 的團隊可用自身流量取得候選建議 如果團隊已在 HyperPod 提供 LLM 服務，這項功能可把反覆測試候選配置的工作自動化，並在叢集的執行個體、網路與
    Kubernetes 設定下取得測量結果。代價是仍需完成叢集設定，並預留基準測試節點、負載產生器及可能的模型最佳化工作所需配額。
  limitations: 獨立測試節點不代表完全沒有配額影響 在啟用 HyperPod 工作治理的叢集上，候選配置會經過團隊的 Kueue LocalQueue，並計入團隊配額。若團隊將配額借給其他團隊，候選配置獲準執行時可能收回配額，進而搶佔對方借用配額執行的工作負載。
    此外，雖然工作會排除受干擾的測量，素材沒有提供推薦配置在正式流量下的表現，也沒有量化相較手動調校的改善幅度。
  validation: 建議以實際流量比較推薦配置與現有配置 導入前可用相同模型、執行個體類型與流量條件，比較現有配置和推薦配置，觀察輸出 token 吞吐量、TTFT、請求延遲及成本。若工作負載或推論軟體版本改變，應重新確認測量結果是否仍適用。
title_zh: AWS 推論建議進入 HyperPod
tldr: AWS 在 HyperPod 自動測試 LLM 推論配置，並產生可部署建議。
evidence:
- claim: AWS 表示，在 Llama-3.2-3B-Instruct 的測試中，新的 ml.g7.12xlarge 節點花了 12 分鐘才收到第一個測試請求，接著測試三個配置又花了
    58 分鐘。這是 AWS 提供的單次執行時間，並非自動化與手動調校的效能比較。
  excerpt: In our runs with Llama-3.2-3B-Instruct, a new ml.g7.12xlarge node took
    12 minutes before it received its first test request, and load testing three configurations
    on it took another 58 minutes.
model: gpt-6.1-terra
generated_at: '2026-12-31T22:48:02.728231'
score: 75
---

📌 **AWS 推論建議進入 HyperPod**

TL;DR：AWS 在 HyperPod 自動測試 LLM 推論配置，並產生可部署建議。

LLM 推論配置選錯，問題不只是回應變慢：即使叢集執行個體沒有用滿，團隊仍須支付全部執行個體費用。但最佳配置會隨模型、流量與軟體版本改變，手動調整往往得反覆部署和負載測試。

AWS 現在將 SageMaker Optimized Generative AI inference recommendations 帶到由 Amazon EKS 協調的 SageMaker HyperPod 叢集，讓團隊在自己的叢集環境測試候選配置。

🤔 **手動調校需要反覆部署與測試**

素材指出，模型的吞吐量與回應速度取決於五類設定：

- 推論服務容器。
- 單份模型跨越的 GPU 數量，也就是張量平行度（tensor parallelism）。
- 是否使用推測式解碼（speculative decoding）。
- 每個執行個體上的模型副本數。
- 每份模型同時處理的請求數。

這些設定的最佳組合會隨模型、執行個體類型、流量型態與推論軟體版本改變。原本團隊必須透過「部署 → 負載測試 → 修改設定 → 重新部署」反覆嘗試。

🧩 **推薦工作自動測試候選配置並產生部署檔**

使用者提供模型、描述流量，並選擇一個目標：最大化吞吐量、縮短首個 token 產生時間（time to first token，TTFT），或降低成本。推薦工作會篩選候選容器、張量平行度與批次大小，使用 NVIDIA AIPerf 進行基準測試，最後回傳附有測量結果的排序清單。

啟用模型最佳化時，工作會依目標套用最佳化方式；素材列出的例子包括以 EAGLE 3 推測式解碼改善吞吐量，以及以核心調校（kernel tuning）改善延遲。

相較於過去由 SageMaker AI 佈建執行個體進行基準測試，HyperPod 工作會在叢集中暫時新增節點測試候選配置。過去 HyperPod 團隊還需要手動將建議轉成 Kubernetes manifests；現在工作會將測試過的 Kubernetes Deployment 和 Service 儲存至 Amazon S3。若叢集以 Amazon EKS 附加元件執行 HyperPod inference operator，也會儲存 InferenceEndpointConfig。

🧩 **測試使用新節點，流量從帳戶內 VPC 送出**

每個叢集需先部署一次 AWS CloudFormation 堆疊，建立工作所需的 IAM 權限與叢集設定。之後透過 CreateAIRecommendationJob API 建立工作，並在請求中加入 ComputeSpec.ClusterConfig，即可指定使用 HyperPod 叢集。

工作流程如下：

1. SageMaker AI 檢查叢集；若啟用模型最佳化，會在帳戶中執行相應的訓練工作。
2. 工作新增一個基準測試節點，在指定的 namespace 部署候選配置。
3. 帳戶與虛擬私有雲（VPC）內的負載產生器送出工作負載；受其他工作負載干擾的測量不納入排序。
4. 工作刪除候選配置、移除新增節點，並將排序結果與部署檔寫入 S3。

負載產生器本身是 SageMaker AI 訓練工作，使用一個 ml.m5.4xlarge 執行個體。基準測試不使用叢集既有節點，但新增節點在工作執行期間會佔用對應的叢集配額。

📊 **AWS 提供測試條件，但摘要未列改善幅度**

AWS 表示，在 Llama-3.2-3B-Instruct 的測試中，新的 ml.g7.12xlarge 節點花了 12 分鐘才收到第一個測試請求，接著測試三個配置又花了 58 分鐘。這是 AWS 提供的單次執行時間，並非自動化與手動調校的效能比較。

AWS 也描述了兩項推薦工作：一項以吞吐量為目標並使用推測式解碼，另一項以 TTFT 為目標並使用核心調校。兩者都啟用模型最佳化，在同一 HyperPod 叢集的單一 ml.g7.12xlarge 節點上測試，使用合成串流聊天請求。素材未提供兩項工作的吞吐量、延遲或成本結果。

💡 **已有 HyperPod 的團隊可用自身流量取得候選建議**

如果團隊已在 HyperPod 提供 LLM 服務，這項功能可把反覆測試候選配置的工作自動化，並在叢集的執行個體、網路與 Kubernetes 設定下取得測量結果。代價是仍需完成叢集設定，並預留基準測試節點、負載產生器及可能的模型最佳化工作所需配額。

⚠️ **獨立測試節點不代表完全沒有配額影響**

在啟用 HyperPod 工作治理的叢集上，候選配置會經過團隊的 Kueue LocalQueue，並計入團隊配額。若團隊將配額借給其他團隊，候選配置獲準執行時可能收回配額，進而搶佔對方借用配額執行的工作負載。

此外，雖然工作會排除受干擾的測量，素材沒有提供推薦配置在正式流量下的表現，也沒有量化相較手動調校的改善幅度。

🎯 **建議以實際流量比較推薦配置與現有配置**

導入前可用相同模型、執行個體類型與流量條件，比較現有配置和推薦配置，觀察輸出 token 吞吐量、TTFT、請求延遲及成本。若工作負載或推論軟體版本改變，應重新確認測量結果是否仍適用。

🔗 **來源**
- 標題：Amazon SageMaker Optimized Generative AI inference recommendations are now available on your Amazon SageMaker HyperPod clusters
- 作者／機構：Ayush Kumar
- 連結：https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-optimized-generative-ai-inference-recommendations-are-now-available-on-your-amazon-sagemaker-hyperpod-clusters/

#AWS #AmazonSageMaker #HyperPod #LLM #Inference #Kubernetes #Benchmarking #TensorParallelism #SpeculativeDecoding #ModelOptimization
